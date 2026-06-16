import { tagBlock } from '../../scripts/te-inspector.js';

const PAGES = ['1', '2', '3', '…', '12'];

export default async function decorate(block) {
  block.textContent = '';

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'te-pagination__nav';
  prev.textContent = '‹ Prev';
  prev.disabled = true;
  block.append(prev);

  PAGES.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'te-pagination__page';
    if (idx === 0) btn.classList.add('is-active');
    btn.textContent = p;
    block.append(btn);
  });

  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'te-pagination__nav';
  next.textContent = 'Next ›';
  block.append(next);

  tagBlock(block, 'Pagination (Fusion)');
}
