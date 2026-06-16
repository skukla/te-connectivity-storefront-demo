# te-distributor Block

## Overview

Shows authorized distributor inventory for the current product — stock levels, distributor pricing, and a direct link to each distributor's product page. Includes a region selector to filter by geography.

## Integration

**Current state:** Distributor rows are hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-distributor).

**Real data source:** TE Distributor Inventory microservice via MuleSoft → API Mesh. Call with SKU + selected region; re-call on region change.

### Inspector tags

- Block: `Distributor (Microservice)`
- Slots: `Heading`, `Region Selector`, `Distributor List`

<!-- No URL parameters or localStorage. -->

## Behavior Patterns

- **Region selector**: Changing the dropdown re-fetches distributor data for the selected region.
- **Shop Now link**: Opens the distributor's product page in a new tab.

### Error Handling

- **No distributors**: Show "Contact TE directly" message.
- **API failure**: Hide block or show a static fallback message.
