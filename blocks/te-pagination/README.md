# te-pagination Block

## Overview

Page navigation controls for the PLP. Shows current page, total pages, and prev/next links.

## Integration

**Current state:** Page count is hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-facet-bar-te-plp-toolbar-te-pagination).

**Real data source:** Fusion browse query `page_info.total_pages` field.

### Inspector tags

- Block: `Pagination (Fusion)`

### URL Parameters

- `page` — current page number (production: read and write to sync URL with browse state)

## Behavior Patterns

- **Page click**: Updates the Fusion query `currentPage` parameter; product list re-renders.
- **Prev/Next**: Increments or decrements the current page.

### Error Handling

- **Single page**: Hide pagination if total pages ≤ 1.
