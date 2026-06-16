# te-samples Block

## Overview

CTA for ordering free product samples. Shows eligibility note and links to the TE Samples ordering flow.

## Integration

**Current state:** CTA text and eligibility note are hardcoded. See [docs/connecting-real-data.md](../../docs/connecting-real-data.md#te-samples).

**Real data source:** TE Samples eligibility microservice via MuleSoft. Returns whether the SKU is sample-eligible and the per-customer limit.

### Inspector tags

- Block: `Samples (Microservice)`
- Slots: `CTA`, `Eligibility Note`

<!-- No URL parameters or localStorage. -->

## Behavior Patterns

- **Eligibility check (production)**: Hide block if the SKU is not sample-eligible.
- **CTA**: Links to the TE Samples ordering form with the SKU pre-populated.

### Error Handling

- **API failure**: Hide block (default to not showing if eligibility is unknown).
