import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

export default async function decorate(block) {
  block.textContent = '';

  const stock = document.createElement('div');
  stock.className = 'te-stock-cart__stock';
  stock.innerHTML = '<i class="fa fa-check-circle"></i> <span class="te-stock-cart__stock-count">1,705</span> IN TE STOCK &ndash; SHIPS IMMEDIATELY';
  block.append(stock);
  tagBlock(stock, 'Stock Indicator (Catalog Service)');
  const stockCount = stock.querySelector('.te-stock-cart__stock-count');
  if (stockCount) tagSlot(stockCount, 'Stock Count');

  const qtyRow = document.createElement('div');
  qtyRow.className = 'te-stock-cart__qty-row';
  const qtyLabel = document.createElement('span');
  qtyLabel.className = 'te-stock-cart__qty-label';
  qtyLabel.textContent = 'QTY';
  qtyRow.append(qtyLabel);

  const qtyControl = document.createElement('div');
  qtyControl.className = 'te-stock-cart__qty-control';
  const minus = document.createElement('button');
  minus.className = 'te-stock-cart__qty-btn';
  minus.type = 'button';
  minus.textContent = '−';
  const qtyInput = document.createElement('input');
  qtyInput.className = 'te-stock-cart__qty-input';
  qtyInput.type = 'number';
  qtyInput.value = '1';
  qtyInput.min = '1';
  const plus = document.createElement('button');
  plus.className = 'te-stock-cart__qty-btn';
  plus.type = 'button';
  plus.textContent = '+';
  qtyControl.append(minus, qtyInput, plus);
  qtyRow.append(qtyControl);
  block.append(qtyRow);
  tagBlock(qtyRow, 'Quantity');

  const extended = document.createElement('div');
  extended.className = 'te-stock-cart__extended';
  const extendedLabel = document.createElement('span');
  extendedLabel.className = 'te-stock-cart__extended-label';
  extendedLabel.textContent = 'Extended Price';
  const extendedValue = document.createElement('span');
  extendedValue.className = 'te-stock-cart__extended-value';
  extendedValue.textContent = '$3.18';
  extended.append(extendedLabel, extendedValue);
  block.append(extended);

  const cta = document.createElement('button');
  cta.className = 'te-stock-cart__cta';
  cta.type = 'button';
  cta.innerHTML = '<i class="fa fa-cart-plus"></i><span>ADD TO CART</span>';
  block.append(cta);
  tagSlot(cta, 'Actions');

  tagBlock(block, 'Add to Cart (Commerce)');
}
