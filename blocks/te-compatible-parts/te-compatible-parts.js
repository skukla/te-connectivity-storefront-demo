import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const PARTS = [
  {
    category: 'ACCESSORY',
    sku: 'QWRC8-L',
    description: 'MISCACC, RC, MHz CH RAIN CAP NMO Style',
    priceFrom: '$11.04',
    stock: 'In-Stock',
    img: '/blocks/te-compatible-parts/images/qwrc8.png',
  },
];

export default async function decorate(block) {
  block.textContent = '';
  block.classList.add('compatible-parts');

  const title = document.createElement('h2');
  title.className = 'te-compatible-parts__title';
  title.textContent = 'Compatible Parts';
  block.append(title);

  const card = document.createElement('div');
  card.className = 'te-compatible-parts__card';

  const filter = document.createElement('a');
  filter.className = 'te-compatible-parts__filter';
  filter.href = '#filter';
  filter.textContent = 'Filter By Specification';
  card.append(filter);

  const list = document.createElement('div');
  list.className = 'te-compatible-parts__list';

  PARTS.forEach((p) => {
    const row = document.createElement('div');
    row.className = 'te-compatible-parts__row';

    const thumb = document.createElement('div');
    thumb.className = 'te-compatible-parts__thumb';
    if (p.img) {
      const img = document.createElement('img');
      img.src = p.img;
      img.alt = p.sku;
      thumb.append(img);
    }
    row.append(thumb);

    const info = document.createElement('div');
    info.className = 'te-compatible-parts__info';
    const cat = document.createElement('div');
    cat.className = 'te-compatible-parts__category';
    cat.textContent = p.category;
    const skuEl = document.createElement('div');
    skuEl.className = 'te-compatible-parts__sku';
    skuEl.textContent = p.sku;
    const desc = document.createElement('div');
    desc.className = 'te-compatible-parts__description';
    desc.textContent = p.description;
    info.append(cat, skuEl, desc);
    row.append(info);

    const meta = document.createElement('div');
    meta.className = 'te-compatible-parts__meta';
    const price = document.createElement('div');
    price.className = 'te-compatible-parts__price';
    price.textContent = `From: ${p.priceFrom}`;
    const stock = document.createElement('div');
    stock.className = 'te-compatible-parts__stock';
    stock.textContent = p.stock;
    meta.append(price, stock);
    row.append(meta);

    const cta = document.createElement('a');
    cta.className = 'te-compatible-parts__cta';
    cta.href = '#view';
    cta.textContent = 'VIEW PRODUCT';
    row.append(cta);

    list.append(row);
  });

  card.append(list);
  block.append(card);

  tagBlock(block, 'Compatible Parts (Microservice)');
  tagSlot(title, 'Heading');
  tagSlot(filter, 'Filter Action');
  tagSlot(list, 'Part List');
}
