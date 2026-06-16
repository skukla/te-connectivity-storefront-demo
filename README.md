# TE Connectivity Commerce Storefront Demo

A TE Connectivity-flavored Adobe Commerce storefront built on the [AEM Commerce Boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). Demonstrates the block/drop-in/slot anatomy of an EDS storefront with TE-specific content and data-source callouts.

## What this is

Two static demo pages — a PDP and a PLP — styled to match TE Connectivity's brand and product catalog. **All product data, prices, inventory, and distributor data are hardcoded in the block files** as static arrays. The pages are visual and structural demonstrations only; no Commerce or Fusion backend is connected.

The Adobe Commerce drop-ins for cart, auth, and checkout are real and connected to a demo Commerce sandbox (`aemshop.net`). The TE-specific product display blocks are mocks.

Annotated for the [Demo Inspector Chrome extension](https://github.com/adobe/adobe-demo-system): load a page with `?inspector` in the URL and the extension overlays every block, drop-in, and slot with its name and data source.

## Prerequisites

- Node.js 18+
- `npm install -g @adobe/aem-cli`

## Install and run

```bash
npm install
npm start
```

`npm start` proxies non-local content from `main--aem-boilerplate-commerce--hlxsites.aem.page` (the upstream boilerplate's AEM Live content). This is hardcoded in the `start` script so the home page renders correctly without a da.live setup. The demo pages at `/drafts/` are served from local HTML files and do not use the proxy.

Then open:

| Page | URL |
|---|---|
| Home | http://localhost:3000 |
| PLP (Antennas) | http://localhost:3000/drafts/te-plp |
| PDP (ANT-LTE-CER-T) | http://localhost:3000/drafts/te-pdp |

Click **Products** in the nav to reach the PLP, then click any part number to reach the PDP.

## Inspector overlay

Append `?inspector` to any page URL before loading the Demo Inspector extension:

```
http://localhost:3000/drafts/te-pdp?inspector
```

Without `?inspector` the `data-*` attributes are not written, keeping the DOM clean for normal previews.

## Custom blocks

All TE-specific blocks live in `blocks/te-*`. Each is a standard EDS `decorate(block)` function: it clears the block element, builds the DOM from hardcoded data, and calls `tagBlock`/`tagSlot` from `scripts/te-inspector.js` to annotate each region with its name and data source. Replacing the hardcoded data with a real API call is the only change needed to connect a block to a live backend — the DOM construction logic does not need to change. See [docs/connecting-real-data.md](docs/connecting-real-data.md).

| Block | Purpose | Data source |
|---|---|---|
| `te-product-detail` | PDP product info (gallery, specs, attributes) | Fusion |
| `te-product-list-table` | PLP product table (parametric columns, not card grid) | Fusion |
| `te-pricing` | List price, tier pricing, B2B live-price slot | Commerce / SAP ERP |
| `te-stock-cart` | Stock indicator + Add to Cart | Commerce / SAP ERP |
| `te-distributor` | Distributor inventory table (Mouser, Digi-Key, etc.) | TE Microservices |
| `te-compatible-parts` | Related/compatible parts panel | TE Microservices |
| `te-customers-also-bought` | Recommendations unit | TE Microservices |
| `te-samples` | Free samples CTA | TE Microservices |
| `te-customer-support` | Chat / Email / Call CTAs | Static |
| `te-product-tabs` | Tab switcher (Specs / Docs / CAD / Apps) | Fusion |
| `te-facet-bar` | Horizontal facet pill bar for PLP | Fusion |
| `te-plp-toolbar` | PLP sort and view controls | Fusion |
| `te-pagination` | PLP pagination | Fusion |
| `header` | TE-styled header (utility bar, search, nav) | — |
| `footer` | TE-styled footer | — |

## Data sources

The demo maps every storefront region to one of four runtime data sources:

| Source | What it feeds |
|---|---|
| Lucidworks Fusion | Product data, specs, taxonomy, facets, search, virtual categories |
| Adobe Commerce + Catalog Service | Cached B2C list price, cart, auth, account |
| SAP ERP via API Mesh | Live B2B account-specific price and inventory (per page load) |
| TE Microservices via MuleSoft | Distributor inventory, compliance docs, samples, compatible parts |

The architecturally significant pattern: the List Price slot on the PDP serves cached B2C pricing from Catalog Service OR live B2B pricing from SAP ERP — same slot, different source depending on auth context.

## GraphQL overrides

`build.mjs` strips two GraphQL fragments not supported by ACCS (no downloadable products). See comments in [build.mjs](build.mjs) and the [Extending Drop-In Components](https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/extending/) guide.

## Updating drop-ins

```bash
npm install @dropins/storefront-cart@latest
npm run install:dropins
```

Run `npm run install:dropins` manually after targeted package updates — npm does not fire `postinstall` when you install a specific package.
