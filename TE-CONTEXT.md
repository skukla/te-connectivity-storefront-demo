# TE-CONTEXT.md — Why this project exists

This is a **static EDS mock-up of TE Connectivity's PDP and PLP**, built for an Adobe onsite architectural presentation. It is **not for production**. Its job is to be visualized by the [Demo Inspector Chrome Extension](https://github.com/adobe/adobe-demo-system) so an audience can see the **Block / Drop-in / Slot anatomy** of an EDS storefront with TE-flavored content.

## The mission in one sentence

Build two pages — a PDP and a PLP — that look TE-flavored, are decorated with `@demo-inspector/sdk` tags so the Chrome extension can highlight every Block, Drop-in, and Slot, and tell the architectural story of where each region's data comes from at runtime.

## Read these before you start

| Document | Purpose |
|---|---|
| [`../diagrams/d19-pdp-plp-anatomy-sketch.md`](../diagrams/d19-pdp-plp-anatomy-sketch.md) | The build spec. Block-by-block breakdown for both pages with build sequence, slot decomposition, and Lucid labeling conventions (which we'll mirror in the demo-inspector tags). |
| [`../diagrams/PDP.png`](../diagrams/PDP.png) | Screenshot of the TE PDP for `ANT-LTE-CER-T` (in-stock chip antenna). Visual reference. |
| [`../diagrams/PLP.png`](../diagrams/PLP.png) | Screenshot of the TE antennas PLP (Y308y). Visual reference — note the table layout with horizontal facet pill bar (not a card grid). |
| [`AGENTS.md`](AGENTS.md) | EDS boilerplate conventions (block structure, decorate functions, drafts folder for static content). Read after this file. |
| [`/Users/kukla/Documents/Repositories/app-builder/adobe-demo-system/demo-inspector-sdk/CLAUDE.md`](file:///Users/kukla/Documents/Repositories/app-builder/adobe-demo-system/demo-inspector-sdk/CLAUDE.md) | Demo Inspector SDK API contract. Confirms which `data-*` attributes the extension recognizes. |

## What TE looks like (one paragraph)

TE Connectivity is a global B2B industrial connector / sensor manufacturer. Their storefront serves engineers picking parts by spec, not consumers picking by image. PDPs show technical attribute lists, datasheets, distributor inventory, samples-ordering, and tier-pricing. PLPs are wide tables with many parametric attribute columns (not card grids), with facets as a horizontal pill bar at the top. Brand identity: orange logo, clean industrial sans-serif, white background, subdued chrome.

## Architectural data-source map (drives the demo-inspector color coding)

Every Slot in the build maps to one of four data sources at runtime. **The point of the demo is showing this fan-out visually.**

| Color | Source | Slots it feeds |
|---|---|---|
| 🔵 **Blue** — Lucidworks Fusion | Product / taxonomy data, virtual categories, recommendations seed, facets | Image, Title, Subtitle, Inline Spec List, Attribute Columns (PLP), Facet Pill Bar, Similar Specs recommendations |
| 🟣 **Purple** — Adobe Commerce + Catalog Service | Cached B2C list price, tier pricing, cart state, auth | List Price Slot (B2C path), Tier Pricing Table, Stock Indicator (B2C cached), Cart Drop-in (shipped) |
| 🟠 **Orange** — SAP ERP via API Mesh | Live B2B price, inventory, contract tiers | List Price Slot (B2B path — same Slot, different source by auth context), Stock Indicator (B2B live) |
| 🟢 **Green** — TE Microservices via MuleSoft | Distributor Inventory, Compliance, Datasheets, Recommendations service, MPL, Samples flow | Distributor Block (entire), Compatible Parts, Customers Also Bought, Save-to-List, Get Free Samples |

The architecturally-interesting moment: **the List Price Slot pulls from Catalog Service (cached B2C) OR SAP via Mesh (live B2B) depending on auth context — same Slot, different source.**

## Adobe-shipped vs custom drop-ins

- **Custom drop-ins (TE-built):** PDP, PLP, header, breadcrumb, distributor, customer support, samples, save-to-list, recommendations variants. These are Fusion / Microservices fed.
- **Shipped drop-ins (Adobe):** Cart Drop-in (`@dropins/storefront-cart`), Auth/Account Drop-in (`@dropins/storefront-auth`, `@dropins/storefront-account`). These handle stateful Commerce mutations.

The shipped Cart Drop-in receives the click on `ADD TO CART`. The custom Pricing Drop-in displays the price. Different Drop-ins, same right-rail Block.

## Boilerplate blocks already wired (don't rebuild)

The boilerplate ships these blocks — extend or wrap them rather than duplicate:

- `blocks/product-details/` — wraps `@dropins/storefront-pdp` (ProductHeader, ProductPrice, ProductGallery, ProductAttributes, ProductDescription, ProductOptions, ProductQuantity, ProductShortDescription)
- `blocks/product-list-page/` — wraps `@dropins/storefront-product-discovery` (the PLP drop-in)
- `blocks/product-recommendations/` — wraps `@dropins/storefront-recommendations`
- `blocks/commerce-cart/`, `commerce-mini-cart/` — Cart drop-in surfaces
- `blocks/header/`, `footer/` — page chrome

## Blocks we need to add (TE-specific)

These are the Blocks visible on TE's pages that the boilerplate does NOT cover. Each gets a new `blocks/te-{name}/` directory with a JS + CSS file pair.

| Block | Purpose | Data source for Slots |
|---|---|---|
| `te-distributor` | Right-rail distributor table (Mouser / Digikey / Avnet / Master Electronics, with stock + price + SHOP NOW) | TE Microservices (Distributor Inventory) |
| `te-customer-support` | "We are here to help" widget with CHAT / EMAIL / CALL CTAs | Static or CRM-fed |
| `te-compatible-parts` | Compatible Parts table with "Filter By Specification" header | Recommendations MS or Fusion |
| `te-samples` | "Get Free Samples" CTA + samples-flow link | Samples flow (signed-in) |
| `te-customers-also-bought` | Second recommendations carousel, distinct from "Products with Similar Specs" | Recommendations MS |

## Demo-inspector SDK usage

The SDK lives at `node_modules/@demo-inspector/sdk` (linked from a sibling repo). EDS-mode tagging API:

```js
import { tagBlock, tagSlot } from '@demo-inspector/sdk';

// Inside a block's decorate(block) function:
tagBlock(block, 'Distributor Block');

// On individual slot elements:
tagSlot(slotEl, 'Region Dropdown Slot');
tagSlot(distributorRowEl, 'Distributor Table Slot');
```

The SDK adds `data-block-name`, `data-slot`, `data-slot-key`, and optional `data-inspector-source` attributes. The Chrome extension reads those to overlay highlights with labels.

For source coloring, also call `tagMeshSource` (mesh mode tagging) or use `data-inspector-source` directly with values: `commerce` (purple, Catalog Service / Cart), `catalog` (purple), `search` (blue, Fusion). For TE Microservices and SAP we'll need to confirm whether the SDK supports custom source values or whether we color via convention.

## Block / Drop-in / Slot label convention

Match the Lucid sketch's labeling so the audience sees the same vocabulary in both diagrams and the live inspector:

- **Block labels:** `{Name} Block` (e.g., `Distributor Block`)
- **Drop-in labels:** `{Name} Drop-in` (e.g., `Pricing Drop-in`) — note: the SDK doesn't have a separate Drop-in primitive in EDS mode; the boilerplate's drop-in containers are the natural Drop-in level
- **Slot labels:** `{Name} Slot` (e.g., `List Price Slot`)

## Static content with no backend

Per the boilerplate's `AGENTS.md`, run the dev server with `--html-folder drafts` to serve static HTML that mimics authored AEM content. Build pages at `drafts/te-pdp.html` and `drafts/te-plp.html` with hardcoded TE content (use the PDP/PLP screenshots for accurate labels, prices, attribute names, etc.). No Fusion connection, no Adobe Commerce admin, no real data fetches.

## Definition of done

- `drafts/te-pdp.html` and `drafts/te-plp.html` render at `localhost:3000/drafts/...` with TE-flavored content (real-ish part numbers, prices, distributor names, attribute values from the screenshots)
- Every Block visible on the page is tagged with `tagBlock` so the inspector finds it
- Slots within each Block are tagged with `tagSlot`
- Source coloring works in the inspector (Fusion = blue, Catalog Service = purple, SAP = orange, Microservices = green)
- The Chrome extension can be loaded and used to toggle highlights live
- A "build state" sequence exists for the demo: PDP build 1 (no annotations) → 16 (full overlay), parallel for PLP
- We can capture full-page screenshots per build state for the deck

## Out of scope (don't go down these rabbit holes)

- No real backend wiring (no Fusion connection, no Adobe Commerce admin, no real graphql)
- No Adobe Developer Console project, no IMS auth flow, no App Builder action deployment
- No multi-page authoring, no nav menus, no working cart, no real checkout
- No mobile responsive perfection (1440px desktop view is what we'll screenshot)
- No accessibility audit beyond what the boilerplate already provides
- No tests beyond eyeballing the dev server

## Where the deliverables go

- EDS pages + blocks: this directory (`presentation/te-eds-mock/`)
- Screenshots for the deck: drop into `../diagrams/` next to PDP.png / PLP.png with build-state suffixes (`pdp-build-1.png`, `pdp-build-16.png`, etc.)
- Talk-track + diagram spec: `../diagrams/d19-pdp-plp-anatomy-sketch.md` (already exists, reference only)

## When in doubt

The architectural-story-vs-pixel-perfection tradeoff: when forced to choose, pick the architectural story. The audience cares that they can see "this Slot reads from Fusion, that Slot reads from SAP via Mesh." They don't care if our shade of orange matches TE's brand book exactly.
