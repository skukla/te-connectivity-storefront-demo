# te-product-detail Block

## Overview

PDP composition block. Assembles the full product detail page layout: product title + short description, image gallery, inline spec list, right-rail buy-box (pricing, stock, distributor, samples), and below-fold tabs and cross-sell blocks. Coordinates layout for all nested TE blocks.

## Integration

**Current state:** Product data (`partNumber`, `attributes[]`, image) is hardcoded in the `PRODUCT` constant. Nested blocks render their own hardcoded data. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-product-detail).

**Real data source:** Fusion product query via API Mesh, keyed by SKU from page URL.

### Inspector tags

- Block: `Product Detail`
- Sub-blocks and slots are tagged by each nested block independently.

<!-- No URL parameters or localStorage. -->

## Behavior Patterns

- **Layout composition**: Nested blocks (te-pricing, te-stock-cart, te-distributor, etc.) are captured before `block.textContent = ''` and re-inserted into layout zones (right rail vs. below-fold).
- **Rail blocks**: `te-pricing`, `te-stock-cart`, `te-distributor`, `te-customer-support`, `te-samples` → right rail.
- **Below blocks**: `te-product-tabs`, `te-compatible-parts`, `te-customers-also-bought` → full-width below.

### Error Handling

- **Product not found**: Show 404 or "Product unavailable" message.
