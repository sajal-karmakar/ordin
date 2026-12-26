import { Fieldset } from '../fieldset/fieldset.js';
import { Switch } from '../switch/switch.js';
import { Checkbox } from './checkbox.js';

export default {
  title: 'Components/Checkbox',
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
const group = (title, items, description = '') => Fieldset({ title, description, fields: [stack('column', ...items)] });
export const Group = { ...docOnly, name: 'Group', render: () => group('Notify me when', [Checkbox({ label: 'A voucher is submitted', checked: true }), Checkbox({ label: 'A voucher is approved', checked: true }), Checkbox({ label: 'A payment fails' })], 'Pick any.') };
export const SelectAll = { ...docOnly, name: 'Select all', render: () => {
  const all = Checkbox({ label: 'All departments', checked: 'indeterminate' });
  const kids = ['Accounts & Finance', 'Merchandising', 'Store'].map((l, i) => Checkbox({ label: l, checked: i < 2 }));
  const inner = stack('column', ...kids); inner.style.paddingLeft = '28px';
  const sync = () => { const b = kids.map((k) => k.querySelector('input').checked); const a = all.querySelector('input'); a.checked = b.every(Boolean); a.indeterminate = b.some(Boolean) && !a.checked; };
  all.querySelector('input').addEventListener('change', (e) => { kids.forEach((k) => { k.querySelector('input').checked = e.target.checked; }); sync(); });
  kids.forEach((k) => k.querySelector('input').addEventListener('change', sync));
  return stack('column', all, inner);
} };
export const DoVertical = { ...docOnly, render: () => stack('column', Checkbox({ label: 'Fabric' }), Checkbox({ label: 'Trims' }), Checkbox({ label: 'Packaging' })) };
export const DontHorizontalLong = { ...docOnly, render: () => stack('row', Checkbox({ label: 'Fabric booking' }), Checkbox({ label: 'Trims and accessories booking' }), Checkbox({ label: 'Packaging booking' })) };
export const DoPositive = { ...docOnly, render: () => Checkbox({ label: 'Email the PDF to the buyer' }) };
export const DontNegative = { ...docOnly, render: () => Checkbox({ label: 'Don’t skip emailing the PDF' }) };
export const DoSwitchInstant = { ...docOnly, render: () => Switch({ label: 'Dark mode', checked: true }) };
export const DontCheckboxInstant = { ...docOnly, render: () => Checkbox({ label: 'Dark mode', checked: true }) };
