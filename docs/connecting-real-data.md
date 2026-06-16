# Connecting Real Data

Each `te-*` block renders from a hardcoded constant at the top of its JS file. The DOM construction logic beneath it does not need to change — replace the constant with the result of a real API call and the block renders live data.

The pattern is the same in every block:

```js
// Before: hardcoded
const PRODUCT = { partNumber: 'ANT-LTE-CER-T', ... };

// After: fetched
const PRODUCT = await fetchProductFromFusion(sku);
```

The sections below map each block to its real data source, the query or endpoint to call, and where in the block file to make the swap.

---

## Fusion-fed blocks

These blocks display product data that comes from Lucidworks Fusion via API Mesh. In production, all queries go through the API Mesh GraphQL endpoint configured in `demo-config.json` as `commerce-endpoint`.

### `te-product-detail`

**Hardcoded constant:** `PRODUCT` in `blocks/te-product-detail/te-product-detail.js`

**Real source:** Fusion product query via API Mesh

Replace `PRODUCT` with a GraphQL query to Fusion for the current SKU (read from the page URL or a content block attribute). The query should return `partNumber`, `description`, `attributes[]`, and image URL. The Fusion query shape mirrors the Catalog Service `ProductView` type — use the same field names and the DOM construction requires no changes.

```js
// Fetch the SKU from the URL: /products/ant-lte-cer-t
const sku = window.location.pathname.split('/').pop().toUpperCase();
const PRODUCT = await fetchProductBySku(sku); // GraphQL → Fusion via API Mesh
```

### `te-product-list-table`

**Hardcoded constant:** `ROWS` in `blocks/te-product-list-table/te-product-list-table.js`

**Real source:** Fusion browse/search query via API Mesh

Replace `ROWS` with the result of a Fusion category-browse query for the current category. The query should return an array of products, each with `sku`, `name`, and the parametric attributes shown as columns (`protocol`, `mountLoc`, `mountMeth`, `freq`, `antennaType`, `compliance`). Pagination state (`te-pagination`) and active facets (`te-facet-bar`) should be passed as query parameters.

### `te-product-tabs`

**Hardcoded content:** static strings and links inside `blocks/te-product-tabs/te-product-tabs.js`

**Real source:** Fusion product attributes (Specs tab); AEM Assets (Documents/Datasheets tab); TE CAD microservice (CAD/Models tab)

Each tab panel is rendered from its own source. The Specs tab is the most straightforward — it reuses the same Fusion product query as `te-product-detail`. The Documents tab should query AEM Assets for approved datasheets associated with the SKU. CAD files come from a TE microservice.

### `te-facet-bar`, `te-plp-toolbar`, `te-pagination`

**Hardcoded content:** static facet labels, sort options, and page count

**Real source:** Fusion browse query response (facets and total-count fields)

These blocks are driven by the same Fusion browse query that feeds `te-product-list-table`. The facet bar renders from `query.facets[]`, the toolbar sort options are static but the selected value controls the Fusion `sort` parameter, and the pagination renders from `query.page_info.total_pages`.

In production these three blocks and `te-product-list-table` share a single query result. Issue the query once from a parent orchestrator (a custom `product-list-page` block or a module in `scripts/`) and pass the response down as props or via a lightweight event bus.

---

## Commerce / Catalog Service blocks

These blocks display price and inventory data. B2C paths use Catalog Service; B2B paths use a live SAP ERP call via API Mesh → MuleSoft.

### `te-pricing`

**Hardcoded constants:** `'$3.18'` (list price) and `TIERS` array in `blocks/te-pricing/te-pricing.js`

**Real source (B2C):** Catalog Service `ProductView.priceRange` via API Mesh

**Real source (B2B, signed-in):** SAP ERP via API Mesh → Akamai → MuleSoft (`/pricing/b2b`)

The block should check auth state first. For anonymous and B2C users, fetch `priceRange.minimum.regular.amount` from Catalog Service. For signed-in B2B users, call the SAP pricing endpoint with the buyer's account ID to get their contracted price and tier table.

```js
const isB2B = await getCustomerGroup() === 'b2b';
const price = isB2B
  ? await fetchB2BPrice(sku, accountId)   // API Mesh → MuleSoft → SAP ERP
  : await fetchCatalogPrice(sku);          // API Mesh → Catalog Service
```

The `TIERS` array becomes the `tiers[]` field from either response; the DOM loop does not change.

### `te-stock-cart`

**Hardcoded value:** `'1,705'` (stock count) in `blocks/te-stock-cart/te-stock-cart.js`

**Real source (B2C):** Catalog Service `ProductView.inStock` / `stockItem.qty`

**Real source (B2B, signed-in):** SAP ERP inventory endpoint via API Mesh → MuleSoft

Replace the hardcoded string with the qty value from the appropriate source. The Add to Cart button should call `addProductsToCart` from `@dropins/storefront-cart/api.js` — it is already wired to the Commerce sandbox endpoint and requires no additional plumbing.

---

## TE Microservices blocks

These blocks call TE-internal services brokered by MuleSoft. In production all calls go through API Mesh (`commerce-endpoint`), which routes to MuleSoft via the Akamai-authenticated path.

### `te-distributor`

**Hardcoded constant:** `DISTRIBUTORS` in `blocks/te-distributor/te-distributor.js`

**Real source:** TE Distributor Inventory microservice via MuleSoft

Call the distributor inventory endpoint with the SKU and selected region. The response should return an array of `{ name, stock, price, url }` objects — same shape as the hardcoded array. The region selector `<select>` should re-trigger the call when changed.

```js
const DISTRIBUTORS = await fetchDistributors(sku, region); // API Mesh → MuleSoft → TE Distributor service
```

### `te-compatible-parts`

**Hardcoded constant:** `PARTS` in `blocks/te-compatible-parts/te-compatible-parts.js`

**Real source:** TE Compatible Parts microservice via MuleSoft

Call the compatible-parts endpoint with the current SKU. The response returns an array of related parts with `category`, `sku`, `description`, `priceFrom`, `stock`, and an image URL.

### `te-customers-also-bought`

**Hardcoded constant:** `ITEMS` in `blocks/te-customers-also-bought/te-customers-also-bought.js`

**Real source:** TE Recommendations microservice via MuleSoft

Call the recommendations endpoint with the current SKU and optionally the visitor's session context. The response returns a ranked list of recommended SKUs with the same fields as the hardcoded `ITEMS` array.

### `te-samples`

**Hardcoded content:** static CTA text and eligibility note in `blocks/te-samples/te-samples.js`

**Real source:** TE Samples eligibility microservice via MuleSoft

The CTA text and eligibility rules are static for most SKUs. In production, call the samples eligibility endpoint to determine whether the current SKU is sample-eligible and what the per-customer limit is. If not eligible, hide the block.

---

## Common patterns

**Auth context.** Blocks that fork on B2C vs. B2B (pricing, stock) should read the customer group from the Commerce auth drop-in event bus:

```js
import { events } from '@dropins/tools/event-bus.js';
events.on('auth/user', ({ customerGroup }) => {
  // 'b2b' | 'b2c' | null (anonymous)
});
```

**SKU resolution.** Most blocks need the current SKU. The cleanest approach is to read it from the page URL (`/products/{sku}`) or from a `data-sku` attribute on the block element set by the page author.

**Error states.** The mock blocks have no error handling. Production blocks should render a graceful fallback (hide the block, or show a "data unavailable" state) if the API call fails — particularly for distributor and microservice endpoints which are more latency-variable than Catalog Service.
