import { Tabs } from './tabs.js';
export default {
  title: 'Components/Navigation/Tabs', render: (args) => Tabs(args),
  tags: ['!autodocs'],
  argTypes: {
    tabs: { description: 'The tabs: { label, count }. count shows a small number after the label.', control: 'object' },
    selected: { description: 'Index of the selected tab.', control: 'number', table: { defaultValue: { summary: '0' } } },
    label: { description: 'Name of the tab list for screen readers.', table: { defaultValue: { summary: "'Sections'" } } },
    onChange: { description: 'Called with the new index when the selected tab changes. Show the matching panel here.', control: false, table: { type: { summary: '(index: number) => void' } } },
  },
  args: { tabs: [{ label: 'Lines', count: 3 }, { label: 'Attachments', count: 2 }, { label: 'Approval' }, { label: 'History' }, { label: 'Audit log' }], selected: 0, label: 'Voucher sections' },
};
export const Default = {};
export const NoCounts = { name: 'Without counts', args: { tabs: [{ label: 'Summary' }, { label: 'Detail' }, { label: 'By ledger' }] } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
export const WithPanels = { ...docOnly, tags: ['!dev'], name: 'With panels', render: () => {
  const w = document.createElement('div'); w.style.width = '100%';
  const texts = ['3 voucher lines: fabric, trims, freight.', '2 files: invoice PDF and challan.', 'Waiting for the Finance Manager.', 'Created by Rahim on 12 Dec 2026.'];
  const panel = document.createElement('div'); panel.setAttribute('role', 'tabpanel'); panel.style.cssText = 'padding:16px 0;font:14px/1.5 var(--font-family-sans);color:var(--text-base-primary)';
  const t = Tabs({ label: 'Voucher sections', tabs: [{ label: 'Lines', count: 3 }, { label: 'Attachments', count: 2 }, { label: 'Approval' }, { label: 'History' }], onChange: (i) => { panel.textContent = texts[i]; } });
  panel.textContent = texts[0]; w.append(t, panel); return w; } };
export const DoShort = { ...docOnly, tags: ['!dev'], render: () => Tabs({ label: 'Booking', tabs: [{ label: 'Details' }, { label: 'Lines', count: 6 }, { label: 'Approval' }] }) };
export const DontLong = { ...docOnly, tags: ['!dev'], render: () => Tabs({ label: 'Booking', tabs: [{ label: 'Booking details and information' }, { label: 'All booking lines' }, { label: 'Approval workflow status' }] }) };
export const Narrow = { tags: ['!dev'], name: 'Narrow', parameters: { controls: { disable: true } }, render: () => { const w = document.createElement('div'); w.style.width = '280px'; w.append(Tabs({ label: 'Voucher sections', tabs: [{ label: 'Lines', count: 3 }, { label: 'Attachments', count: 2 }, { label: 'Approval' }, { label: 'History' }, { label: 'Audit log' }] })); return w; } };
