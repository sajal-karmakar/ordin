import { Menu, attachMenu } from './menu.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';
export default {
  title: 'Components/Pickers/Menu', render: (args) => Menu(args),
  tags: ['!autodocs'],
  argTypes: {
    items: { description: 'The rows: { label, icon, shortcut, description, destructive, disabled, onSelect }, plus { divider: true } and { group: "Label" }.', control: 'object' },
    label: { description: 'Name of the menu for screen readers.', table: { defaultValue: { summary: "'Actions'" } } },
  },
  args: { label: 'Actions', items: [{ label: 'Edit', icon: 'pencil' }, { label: 'Duplicate', icon: 'copy', shortcut: 'Ctrl D' }, { label: 'Export PDF', icon: 'download' }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true }] },
  parameters: { docs: { description: { component: 'A list of actions that opens from a button, like "More actions". Arrow keys move, Enter picks, Esc closes. Put destructive actions last, after a divider.' } } },
};
export const Default = {};
export const WithGroups = { name: 'With groups', render: () => Menu({ items: [{ group: 'Voucher' }, { label: 'Edit', icon: 'pencil', shortcut: 'E' }, { label: 'Duplicate', icon: 'copy' }, { group: 'Export' }, { label: 'PDF', icon: 'download' }, { label: 'Excel', icon: 'download', description: 'With all lines', disabled: true }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true }] }) };
export const Try = { name: 'Try it', render: () => {
  const w = document.createElement('div'); w.style.padding = '8px 8px 220px';
  const b = Button({ label: '', variant: 'outline', startIcon: 'more' }); b.classList.add('o-btn--icon'); b.setAttribute('aria-label', 'More actions'); b.querySelector('span')?.remove();
  attachMenu(b, { items: [{ label: 'Edit', icon: 'pencil', onSelect: () => showToast({ type: 'info', title: 'Edit', description: '' }) }, { label: 'Duplicate', icon: 'copy', onSelect: () => showToast({ type: 'success', title: 'Voucher duplicated', description: 'JV-0249 was created as a draft.' }) }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true, onSelect: () => showToast({ type: 'error', title: 'Can\'t delete', description: 'Approved vouchers can\'t be deleted.' }) }] });
  w.append(b); return w; } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
export const DoOrder = { ...docOnly, tags: ['!dev'], render: () => Menu({ items: [{ label: 'Edit', icon: 'pencil' }, { label: 'Duplicate', icon: 'copy' }, { label: 'Export PDF', icon: 'download' }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true }] }) };
export const DontOrder = { ...docOnly, tags: ['!dev'], render: () => Menu({ items: [{ label: 'Delete', icon: 'trash', destructive: true }, { label: 'Export PDF', icon: 'download' }, { label: 'Edit', icon: 'pencil' }, { label: 'Duplicate', icon: 'copy' }] }) };
export const DoVerbs = { ...docOnly, tags: ['!dev'], render: () => Menu({ items: [{ label: 'Approve' }, { label: 'Send back' }, { label: 'Download PDF' }] }) };
export const DontNouns = { ...docOnly, tags: ['!dev'], render: () => Menu({ items: [{ label: 'Approval' }, { label: 'Return to maker for correction of details' }, { label: 'PDF' }] }) };
