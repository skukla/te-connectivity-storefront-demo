import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

// Each tab is its own data-fetching drop-in; the parent product-tabs block is
// a structural tab container and does not pull data on its own. Per d19 Build 3
// and the data-source legend:
//   - Documents tab → Datasheets MS (file metadata)
//   - Features tab  → Lucidworks Fusion (technical attributes)
//   - Product Compliance tab → Compliance MS (RoHS / REACH / regulatory)
//
// Each tab drop-in exposes ONE content slot for the row list (TE-proposed —
// not Adobe-canonical). Granular per-row slots were tried and removed as
// over-decomposition; the row titles inside the list are content, not slot
// boundaries.
const TABS = [
  {
    key: 'documents',
    label: 'Documents',
    blockName: 'Documents (Microservice)',
    contentSlot: 'File List',
    rows: [
      {
        title: 'Product Drawings',
        items: [
          { label: 'CHIP ANTENNA, QUAD BAND LTE, CERAMIC', file: 'ENG_CD_C_ANT-LTE-CER-T_A.pdf' },
        ],
      },
      {
        title: 'CAD Files',
        items: [
          { label: '3D Files', file: '2D_CHM_CHM_ANT-LTE-CER-T_A.20_dxf.zip' },
          { label: '2D Files', file: '2D_CHM_CHM_ANT-LTE-CER-T_A.24_dxf.zip' },
          { label: 'Customer View Model', file: 'external link' },
        ],
      },
      {
        title: 'Datasheets & Catalog Pages',
        items: [
          { label: 'ANT-LTE-CER', file: 'ENG_DS_ANT-LTE-CER-T_A.pdf' },
        ],
      },
      {
        title: 'Product Specifications',
        items: [
          { label: 'Product Specification', file: 'ENG_SS_108-160934_A.pdf' },
        ],
      },
      {
        title: 'Product Change Notification',
        items: [
          { label: 'View Product Change Notification', file: '(Login required)' },
        ],
      },
    ],
  },
  {
    key: 'features',
    label: 'Features',
    blockName: 'Features (Fusion)',
    contentSlot: 'Attribute List',
    rows: [
      { title: 'Frequency Range', items: [{ label: '698 MHz – 2700 MHz', file: '' }] },
      { title: 'Antenna Type', items: [{ label: 'Chip / Internal Embedded', file: '' }] },
      { title: 'Polarization', items: [{ label: 'Linear', file: '' }] },
    ],
  },
  {
    key: 'compliance',
    label: 'Product Compliance',
    blockName: 'Product Compliance (Microservice)',
    contentSlot: 'Compliance List',
    rows: [
      { title: 'RoHS', items: [{ label: 'Compliant', file: '' }] },
      { title: 'REACH', items: [{ label: 'No declared SVHCs', file: '' }] },
      { title: 'Halogen Free', items: [{ label: 'Yes', file: '' }] },
    ],
  },
];

export default async function decorate(block) {
  block.textContent = '';
  // Adopt TE class names so product-detail.css tab rules cascade
  block.classList.add('PDP-tabs-section');

  const wrapper = document.createElement('div');
  wrapper.className = 'pdp-docs-features-wrapper';
  wrapper.id = 'pdp-docs-features';

  const tabBar = document.createElement('ul');
  tabBar.className = 'te-product-tabs__tab-bar nav-tabs';
  tabBar.setAttribute('role', 'tablist');

  const panels = document.createElement('div');
  panels.className = 'te-product-tabs__panels';

  TABS.forEach((tab, idx) => {
    const tabLi = document.createElement('li');
    tabLi.setAttribute('role', 'presentation');
    const tabBtn = document.createElement('a');
    tabBtn.className = 'te-product-tabs__tab';
    if (idx === 0) tabBtn.classList.add('is-active', 'active');
    tabBtn.setAttribute('role', 'tab');
    tabBtn.href = `#${tab.key}`;
    const tabSpan = document.createElement('span');
    tabSpan.textContent = tab.label;
    tabBtn.append(tabSpan);
    tabBtn.dataset.target = tab.key;
    tabLi.append(tabBtn);
    tabBar.append(tabLi);

    const panel = document.createElement('div');
    panel.className = 'te-product-tabs__panel';
    if (idx === 0) panel.classList.add('is-active');
    panel.dataset.key = tab.key;

    // One slot per tab — the content-list region. Rows are plain DOM inside it.
    const contentArea = document.createElement('div');
    contentArea.className = 'te-product-tabs__panel-content';

    tab.rows.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'te-product-tabs__row';
      const titleEl = document.createElement('div');
      titleEl.className = 'te-product-tabs__row-title';
      titleEl.textContent = row.title;
      rowEl.append(titleEl);
      const list = document.createElement('div');
      list.className = 'te-product-tabs__row-list';
      row.items.forEach((item) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'te-product-tabs__item';
        const label = document.createElement('div');
        label.className = 'te-product-tabs__item-label';
        label.textContent = item.label;
        itemEl.append(label);
        if (item.file) {
          const file = document.createElement('a');
          file.className = 'te-product-tabs__item-file';
          file.href = '#';
          file.textContent = item.file;
          itemEl.append(file);
        }
        list.append(itemEl);
      });
      rowEl.append(list);
      contentArea.append(rowEl);
    });

    panel.append(contentArea);
    // Tag the content area as the tab's single content slot.
    tagSlot(contentArea, tab.contentSlot);

    panels.append(panel);
    // Each panel is its own data-fetching drop-in with its own backend.
    tagBlock(panel, tab.blockName);

    tabBtn.addEventListener('click', (e) => {
      e.preventDefault();
      tabBar.querySelectorAll('.te-product-tabs__tab').forEach((b) => b.classList.remove('is-active', 'active'));
      tabBtn.classList.add('is-active', 'active');
      panels.querySelectorAll('.te-product-tabs__panel').forEach((p) => p.classList.remove('is-active'));
      panel.classList.add('is-active');
    });
  });

  wrapper.append(tabBar);
  wrapper.append(panels);
  block.append(wrapper);

  // Parent tabs container is structural — no data fetch, no suffix.
  tagBlock(block, 'Product Tabs');
}
