# te-product-tabs Block

## Overview

Tabbed deep-dive section beneath the PDP buy-box. Tabs: Specifications (full attribute list), Documents (datasheets, drawings), CAD/Models, and Applications.

## Integration

**Current state:** Tab content is hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-product-tabs).

**Real data sources:**
- Specifications: Fusion product attributes
- Documents: AEM Assets (approved datasheets keyed to SKU)
- CAD/Models: TE CAD microservice via MuleSoft
- Applications: Fusion virtual-category membership

### Inspector tags

- Block: per-tab block names (e.g., `Specifications (Fusion)`)
- Slots: per-tab content slots

<!-- No URL parameters or localStorage. -->

## Behavior Patterns

- **Tab switch**: Clicking a tab label shows that panel; others are hidden.
- **Default tab**: Specifications tab is active on load.

### Error Handling

- **Empty tab**: Hide the tab label if the data source returns nothing for that panel.
