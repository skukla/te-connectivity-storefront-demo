# te-stock-cart Block

## Overview

Displays real-time stock count and provides the Add to Cart action. Stock indicator shows cached B2C inventory from Catalog Service (or live SAP inventory for B2B). The Add to Cart button wires to `@dropins/storefront-cart`.

## Integration

**Current state:** Stock count is hardcoded to `1,705`. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-stock-cart).

**Real data sources:**
- B2C stock: Catalog Service `ProductView.inStock` / `stockItem.qty`
- B2B stock: SAP ERP inventory endpoint via API Mesh → MuleSoft
- Add to Cart: `addProductsToCart` from `@dropins/storefront-cart/api.js`

### Inspector tags

- Block: `Add to Cart (Commerce)`
- Sub-block: `Stock Indicator (Catalog Service)`
- Slots: `Stock Count`, `Actions`

<!-- No URL parameters or localStorage. -->

## Behavior Patterns

- **Quantity control**: +/− buttons and direct input update the qty sent to cart.
- **Extended price**: Updates dynamically as qty changes (production: multiply unit price × qty).

### Error Handling

- **Out of stock**: Hide Add to Cart; show "Contact Sales" or backorder message.
