import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const FACETS = [
  { icon: 'fa-broadcast-tower', label: 'Antenna Type' },
  { icon: 'fa-map-marker-alt', label: 'Mounting Location' },
  { icon: 'fa-wrench', label: 'Mounting Method' },
  { icon: 'fa-chart-line', label: 'Frequency Range' },
  { icon: 'fa-globe', label: 'Communication Protocol' },
  { icon: 'fa-bolt', label: 'Polarization' },
  { icon: 'fa-bullseye', label: 'Application' },
  { icon: 'fa-shield-alt', label: 'Compliance' },
  { icon: 'fa-industry', label: 'Manufacturer' },
  { icon: 'fa-box', label: 'Packaging' },
];

export default async function decorate(block) {
  block.textContent = '';

  const head = document.createElement('div');
  head.className = 'te-facet-bar__head';
  const breadcrumb = document.createElement('span');
  breadcrumb.className = 'te-facet-bar__breadcrumb';
  breadcrumb.textContent = 'Antennas';
  head.append(breadcrumb);
  const count = document.createElement('span');
  count.className = 'te-facet-bar__count';
  count.textContent = '41,503 results';
  head.append(count);
  block.append(head);

  const pillRow = document.createElement('div');
  pillRow.className = 'te-facet-bar__pill-row';
  FACETS.forEach((f) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'te-facet-bar__pill';
    const icon = document.createElement('i');
    icon.className = `fa ${f.icon} te-facet-bar__pill-icon`;
    const label = document.createElement('span');
    label.className = 'te-facet-bar__pill-label';
    label.textContent = f.label;
    pill.append(icon, label);
    pillRow.append(pill);
    tagSlot(pill, 'Facet');
  });
  block.append(pillRow);
  tagSlot(pillRow, 'Facets');

  tagBlock(block, 'Facets (Fusion)');
}
