/**
 * TE-flavored static header for the architectural mock.
 * Replaces the boilerplate's dynamic nav-fragment header.
 * The original implementation is preserved in header.original.js.bak.
 */

import { tagBlock } from '../../scripts/te-inspector.js';

const PRIMARY_NAV = [
  { label: 'Products', href: '/drafts/te-plp' },
  { label: 'Industries', href: '#' },
  { label: 'Services & Trainings', href: '#' },
  { label: 'Tools & Resources', href: '#' },
  { label: 'About TE', href: '#' },
  { label: 'Sustainability', href: '#' },
  { label: 'Shop TE Store', href: '#' },
];

export default async function decorate(block) {
  block.textContent = '';

  // Utility bar — TE classes layered for CSS cascade
  const utility = document.createElement('div');
  utility.className = 'te-header__utility utility-bar-wrapper';
  // NOTE: do NOT add TE's layout-imposing classes here (.utility-bar-content imposes
  // a fixed 1024/1440px width; .utility-left/right-content impose floats + 49% widths).
  // We keep our flex layout. Typography-only TE class .te-brand is kept on the brand span.
  utility.innerHTML = `
    <div class="te-header__utility-inner">
      <div class="te-header__utility-left">
        <span class="te-brand">TE CONNECTIVITY (TE)</span>
        <span class="te-header__sep">|</span>
        <span>Need Help? <a href="tel:18005226752"><i class="fa fa-phone"></i> +1 800 522 6752</a></span>
        <span class="te-header__sep">or</span>
        <a href="#chat" class="te-header__chat"><i class="fa fa-comments"></i> Chat</a>
      </div>
      <div class="te-header__utility-right">
        <select class="te-header__locale-lang" aria-label="Language">
          <option>English (EN)</option>
          <option>Deutsch (DE)</option>
          <option>Français (FR)</option>
          <option>中文 (ZH)</option>
        </select>
        <span class="te-header__sep">|</span>
        <select class="te-header__locale-region" aria-label="Region">
          <option>United States ($USD)</option>
          <option>Germany (€EUR)</option>
          <option>United Kingdom (£GBP)</option>
        </select>
      </div>
    </div>
  `;
  block.append(utility);
  tagBlock(utility, 'Utility Bar');

  // Main bar (logo + search + auth + cart)
  const main = document.createElement('div');
  main.className = 'te-header__main';
  main.innerHTML = `
    <div class="te-header__main-inner">
      <a class="te-header__logo" href="/" aria-label="TE Connectivity home">
        <img src="/blocks/header/images/te-connectivity-logo.png" alt="TE Connectivity" class="te-header__logo-img" />
      </a>
      <div class="te-header__search">
        <select class="te-header__search-scope" aria-label="Search scope">
          <option>All Products</option>
          <option>Documents</option>
          <option>News</option>
        </select>
        <input class="te-header__search-input" type="search" placeholder="Search by part # or keyword" aria-label="Search" />
        <button class="te-header__search-btn" type="button" aria-label="Search"><i class="fa fa-search"></i></button>
      </div>
      <div class="te-header__account">
        <i class="fa fa-user-circle te-header__account-icon"></i>
        <div class="te-header__account-text">
          <a href="#login">Log In</a>
          <span class="te-header__account-secondary">My Account <i class="fa fa-caret-down"></i></span>
        </div>
      </div>
      <a href="#cart" class="te-header__cart" aria-label="Cart">
        <i class="fa fa-shopping-cart te-header__cart-icon"></i>
        <span class="te-header__cart-badge">0</span>
        <span class="te-header__cart-label">Cart</span>
      </a>
    </div>
  `;
  block.append(main);
  tagBlock(main.querySelector('.te-header__search'), 'Search Bar (Fusion)');
  tagBlock(main.querySelector('.te-header__account'), 'Sign In (Commerce)');
  tagBlock(main.querySelector('.te-header__cart'), 'Mini Cart (Commerce)');

  // Primary nav strip — TE classes layered for CSS cascade
  const navWrap = document.createElement('div');
  navWrap.className = 'te-header__nav primary-nav-wrapper';
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Primary');
  const navInner = document.createElement('ul');
  navInner.className = 'te-header__nav-inner primary-nav';
  PRIMARY_NAV.forEach((item) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'te-header__nav-link';
    link.href = item.href;
    link.textContent = item.label;
    li.append(link);
    navInner.append(li);
  });
  nav.append(navInner);
  navWrap.append(nav);
  block.append(navWrap);
  tagBlock(navWrap, 'Primary Nav (Fusion)');

  tagBlock(block, 'Header');
}
