import { Switch } from '../switch/switch.js';
import { Checkbox, CheckboxGroup } from './checkbox.js';

export default {
  title: 'Components/Inputs/Checkbox',
  render: (args) => Checkbox(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text next to the box. Clicking it toggles the box.', table: { defaultValue: { summary: "'Include VAT'" } } },
    description: { description: 'Smaller text under the label, to explain the option.', table: { defaultValue: { summary: "''" } } },
    checked: { description: 'Checked, unchecked or partly checked (for “select all”).', control: 'inline-radio', options: [false, true, 'indeterminate'], table: { type: { summary: "boolean | 'indeterminate'" }, defaultValue: { summary: 'false' } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
  },
  args: { label: 'Include VAT', description: '', checked: false, state: 'default' },
  parameters: { docs: { description: { component: 'Lets people turn one option on or off, or pick several from a list. Use indeterminate for a "select all" box when only some rows are picked.' } } },
};

export const Unchecked = {};
export const Checked = { args: { checked: true } };
export const Indeterminate = { args: { checked: 'indeterminate', label: 'Select all' } };
export const WithDescription = { name: 'With description', args: { checked: true, description: 'Adds 15% VAT to the total amount.' } };
export const Error = { args: { state: 'error', label: 'I confirm the amounts are correct' } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', checked: true } };
export const Disabled = { args: { state: 'disabled' } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const stack = (dir, ...kids) => { const c = document.createElement('div'); c.style.cssText = `display:flex;flex-direction:${dir};gap:${dir === 'row' ? 24 : 12}px;flex-wrap:wrap`; c.append(...kids); return c; };
export const Group = { ...docOnly, tags: ['!dev'], name: 'Group', render: () => CheckboxGroup({ label: 'Notify me when', options: ['A voucher is submitted', 'A voucher is approved', 'A payment fails'], value: ['A voucher is submitted', 'A voucher is approved'], helper: 'Pick any.' }) };
export const GroupError = { ...docOnly, tags: ['!dev'], name: 'Group error', render: () => CheckboxGroup({ label: 'Departments', options: ['Accounts & Finance', 'Merchandising', 'Store'], state: 'error', required: true, helper: 'Pick at least one department.' }) };
export const SingleError = { ...docOnly, tags: ['!dev'], name: 'Single error', render: () => CheckboxGroup({ label: 'Confirmation', options: ['I confirm the amounts are correct'], state: 'error', required: true, helper: 'Confirm the amounts to submit the voucher.' }) };
export const SelectAll = { ...docOnly, tags: ['!dev'], name: 'Select all', render: () => {
  const all = Checkbox({ label: 'All departments', checked: 'indeterminate' });
  const kids = ['Accounts & Finance', 'Merchandising', 'Store'].map((l, i) => Checkbox({ label: l, checked: i < 2 }));
  const inner = stack('column', ...kids); inner.style.paddingLeft = '28px';
  const sync = () => { const b = kids.map((k) => k.querySelector('input').checked); const a = all.querySelector('input'); a.checked = b.every(Boolean); a.indeterminate = b.some(Boolean) && !a.checked; };
  all.querySelector('input').addEventListener('change', (e) => { kids.forEach((k) => { k.querySelector('input').checked = e.target.checked; }); sync(); });
  kids.forEach((k) => k.querySelector('input').addEventListener('change', sync));
  return stack('column', all, inner);
} };
export const DoVertical = { ...docOnly, tags: ['!dev'], render: () => CheckboxGroup({ label: 'Booking types', options: ['Fabric', 'Trims', 'Packaging'], value: [] }) };
export const DontHorizontalLong = { ...docOnly, tags: ['!dev'], render: () => CheckboxGroup({ label: 'Booking types', orientation: 'horizontal', options: ['Fabric booking', 'Trims and accessories booking', 'Packaging booking'], value: [] }) };
export const DoPositive = { ...docOnly, tags: ['!dev'], render: () => Checkbox({ label: 'Email the PDF to the buyer' }) };
export const DontNegative = { ...docOnly, tags: ['!dev'], render: () => Checkbox({ label: 'Don’t skip emailing the PDF' }) };
export const DoSwitchInstant = { ...docOnly, tags: ['!dev'], render: () => Switch({ label: 'Dark mode', checked: true }) };
export const DontCheckboxInstant = { ...docOnly, tags: ['!dev'], render: () => Checkbox({ label: 'Dark mode', checked: true }) };
