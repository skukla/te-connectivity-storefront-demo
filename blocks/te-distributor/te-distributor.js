import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const DISTRIBUTORS = [
  { name: 'Mouser Electronics', stock: '1.99k', price: '$3.18', url: '#' },
  { name: 'Digikey Electronics', stock: '1.99k', price: '$3.18', url: '#' },
  { name: 'Avnet', stock: '0', price: '$3.71', url: '#' },
  { name: 'Master Electronics', stock: '90', price: '$5.00', url: '#' },
];

const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America'];

export default async function decorate(block) {
  block.textContent = '';

  const heading = document.createElement('h3');
  heading.className = 'te-distributor__heading';
  heading.textContent = 'SHOP OUR DISTRIBUTORS';
  block.append(heading);

  const regionWrap = document.createElement('div');
  regionWrap.className = 'te-distributor__region';
  const regionSelect = document.createElement('select');
  regionSelect.setAttribute('aria-label', 'Region');
  REGIONS.forEach((r) => {
    const opt = document.createElement('option');
    opt.value = r;
    opt.textContent = r;
    regionSelect.append(opt);
  });
  regionWrap.append(regionSelect);
  const seeAll = document.createElement('a');
  seeAll.className = 'te-distributor__see-all';
  seeAll.href = '#';
  seeAll.textContent = 'See all prices and stock';
  regionWrap.append(seeAll);
  block.append(regionWrap);

  const table = document.createElement('div');
  table.className = 'te-distributor__table';

  const header = document.createElement('div');
  header.className = 'te-distributor__row te-distributor__row--header';
  ['Distributor', 'Stock', 'Price', ''].forEach((label) => {
    const cell = document.createElement('div');
    cell.className = 'te-distributor__cell';
    cell.textContent = label;
    header.append(cell);
  });
  table.append(header);

  DISTRIBUTORS.forEach((d) => {
    const row = document.createElement('div');
    row.className = 'te-distributor__row';

    const nameCell = document.createElement('div');
    nameCell.className = 'te-distributor__cell te-distributor__name distributor-name';
    nameCell.textContent = d.name;
    row.append(nameCell);

    const stockCell = document.createElement('div');
    stockCell.className = 'te-distributor__cell te-distributor__stock';
    stockCell.textContent = d.stock;
    row.append(stockCell);

    const priceCell = document.createElement('div');
    priceCell.className = 'te-distributor__cell te-distributor__price';
    priceCell.textContent = d.price;
    row.append(priceCell);

    const ctaCell = document.createElement('div');
    ctaCell.className = 'te-distributor__cell te-distributor__cta-cell';
    const cta = document.createElement('a');
    cta.className = 'te-distributor__cta';
    cta.href = d.url;
    cta.textContent = 'SHOP NOW';
    ctaCell.append(cta);
    row.append(ctaCell);

    table.append(row);
  });

  block.append(table);

  const more = document.createElement('a');
  more.className = 'te-distributor__more';
  more.href = '#';
  more.textContent = 'View More Distributors';
  block.append(more);

  tagBlock(block, 'Distributor (Microservice)');
  tagSlot(heading, 'Heading');
  tagSlot(regionWrap, 'Region Selector');
  tagSlot(table, 'Distributor List');
}
