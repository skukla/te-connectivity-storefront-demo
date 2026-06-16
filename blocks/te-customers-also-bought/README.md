# te-customers-also-bought Block

## Overview

Horizontal carousel of products frequently purchased alongside the current product. Driven by TE's Recommendations microservice.

## Integration

**Current state:** Items are hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-customers-also-bought).

**Real data source:** TE Recommendations microservice via MuleSoft → API Mesh. Call with current SKU and optional session context.

### Inspector tags

- Block: `Customers Also Bought (Recommendations)`
- Slots: `Heading`, `Thumbnail`, `SKU`, `Description`, `Price`, `Stock`, `Actions`

<!-- No URL parameters or localStorage. -->

## Behavior Patterns

- **Carousel**: Horizontally scrollable on overflow; prev/next arrows on desktop.
- **Card links**: SKU and thumbnail link to the product PDP.

### Error Handling

- **Empty response**: Hide block.
