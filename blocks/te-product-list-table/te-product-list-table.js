import {
  tagBlock, tagSlot,
} from '../../scripts/te-inspector.js';

const COLUMNS = [
  { key: 'image', label: '' },
  { key: 'sku', label: 'Part Number / Description' },
  { key: 'price', label: 'Price' },
  { key: 'stock', label: 'Stock' },
  { key: 'protocol', label: 'Communication Protocol' },
  { key: 'mountLoc', label: 'Mounting Location' },
  { key: 'mountMeth', label: 'Mounting Method' },
  { key: 'freq', label: 'Frequency Range' },
  { key: 'antennaType', label: 'Antenna Type' },
  { key: 'compliance', label: 'Compliance' },
  { key: 'actions', label: 'Actions' },
];

const ROWS = [
  {
    image: '📡', sku: 'ANT-LTE-CER-T',
    desc: 'Chip Antenna, Wide Band, Cellular - LTE',
    price: '$3.18', stock: 'In Stock', protocol: 'Cellular - LTE',
    mountLoc: 'Internal/Embedded', mountMeth: 'Surface Mount',
    freq: '698 - 2700 MHz', antennaType: 'Chip', compliance: 'RoHS',
  },
  {
    image: '📡', sku: 'ANT-WIFI-CER-A',
    desc: 'WiFi Chip Antenna, Dual-Band 2.4/5 GHz',
    price: '$2.45', stock: 'In Stock', protocol: 'WiFi 802.11 a/b/g/n/ac',
    mountLoc: 'Internal/Embedded', mountMeth: 'Surface Mount',
    freq: '2400 - 5825 MHz', antennaType: 'Chip', compliance: 'RoHS, REACH',
  },
  {
    image: '📡', sku: 'ANT-GPS-PCB-1',
    desc: 'GPS Patch Antenna PCB Mount',
    price: '$4.20', stock: 'In Stock', protocol: 'GPS L1',
    mountLoc: 'External', mountMeth: 'PCB Mount',
    freq: '1575 MHz', antennaType: 'Patch', compliance: 'RoHS',
  },
  {
    image: '📡', sku: 'ANT-LTE-MAG-V',
    desc: 'Vehicular LTE Antenna, Magnetic Mount',
    price: 'Login to view', stock: 'In Stock', protocol: 'LTE B1/B3/B7',
    mountLoc: 'External', mountMeth: 'Magnetic Mount',
    freq: '698 - 2690 MHz', antennaType: 'Whip', compliance: 'RoHS, REACH',
  },
  {
    image: '📡', sku: 'ANT-NB-IOT-S',
    desc: 'Stamped Metal NB-IoT Antenna',
    price: '$1.85', stock: 'Non-Stocked', protocol: 'NB-IoT, LTE Cat-M1',
    mountLoc: 'Internal/Embedded', mountMeth: 'Surface Mount',
    freq: '699 - 960 MHz', antennaType: 'Stamped', compliance: 'RoHS',
  },
  {
    image: '📡', sku: 'ANT-5G-MM-A',
    desc: '5G mmWave Antenna Array',
    price: 'Contact Sales', stock: 'Lead Time', protocol: '5G NR FR2',
    mountLoc: 'External', mountMeth: 'Bolt-On',
    freq: '24 - 40 GHz', antennaType: 'Array', compliance: 'RoHS, REACH',
  },
  {
    image: '📡', sku: 'ANT-BT-CHIP-X',
    desc: 'Bluetooth 5.0 Chip Antenna',
    price: '$0.92', stock: 'In Stock', protocol: 'Bluetooth 5.0',
    mountLoc: 'Internal/Embedded', mountMeth: 'Surface Mount',
    freq: '2400 MHz', antennaType: 'Chip', compliance: 'RoHS',
  },
  {
    image: '📡', sku: 'ANT-LORA-WHIP',
    desc: 'LoRa Whip Antenna 868 MHz',
    price: '$3.50', stock: 'In Stock', protocol: 'LoRa, Sub-GHz',
    mountLoc: 'External', mountMeth: 'SMA Connector',
    freq: '863 - 870 MHz', antennaType: 'Whip', compliance: 'RoHS, REACH',
  },
];

export default async function decorate(block) {
  block.textContent = '';

  const wrap = document.createElement('div');
  wrap.className = 'te-product-list-table__scroll';

  const table = document.createElement('table');
  table.className = 'te-product-list-table__table';

  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  COLUMNS.forEach((col) => {
    const th = document.createElement('th');
    th.textContent = col.label;
    th.setAttribute('data-inspector-source', col.source);
    headRow.append(th);
  });
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement('tbody');
  ROWS.forEach((row, idx) => {
    const tr = document.createElement('tr');
    if (idx === 0) tr.classList.add('te-product-list-table__row--first');

    COLUMNS.forEach((col) => {
      const td = document.createElement('td');
      td.setAttribute('data-inspector-source', col.source);
      if (col.key === 'image') {
        td.className = 'te-product-list-table__cell-image';
        td.textContent = row.image;
      } else if (col.key === 'sku') {
        td.className = 'te-product-list-table__cell-sku';
        const skuLink = document.createElement('a');
        skuLink.className = 'te-product-list-table__sku-link';
        skuLink.href = '/drafts/te-pdp';
        const sku = document.createElement('div');
        sku.className = 'te-product-list-table__sku';
        sku.textContent = row.sku;
        const desc = document.createElement('div');
        desc.className = 'te-product-list-table__desc';
        desc.textContent = row.desc;
        skuLink.append(sku, desc);
        td.append(skuLink);
        if (idx === 0) tagSlot(td, 'Product Name');
      } else if (col.key === 'price') {
        td.className = 'te-product-list-table__cell-price';
        td.textContent = row.price;
        if (idx === 0) tagSlot(td, 'Product Price');
      } else if (col.key === 'stock') {
        td.className = 'te-product-list-table__cell-stock';
        td.textContent = row.stock;
      } else if (col.key === 'actions') {
        td.className = 'te-product-list-table__cell-actions';
        const actionsRow = document.createElement('div');
        actionsRow.className = 'te-product-list-table__actions-row';
        const cart = document.createElement('button');
        cart.className = 'te-product-list-table__action-cart';
        cart.type = 'button';
        cart.textContent = '+';
        cart.title = 'Add to cart';
        const fav = document.createElement('button');
        fav.className = 'te-product-list-table__action-fav';
        fav.type = 'button';
        fav.textContent = '♡';
        fav.title = 'Save to list';
        actionsRow.append(cart, fav);
        td.append(actionsRow);
        if (idx === 0) {
          tagSlot(actionsRow, 'Product Actions');
        }
      } else {
        td.textContent = row[col.key];
      }
      tr.append(td);
    });

    tbody.append(tr);
  });
  table.append(tbody);
  wrap.append(table);
  block.append(wrap);

  tagBlock(block, 'Product List Page (Fusion)');
}
