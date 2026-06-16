/**
 * TE-flavored static footer for the architectural mock.
 * Replaces the boilerplate's dynamic fragment-based footer.
 * The original implementation is preserved in footer.original.js.bak.
 */

import { tagBlock } from '../../scripts/te-inspector.js';

const COLUMNS = [
  {
    title: 'Contact Our Team — 24/7 Support',
    items: [
      { icon: 'fa-phone', text: '+1 800 522 6752' },
      { icon: 'fa-comments', text: 'Chat' },
      { icon: 'fa-envelope', text: 'Submit Feedback' },
      { icon: '', text: 'See Support Details' },
    ],
    social: [
      { brand: 'fa-facebook-f', label: 'Facebook' },
      { brand: 'fa-instagram', label: 'Instagram' },
      { brand: 'fa-youtube', label: 'YouTube' },
      { brand: 'fa-linkedin-in', label: 'LinkedIn' },
    ],
  },
  {
    title: 'Access Partner Information',
    items: [
      { text: 'Distributors' },
      { text: 'Suppliers' },
      { text: 'Supplier Diversity' },
    ],
  },
  {
    title: 'Get Answers Now',
    items: [
      { text: 'Authorized Distributors & Resellers' },
      { text: 'Product FAQs' },
      { text: 'Samples FAQs' },
      { text: 'TE Store FAQs' },
      { text: 'Terms and Conditions of Sale' },
      { text: 'Samples Terms and Conditions' },
    ],
  },
  {
    title: 'Select Your Preferences',
    items: [
      { text: 'Language: English (EN)' },
      { text: 'Ship to: United States ($USD)' },
    ],
  },
];

const LEGAL = [
  'Terms of Use',
  'Privacy',
  'US Privacy',
  'Cookie Policy',
  'Accessibility',
  'Security',
  'Site Map',
];

export default async function decorate(block) {
  block.textContent = '';
  // Adopt TE class names so product-detail.css footer rules cascade
  block.classList.add('footer-content-container');
  block.id = 'te-footer';

  const wrap = document.createElement('div');
  wrap.className = 'te-footer__wrap nav-wrapper';

  const cols = document.createElement('div');
  cols.className = 'te-footer__cols footer-content';

  COLUMNS.forEach((col) => {
    const c = document.createElement('div');
    c.className = 'te-footer__col';

    const t = document.createElement('h3');
    t.className = 'te-footer__col-title column-title';
    t.textContent = col.title;
    c.append(t);

    const list = document.createElement('ul');
    list.className = 'te-footer__col-list';
    col.items.forEach((item) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#';
      if (item.icon) {
        const i = document.createElement('i');
        i.className = `fa ${item.icon} te-footer__col-icon`;
        a.append(i);
      }
      a.append(document.createTextNode(item.text));
      li.append(a);
      list.append(li);
    });
    c.append(list);

    if (col.social) {
      const social = document.createElement('div');
      social.className = 'te-footer__social';
      const lbl = document.createElement('span');
      lbl.className = 'te-footer__social-label';
      lbl.textContent = 'Connect With Us';
      social.append(lbl);
      const icons = document.createElement('div');
      icons.className = 'te-footer__social-icons';
      col.social.forEach((s) => {
        const a = document.createElement('a');
        a.href = '#';
        a.className = 'te-footer__social-icon';
        a.setAttribute('aria-label', s.label);
        const i = document.createElement('i');
        i.className = `fab ${s.brand}`;
        a.append(i);
        icons.append(a);
      });
      social.append(icons);
      c.append(social);
    }

    cols.append(c);
  });

  wrap.append(cols);

  const tagline = document.createElement('div');
  tagline.className = 'te-footer__tagline';
  tagline.textContent = 'TE Connectivity empowers engineers by designing and manufacturing sensor and connectivity solutions for our increasingly connected world.';
  wrap.append(tagline);

  const legal = document.createElement('div');
  legal.className = 'te-footer__legal';
  const legalLeft = document.createElement('div');
  legalLeft.className = 'te-footer__legal-links';
  LEGAL.forEach((label, idx) => {
    if (idx > 0) {
      const sep = document.createElement('span');
      sep.className = 'te-footer__legal-sep';
      sep.textContent = '|';
      legalLeft.append(sep);
    }
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = label;
    legalLeft.append(a);
  });
  const legalRight = document.createElement('div');
  legalRight.className = 'te-footer__legal-copy';
  legalRight.textContent = '© 2026 TE Connectivity. All Rights Reserved.';
  legal.append(legalLeft, legalRight);
  wrap.append(legal);

  block.append(wrap);
  tagBlock(block, 'Footer');
}
