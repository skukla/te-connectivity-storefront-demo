import {
  tagBlock,
} from '../../scripts/te-inspector.js';

export default async function decorate(block) {
  block.textContent = '';

  const left = document.createElement('div');
  left.className = 'te-plp-toolbar__left';
  ['Compare', 'Add to Quote', 'Add to List'].forEach((label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'te-plp-toolbar__action';
    btn.textContent = label;
    left.append(btn);
  });
  block.append(left);

  const right = document.createElement('div');
  right.className = 'te-plp-toolbar__right';

  const sortWrap = document.createElement('div');
  sortWrap.className = 'te-plp-toolbar__sort';
  const sortLabel = document.createElement('label');
  sortLabel.textContent = 'Sort';
  const sortSelect = document.createElement('select');
  ['Best Match', 'Part Number A-Z', 'Price Low-High', 'Price High-Low', 'Most Compared'].forEach((opt) => {
    const o = document.createElement('option');
    o.textContent = opt;
    sortSelect.append(o);
  });
  sortWrap.append(sortLabel, sortSelect);
  right.append(sortWrap);
  tagBlock(sortWrap, 'Sort By (Fusion)');

  const perPageWrap = document.createElement('div');
  perPageWrap.className = 'te-plp-toolbar__per-page';
  const perPageLabel = document.createElement('label');
  perPageLabel.textContent = 'Per page';
  const perPageSelect = document.createElement('select');
  ['25', '50', '100', '200'].forEach((opt) => {
    const o = document.createElement('option');
    o.textContent = opt;
    perPageSelect.append(o);
  });
  perPageWrap.append(perPageLabel, perPageSelect);
  right.append(perPageWrap);

  block.append(right);

  tagBlock(block, 'PLP Toolbar');
}
