# te-plp-toolbar Block

## Overview

Sort and view controls for the PLP. Includes a sort dropdown (Best Match, Price, Stock) and a results count display.

## Integration

**Current state:** Sort options and count are hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-facet-bar-te-plp-toolbar-te-pagination).

**Real data source:** Fusion browse query `total_count` field. Sort selection re-issues the browse query with the chosen `sort` parameter.

### Inspector tags

- Block: `PLP Toolbar (Fusion)`

<!-- No URL parameters beyond sort state reflected in the URL query string (production). -->

## Behavior Patterns

- **Sort change**: Re-queries Fusion with selected sort; product list and pagination update.
- **Count display**: Shows total matching products from query response.
