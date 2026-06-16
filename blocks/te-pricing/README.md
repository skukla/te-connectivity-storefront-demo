# te-pricing Block

## Overview

Displays the unit list price and tier pricing table for the current product. Shows cached B2C pricing from Catalog Service for anonymous/B2C visitors; intended to show live SAP ERP account pricing for signed-in B2B buyers once connected to a real backend.

## Integration

**Current state:** All prices and tier rows are hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-pricing).

**Real data sources:**
- B2C: Catalog Service `ProductView.priceRange` via API Mesh
- B2B: SAP ERP pricing endpoint via API Mesh → Akamai → MuleSoft

### Inspector tags

- Block: `Pricing`
- Sub-blocks: `Product Price (Catalog Service)`, `Tier Pricing (Catalog Service)`
- Slots: `Regular Price`, `Tier Header`, `Tier Row`

<!-- No URL parameters, localStorage, or custom events. -->

## Behavior Patterns

- **Static (demo)**: Renders hardcoded `$3.18` and `TIERS` array.
- **B2C/B2B fork (production)**: Check auth state; fetch from Catalog Service (B2C) or SAP endpoint (B2B).

### Error Handling

- **API failure (production)**: Hide price display; show "Log in to view price" fallback.
