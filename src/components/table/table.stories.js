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
  tags: ['!autodocs'],
  argTypes: {
    columns: { description: '{ key, label, type, sortable, info }. info adds a tooltip icon after the label. type: text | number | link | status | muted.', control: 'object' },
    rows: { description: 'One object per row, keyed by column key.', control: 'object' },
    selectable: { description: 'Adds a checkbox to each row and a select-all box in the header.', table: { defaultValue: { summary: 'false' } } },
    compact: { description: 'Shorter rows, for dense screens.', table: { defaultValue: { summary: 'false' } } },
    actions: { description: 'Adds Edit, Copy and Delete icon buttons at the end of each row.', table: { defaultValue: { summary: 'false' } } },
    footer: { description: 'Adds a total row for number columns.', table: { defaultValue: { summary: 'false' } } },
    caption: { description: 'Name of the table for screen readers.', table: { defaultValue: { summary: "'Journal vouchers'" } } },
    onSelectionChange: { description: 'Called with the ticked rows when they change.', control: false },
    onAction: { description: "Called with ('edit' | 'copy' | 'delete', row) for the row buttons.", control: false },
  },
  args: { selectable: false, compact: false, actions: false, footer: false, caption: 'Journal vouchers' },
  parameters: { docs: { description: { component: 'Shows records in rows and columns. Numbers are right-aligned with tabular digits. Click a column title to sort. Use Compact for dense screens.' } } },
};

export const Default = {};
export const Selectable = { args: { selectable: true } };
export const WithActions = { name: 'With actions', args: { actions: true } };
export const WithTotal = { name: 'With total', args: { footer: true } };
export const Compact = { args: { compact: true, selectable: true } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
export const WithInfo = { name: 'With info', render: () => Table({ columns: columns.map((c) => c.key === 'amount' ? { ...c, info: 'Net amount after VAT and AIT.' } : c), rows }) };
