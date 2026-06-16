import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const ACTIONS = [
  { label: 'CHAT WITH US', icon: 'fa-comments', href: '#chat' },
  { label: 'EMAIL US', icon: 'fa-envelope', href: '#email' },
  { label: 'CALL US', icon: 'fa-phone', href: '#call' },
];

export default async function decorate(block) {
  block.textContent = '';

  const heading = document.createElement('h3');
  heading.className = 'te-customer-support__heading';
  heading.textContent = 'We are here to help!';
  block.append(heading);

  const intro = document.createElement('p');
  intro.className = 'te-customer-support__intro';
  intro.textContent = 'Get in touch with our product experts.';
  block.append(intro);

  const list = document.createElement('div');
  list.className = 'te-customer-support__actions';
  ACTIONS.forEach((a) => {
    const link = document.createElement('a');
    link.className = 'te-customer-support__action';
    link.href = a.href;
    const icon = document.createElement('i');
    icon.className = `fa ${a.icon} te-customer-support__icon`;
    const label = document.createElement('span');
    label.className = 'te-customer-support__label';
    label.textContent = a.label;
    link.append(icon, label);
    list.append(link);
    tagSlot(link, 'Action');
  });
  block.append(list);

  tagBlock(block, 'Customer Support (Microservice)');
  tagSlot(heading, 'Heading');
  tagSlot(intro, 'Intro');
  tagSlot(list, 'Actions');
}
