import { Menu, attachMenu } from './menu.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';
export default {
  title: 'Components/Pickers/Menu', render: () => Menu(),
  parameters: { controls: { disable: true }, docs: { description: { component: 'A list of actions that opens from a button, like "More actions". Arrow keys move, Enter picks, Esc closes. Put destructive actions last, after a divider.' } } },
};
export const Default = {};
export const WithGroups = { name: 'With groups', render: () => Menu({ items: [{ group: 'Voucher' }, { label: 'Edit', icon: 'pencil', shortcut: 'E' }, { label: 'Duplicate', icon: 'copy' }, { group: 'Export' }, { label: 'PDF', icon: 'download' }, { label: 'Excel', icon: 'download', description: 'With all lines', disabled: true }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true }] }) };
export const Try = { name: 'Try it', render: () => {
  const w = document.createElement('div'); w.style.padding = '8px 8px 220px';
  const b = Button({ label: '', variant: 'outline', startIcon: 'more' }); b.classList.add('o-btn--icon'); b.setAttribute('aria-label', 'More actions'); b.querySelector('span')?.remove();
  attachMenu(b, { items: [{ label: 'Edit', icon: 'pencil', onSelect: () => showToast({ type: 'info', title: 'Edit', description: '' }) }, { label: 'Duplicate', icon: 'copy', onSelect: () => showToast({ type: 'success', title: 'Voucher duplicated', description: 'JV-0249 was created as a draft.' }) }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true, onSelect: () => showToast({ type: 'error', title: 'Can\'t delete', description: 'Approved vouchers can\'t be deleted.' }) }] });
  w.append(b); return w; } };
