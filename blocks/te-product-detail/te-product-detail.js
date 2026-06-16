import { decorateBlock, loadBlock } from '../../scripts/aem.js';
import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const PRODUCT = {
  partNumber: 'ANT-LTE-CER-T',
  status: 'ACTIVE',
  subtitle: 'Chip Antenna, Wide Band, Cellular / LTE, Internal/Embedded Mount, Surface Mount, Solder, Omnidirectional, Single Port, 3 < 6 dBi Peak Gain',
  attributes: [
    { label: 'TE Internal #', value: 'ANT-LTE-CER-T' },
    { label: 'TE Internal Description', value: 'Antenna CER LTE 37x5 SMT T&R' },
    { label: 'Communication Protocol', value: 'Cat-M/NB-IoT | Cellular | LTE' },
    { label: 'Mounting Location', value: 'Internal/Embedded' },
    { label: 'Mounting Method', value: 'Surface Mount' },
    { label: 'Frequency Category', value: '698 – 2700' },
    { label: 'Antenna Type', value: 'Chip' },
  ],
  imageSrc: '/blocks/te-product-detail/images/antenna-pdp.png',
};

// Map nested block class names to layout zones in the PDP composition.
// Right rail (under the right info column): pricing, stock-cart, distributor,
// customer-support, samples — the buy-box / channel-availability zone.
// Below (full width under the gallery + info row): tabs, compatible parts,
// customers-also-bought — the deep-dive / cross-sell zone.
const RAIL_BLOCK_CLASSES = new Set([
  'te-pricing',
  'te-stock-cart',
  'te-distributor',
  'te-customer-support',
  'te-samples',
]);
const BELOW_BLOCK_CLASSES = new Set([
  'te-product-tabs',
  'te-compatible-parts',
  'te-customers-also-bought',
]);

export default async function decorate(block) {
  // Layer TE-real cascade ancestor onto the section so descendants inherit
  // the product-detail-scoped rules from styles/te-real/product-detail.css.
  const section = block.closest('.section');
  if (section) section.classList.add('product-detail');

  // Capture the nested-block elements before we clear the block content.
  // Source: <div class="te-product-detail"><div>{...nested blocks}</div></div>.
  const innerDiv = block.firstElementChild;
  const nestedBlocks = innerDiv
    ? [...innerDiv.children].filter(
      (el) => el.tagName === 'DIV' && el.classList.length > 0 && el.classList[0].startsWith('te-'),
    )
    : [];

  block.textContent = '';

  // Title row + ShortDescription (full width above the gallery + info row)
  const titleRow = document.createElement('div');
  titleRow.className = 'te-product-detail__title-row';
  const title = document.createElement('h1');
  title.className = 'te-product-detail__title product-name';
  title.textContent = PRODUCT.partNumber;
  const status = document.createElement('span');
  status.className = 'te-product-detail__status';
  status.innerHTML = `<i class="fa fa-check-circle"></i> ${PRODUCT.status}`;
  titleRow.append(title, status);
  block.append(titleRow);
  tagSlot(titleRow, 'Title');

  const subtitleTop = document.createElement('p');
  subtitleTop.className = 'te-product-detail__subtitle';
  subtitleTop.textContent = PRODUCT.subtitle;
  block.append(subtitleTop);
  tagSlot(subtitleTop, 'Short Description');

  // Layout grid: thumbs + image + info (left column area)
  const layout = document.createElement('div');
  layout.className = 'te-product-detail__layout';

  const thumbs = document.createElement('div');
  thumbs.className = 'te-product-detail__thumbs';
  for (let i = 0; i < 4; i += 1) {
    const t = document.createElement('div');
    t.className = 'te-product-detail__thumb';
    if (i === 0) t.classList.add('is-active');
    const ti = document.createElement('img');
    ti.src = PRODUCT.imageSrc;
    ti.alt = `${PRODUCT.partNumber} view ${i + 1}`;
    t.append(ti);
    thumbs.append(t);
  }
  layout.append(thumbs);
  tagSlot(thumbs, 'Carousel Thumbnail');

  const imageWrap = document.createElement('div');
  imageWrap.className = 'te-product-detail__image';
  const img = document.createElement('img');
  img.src = PRODUCT.imageSrc;
  img.alt = PRODUCT.partNumber;
  img.className = 'te-product-detail__image-img';
  imageWrap.append(img);
  layout.append(imageWrap);
  tagSlot(imageWrap, 'Carousel Main Image');

  const info = document.createElement('div');
  info.className = 'te-product-detail__info';

  const specList = document.createElement('dl');
  specList.className = 'te-product-detail__specs';
  PRODUCT.attributes.forEach((attr) => {
    const dt = document.createElement('dt');
    dt.textContent = attr.label;
    const dd = document.createElement('dd');
    dd.textContent = attr.value;
    specList.append(dt, dd);
  });
  info.append(specList);
  tagSlot(specList, 'Attributes');

  const inlineActions = document.createElement('div');
  inlineActions.className = 'te-product-detail__inline-actions';
  inlineActions.innerHTML = `
    <a href="#" class="te-product-detail__inline-link"><i class="fa fa-list"></i> Add to List <i class="fa fa-caret-down"></i></a>
    <a href="#" class="te-product-detail__inline-link"><i class="fa fa-gift"></i> Get Free Samples</a>
  `;
  info.append(inlineActions);

  const actions = document.createElement('div');
  actions.className = 'te-product-detail__actions';
  ['Similar Products', 'Compatible Parts & Tooling'].forEach((label) => {
    const btn = document.createElement('a');
    btn.className = 'te-product-detail__action';
    btn.href = '#';
    btn.textContent = label;
    actions.append(btn);
  });
  info.append(actions);

  layout.append(info);
  block.append(layout);

  // Right-rail zone: nested PDP-only drop-ins that hang off the buy-box.
  const rail = document.createElement('div');
  rail.className = 'te-product-detail__rail';
  // Below-content zone: nested PDP-only drop-ins shown full width under the
  // gallery + rail row (tabs / compatible parts / cross-sell).
  const belowZone = document.createElement('div');
  belowZone.className = 'te-product-detail__below';

  nestedBlocks.forEach((nested) => {
    // EDS expects `.{name}-wrapper > .{name}` structure so that decorateBlock
    // can find the wrapper and attach `.{name}-wrapper` class. We add the
    // wrapper here since the original wrappers in HTML are stripped by
    // section decoration.
    const wrapper = document.createElement('div');
    wrapper.append(nested);

    const cls = nested.classList[0];
    if (RAIL_BLOCK_CLASSES.has(cls)) rail.append(wrapper);
    else if (BELOW_BLOCK_CLASSES.has(cls)) belowZone.append(wrapper);
    else belowZone.append(wrapper); // fallback: render below
  });

  block.append(rail);
  block.append(belowZone);

  // Decorate and load each nested block via the EDS lifecycle.
  nestedBlocks.forEach((nested) => decorateBlock(nested));
  await Promise.all(nestedBlocks.map((nested) => loadBlock(nested)));

  tagBlock(block, 'Product Details (Fusion)');
}
