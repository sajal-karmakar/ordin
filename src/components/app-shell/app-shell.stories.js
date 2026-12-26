import { Sidebar } from '../sidebar/sidebar.js';
import { Header } from '../header/header.js';
import { PageHeader } from '../page-header/page-header.js';
import { Table } from '../table/table.js';
import { Pagination } from '../pagination/pagination.js';
import { Alert } from '../alert/alert.js';
import { Input } from '../input/input.js';
import { Button } from '../button/button.js';
import { openSheet } from '../sheet/sheet.js';
import { showToast } from '../toast/toast.js';
import { Select } from '../select/select.js';
import './app-shell.css';

export default { title: 'Templates/Journal vouchers', parameters: { layout: 'fullscreen', controls: { disable: true }, docs: { description: { component: 'A full ERP screen built only from Ordin components: Sidebar, Header, Page header, Alert, Table and Pagination. Switch the theme to see it in dark mode.' } } } };

const parties = ['Zeta Fabrics', 'Theta Dye Works', 'Iota Textiles', 'Kappa Accessories', 'Lambda Packaging', 'Mu Garments', 'Nu Yarn Mills', 'Xi Trims & Labels'];
const statuses = ['Approved', 'In review', 'Pending', 'Rejected', 'Draft'];
const all = Array.from({ length: 248 }, (_, i) => ({ code: `JV-${String(248 - i).padStart(4, '0')}`, date: `${String(28 - (i % 28)).padStart(2, '0')}/11/2026`, party: parties[i % 8], status: statuses[(i * 3) % 5], amount: ((i * 7919) % 400 + 10) * 1000 }));
const columns = [{ key: 'code', label: 'Voucher no.', type: 'link', sortable: true }, { key: 'date', label: 'Date', type: 'muted', sortable: true }, { key: 'party', label: 'Party', sortable: true }, { key: 'status', label: 'Status', type: 'status' }, { key: 'amount', label: 'Amount (BDT)', type: 'number', sortable: true }];

export const JournalVouchers = {
  name: 'Journal vouchers',
  render: () => {
    const shell = document.createElement('div');
    shell.className = 'o-shell';
    const nav = [{ label: 'Dashboard' }, { group: 'Transactions' }, { label: 'Vouchers', open: true, items: [{ label: 'Journal voucher', count: 12, current: true }, { label: 'Payment voucher' }, { label: 'Receipt voucher' }, { label: 'Contra voucher' }] }, { label: 'Bank reconciliation' }, { group: 'Ledger' }, { group: 'Reports' }];
    shell.append(Sidebar({ nav }));
    const main = document.createElement('div'); main.className = 'o-shell__main';
    main.append(Header());
    const ph = PageHeader({ breadcrumb: ['Accounts & Finance', 'Vouchers', 'Journal vouchers'], title: 'Journal vouchers', status: '', meta: '248 vouchers · Unit 2 · Nov 2026', secondaryLabel: 'Export', primaryLabel: 'New voucher', primaryIcon: 'plus', tabs: false });
    ph.querySelector('.o-page-header__actions .o-btn--primary').addEventListener('click', () => {
      const f = document.createElement('div'); f.style.cssText = 'display:grid;gap:16px';
      [Input({ label: 'Narration', placeholder: 'What is this voucher for?' }), Select({ label: 'Debit ledger', options: ['Cash in hand', 'Office rent', 'Salaries'] }), Select({ label: 'Credit ledger', options: ['City Bank — Current', 'BRAC Bank — Savings'] }), Input({ label: 'Amount', prefix: 'BDT', placeholder: '0.00' })].forEach((x) => { x.style.width = '100%'; f.append(x); });
      openSheet({ size: 'sm', title: 'New journal voucher', description: 'It is saved as a draft until you submit it.', body: f, primaryLabel: 'Save draft', onPrimary: () => showToast({ type: 'success', title: 'Draft saved', description: 'JV-0249 was saved as a draft.' }) });
    });
    const page = document.createElement('main'); page.className = 'o-shell__page'; page.append(ph);
    const content = document.createElement('div'); content.className = 'o-shell__content';
    const alert = Alert({ tone: 'warning', title: '3 vouchers are waiting for your approval', description: 'The oldest was submitted 2 days ago.', actionLabel: 'Review now' });
    alert.style.maxWidth = 'none';
    content.append(alert);
    const box = document.createElement('div'); box.className = 'o-table-wrap';
    const show = ({ page, perPage }) => {
      // Keep the Table's own wrapper: it re-renders inside it when rows are selected or sorted.
      const t = Table({ columns, rows: all.slice((page - 1) * perPage, page * perPage), selectable: true });
      t.className = 'o-table-scroll'; t.style.overflow = 'auto';
      const old = box.querySelector('.o-table-scroll'); old ? old.replaceWith(t) : box.prepend(t);
    };
    show({ page: 1, perPage: 10 });
    box.append(Pagination({ total: all.length, noun: 'vouchers', onChange: show }));
    content.append(box);
    page.append(content); main.append(page);
    shell.append(main);
    return shell;
  },
};
