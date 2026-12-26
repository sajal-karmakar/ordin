import { Table } from './table.js';

const columns = [
  { key: 'code', label: 'Voucher code', type: 'link', sortable: true },
  { key: 'date', label: 'Date', type: 'muted', sortable: true },
  { key: 'party', label: 'Customer', sortable: true },
  { key: 'status', label: 'Status', type: 'status' },
  { key: 'amount', label: 'Amount (BDT)', type: 'number', sortable: true },
];
const rows = [
  { code: 'VCH-2001', date: '21/11/2026', party: 'Zeta Fabrics', status: 'Approved', amount: 200000 },
  { code: 'VCH-2002', date: '21/11/2026', party: 'Theta Dye Works', status: 'In review', amount: 60000 },
  { code: 'VCH-2003', date: '22/11/2026', party: 'Iota Textiles', status: 'Pending', amount: 400000 },
  { code: 'VCH-2004', date: '23/11/2026', party: 'Kappa Accessories', status: 'Rejected', amount: 20000 },
  { code: 'VCH-2005', date: '23/11/2026', party: 'Lambda Packaging', status: 'Draft', amount: 15000 },
  { code: 'VCH-2006', date: '24/11/2026', party: 'Mu Garments', status: 'Approved', amount: 85000 },
];

export default {
  title: 'Components/Data/Table',
  render: (args) => Table({ columns, rows, ...args }),
  args: { selectable: false, compact: false, actions: false, footer: false },
  parameters: { docs: { description: { component: 'Shows records in rows and columns. Numbers are right-aligned with tabular digits. Click a column title to sort. Use Compact for dense screens.' } } },
};

export const Default = {};
export const Selectable = { args: { selectable: true } };
export const WithActions = { name: 'With actions', args: { actions: true } };
export const WithTotal = { name: 'With total', args: { footer: true } };
export const Compact = { args: { compact: true, selectable: true } };
