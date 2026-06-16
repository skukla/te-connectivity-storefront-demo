# te-facet-bar Block

## Overview

Horizontal pill bar of active and available facets for the PLP. Lets users filter the product list by parametric attributes (protocol, mounting method, frequency, etc.) without navigating away from the page.

## Integration

**Current state:** Facet pills are hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-facet-bar-te-plp-toolbar-te-pagination).

**Real data source:** Fusion browse query `facets[]` field via API Mesh. Shares the same query result as `te-product-list-table`.

### Inspector tags

- Block: `Facet Bar (Fusion)`

<!-- No URL parameters beyond standard facet state reflected in the URL query string (production). -->

## Behavior Patterns

- **Pill toggle**: Clicking a facet pill applies or removes that filter; product list updates.
- **Clear all**: Removes all active facets.

### Error Handling

- **No facets returned**: Hide bar.
