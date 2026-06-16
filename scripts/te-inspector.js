/**
 * Architecture tagging helper for the Demo Inspector Chrome extension.
 * Sets data-* attributes that the extension reads to render block/slot overlays.
 *
 * Opt-in: tagging is active only when the URL contains ?inspector (or ?inspector=true).
 * This keeps the DOM clean for normal browsing and partner previews.
 * To activate: append ?inspector to any page URL before loading the extension.
 *
 * Source values map to data-source colors in the inspector overlay:
 *   'commerce'      — Adobe Commerce / Catalog Service (B2C cached price, cart, auth)
 *   'catalog'       — Lucidworks Fusion (product data, taxonomy, facets, search)
 *   'search'        — Fusion search specifically (kept for SDK compatibility)
 *   'sap'           — SAP ERP via API Mesh → MuleSoft (live B2B price/inventory)
 *   'microservices' — TE Microservices via MuleSoft (Distributor, Compliance, etc.)
 *
 * Tagging convention:
 *   tagBlock + at least one tagSlot inside  → drop-in container
 *   tagBlock with no slots                  → plain EDS block (layout / chrome)
 */

const ENABLED = typeof window !== 'undefined'
  && new URLSearchParams(window.location.search).has('inspector');

export const SOURCES = {
  COMMERCE: 'commerce',
  CATALOG: 'catalog',
  SEARCH: 'search',
  SAP: 'sap',
  MICROSERVICES: 'microservices',
};

export function tagBlock(element, name) {
  if (ENABLED) element.setAttribute('data-block-name', name);
}

export function tagSlot(element, name, options) {
  if (!ENABLED) return;
  const attr = options?.useKey ? 'data-slot-key' : 'data-slot';
  element.setAttribute(attr, name);
}

export function tagSource(element, sourceId) {
  if (ENABLED) element.setAttribute('data-inspector-source', sourceId);
}
