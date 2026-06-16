# te-compatible-parts Block

## Overview

Lists parts that are mechanically or electrically compatible with the current product. Includes category badge, SKU, description, price, and stock status.

## Integration

**Current state:** Parts list is hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-compatible-parts).

**Real data source:** TE Compatible Parts microservice via MuleSoft → API Mesh. Call with current SKU.

### Inspector tags

- Block: `Compatible Parts (Microservice)`
- Slots: `Heading`, `Filter Action`, `Part List`

<!-- No URL parameters or localStorage. -->

## Behavior Patterns

- **Filter**: "Filter By Specification" link (production: opens a faceted filter panel).
- **Card links**: Each part links to its own PDP.

### Error Handling

- **No compatible parts**: Hide block entirely.
