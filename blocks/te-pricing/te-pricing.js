import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const TIERS = [
  { packaging: 'Packaging: Piece', qty: '1', price: '$3.18000' },
  { packaging: 'Minimum: 1', qty: '10', price: '$3.13000' },
  { packaging: 'Increments: 1', qty: '50', price: '$3.03000' },
];

export default async function decorate(block) {
  block.textContent = '';

  const shipping = document.createElement('div');
  shipping.className = 'te-pricing__shipping';
  shipping.innerHTML = '<i class="fa fa-truck"></i> Free Shipping available on most items.';
  block.append(shipping);

  const listPrice = document.createElement('div');
  listPrice.className = 'te-pricing__list pricing-content';
  const listLabel = document.createElement('span');
  listLabel.className = 'te-pricing__list-label price-label';
  listLabel.textContent = 'Unit Price (USD):';
  const listValue = document.createElement('span');
  listValue.className = 'te-pricing__list-value';
  listValue.textContent = '$3.18';
  listPrice.append(listLabel, listValue);
  block.append(listPrice);
  tagBlock(listPrice, 'Product Price (Catalog Service)');
  tagSlot(listValue, 'Regular Price');

  const note = document.createElement('p');
  note.className = 'te-pricing__note';
  note.textContent = 'The online pricing may vary from your contracted price. Please log in to see contracted pricing.';
  block.append(note);

  const tableWrap = document.createElement('div');
  tableWrap.className = 'te-pricing__tier-wrap';

  const tierHead = document.createElement('div');
  tierHead.className = 'te-pricing__tier-row te-pricing__tier-row--header';
  ['Packaging', 'Quantity', 'Unit Price'].forEach((label) => {
    const cell = document.createElement('div');
    cell.className = 'te-pricing__tier-cell';
    cell.textContent = label;
    tierHead.append(cell);
  });
  tableWrap.append(tierHead);

  TIERS.forEach((tier) => {
    const row = document.createElement('div');
    row.className = 'te-pricing__tier-row';
    [tier.packaging, tier.qty, tier.price].forEach((val, i) => {
      const cell = document.createElement('div');
      cell.className = 'te-pricing__tier-cell';
      if (i === 2) cell.classList.add('te-pricing__tier-cell--price');
      cell.textContent = val;
      row.append(cell);
    });
    tableWrap.append(row);
  });

  block.append(tableWrap);
  tagBlock(tableWrap, 'Tier Pricing (Catalog Service)');
  tagSlot(tierHead, 'Tier Header');
  tableWrap.querySelectorAll('.te-pricing__tier-row:not(.te-pricing__tier-row--header)').forEach((row) => {
    tagSlot(row, 'Tier Row');
  });

  // Structural wrapper — groups Product Price + Tier Pricing for layout.
  // No data fetch of its own; no system suffix.
  tagBlock(block, 'Pricing');
}
