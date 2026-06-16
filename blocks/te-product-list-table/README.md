# te-product-list-table Block

## Overview

PLP product table with parametric attribute columns — the core of TE's antenna and connector PLPs. Displays products as rows with columns for part number, price, stock, and technical specs. Not a card grid.

## Integration

**Current state:** Product rows are hardcoded in the `ROWS` array. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-product-list-table).

**Real data source:** Fusion browse/search query via API Mesh. Shares query state with `te-facet-bar`, `te-plp-toolbar`, and `te-pagination`.

### Inspector tags

- Block: `Product List Page (Fusion)`
- Slots (first row only): `Product Name`, `Product Price`, `Product Actions`

<!-- No URL parameters beyond category/facet state (production). -->

## Behavior Patterns

- **Column set**: Columns are defined in the `COLUMNS` constant; extend to add new attribute columns.
- **SKU links**: Part number cell links to the product PDP.
- **Actions**: Add to cart (+) and save to list (♡) per row.

### Error Handling

- **Empty results**: Show "No products found" message.
