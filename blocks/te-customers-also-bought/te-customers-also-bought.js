import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const ITEMS = [
  { sku: '374060A-1JZK', desc: '12 V / 36 V / 48 V Position Automotive', price: '$2.717 per unit', stock: 'In Stock', img: '/blocks/te-customers-also-bought/images/sample-1.png' },
  { sku: 'DRWHI-DH-RPI3', desc: 'Raspberry Pi DIN-Rail Mount Kit', price: '$8.450 per unit', stock: 'In Stock', img: '/blocks/te-customers-also-bought/images/sample-2.png' },
  { sku: '1741512-1', desc: 'Vertical, Wire-to-Board, 3 Row, 9mm…', price: '$0.092 per unit', stock: 'In Stock', img: '/blocks/te-customers-also-bought/images/sample-3.png' },
  { sku: 'DSPSwitchGold', desc: 'DIP Switch Gold Contact 8 Pos', price: '$4.892 per unit', stock: 'In Stock', img: '/blocks/te-customers-also-bought/images/sample-4.png' },
  { sku: 'PPMM38092BL01', desc: 'PCB-Mount Connector', price: 'Login to view', stock: 'In Stock', img: '/blocks/te-customers-also-bought/images/sample-5.png' },
];

export default async function decorate(block) {
  block.textContent = '';

  const title = document.createElement('h2');
  title.className = 'te-customers-also-bought__title';
  title.textContent = 'Customers Also Bought';
  block.append(title);
  tagSlot(title, 'Heading');

  const carousel = document.createElement('div');
  carousel.className = 'te-customers-also-bought__carousel';

  ITEMS.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'te-customers-also-bought__card';

    const thumb = document.createElement('div');
    thumb.className = 'te-customers-also-bought__thumb';
    const thumbImg = document.createElement('img');
    thumbImg.src = item.img;
    thumbImg.alt = item.sku;
    thumb.append(thumbImg);
    card.append(thumb);
    tagSlot(thumb, 'Thumbnail');

    const sku = document.createElement('div');
    sku.className = 'te-customers-also-bought__sku';
    sku.textContent = item.sku;
    card.append(sku);
    tagSlot(sku, 'SKU');

    const desc = document.createElement('div');
    desc.className = 'te-customers-also-bought__desc';
    desc.textContent = item.desc;
    card.append(desc);
    tagSlot(desc, 'Title');

    const price = document.createElement('div');
    price.className = 'te-customers-also-bought__price';
    price.textContent = item.price;
    card.append(price);
    tagSlot(price, 'Price');

    const stock = document.createElement('div');
    stock.className = 'te-customers-also-bought__stock';
    stock.textContent = item.stock;
    card.append(stock);

    carousel.append(card);
  });

  block.append(carousel);

  tagBlock(block, 'Customers Also Bought (Microservice)');
}
