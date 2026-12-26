import { Pagination } from './pagination.js';
import { Table } from '../table/table.js';

export default {
  title: 'Components/Navigation/Pagination',
  render: (args) => Pagination(args),
  args: { total: 42, page: 2, perPage: 10, noun: 'bookings' },
  parameters: { docs: { description: { component: 'Sits under a Table. Shows which rows are on screen, lets people change rows per page, and moves between pages. Previous is turned off on the first page and Next on the last.' } } },
};

export const Middle = {};
export const First = { args: { page: 1 } };
export const Last = { args: { page: 5 } };

const parties = ['Zeta Fabrics', 'Theta Dye Works', 'Iota Textiles', 'Kappa Accessories', 'Lambda Packaging', 'Mu Garments', 'Nu Yarn Mills', 'Xi Trims & Labels'];
const statuses = ['Approved', 'In review', 'Pending', 'Rejected', 'Draft'];
const all = Array.from({ length: 42 }, (_, i) => ({
  code: `VCH-${2001 + i}`, date: `${String(1 + (i % 28)).padStart(2, '0')}/11/2026`, party: parties[i % parties.length],
  status: statuses[(i * 3) % statuses.length], amount: ((i * 7919) % 400 + 10) * 1000,
}));
const columns = [
  { key: 'code', label: 'Voucher code', type: 'link' }, { key: 'date', label: 'Date', type: 'muted' },
  { key: 'party', label: 'Customer' }, { key: 'status', label: 'Status', type: 'status' }, { key: 'amount', label: 'Amount (BDT)', type: 'number' },
];

export const WithTable = {
  name: 'With table',
  parameters: { controls: { disable: true } },
  render: () => {
    const box = document.createElement('div');
    box.className = 'o-table-wrap';
    const show = ({ page, perPage }) => {
      const t = Table({ columns, rows: all.slice((page - 1) * perPage, page * perPage) });
      t.className = 'o-table-scroll'; t.style.overflow = 'auto';
      const old = box.querySelector('.o-table-scroll');
      old ? old.replaceWith(t) : box.prepend(t);
    };
    show({ page: 1, perPage: 10 });
    box.append(Pagination({ total: all.length, noun: 'vouchers', onChange: show }));
    return box;
  },
};
