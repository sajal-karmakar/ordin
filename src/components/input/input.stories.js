import { Input } from './input.js';

export default {
  title: 'Components/Inputs/Input',
  render: (args) => Input(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text above the field. Always required.', table: { defaultValue: { summary: "'Label'" } } },
    value: { description: 'The current value.', table: { defaultValue: { summary: "''" } } },
    placeholder: { description: 'Example text shown when empty. Not a replacement for the label.', table: { defaultValue: { summary: "'Placeholder'" } } },
    helper: { description: 'Text under the field: a hint, or the error/warning message.', table: { defaultValue: { summary: "''" } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'warning' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    required: { description: 'Adds * to the label and the native required attribute.', table: { defaultValue: { summary: 'false' } } },
    optional: { description: 'Adds “(optional)” to the label.', table: { defaultValue: { summary: 'false' } } },
    info: { description: 'Short hint shown in a tooltip from an info icon after the label (Figma “Show info”).', control: 'text', table: { defaultValue: { summary: '' } } },
    leadingIcon: { description: 'Icon name shown at the start of the field.', control: 'select', options: ['', 'search', 'info', 'calendar', 'user'], table: { defaultValue: { summary: "''" } } },
    prefix: { description: 'Short text before the value, like a currency.', table: { defaultValue: { summary: "''" } } },
    suffix: { description: 'Short text after the value, like a unit.', table: { defaultValue: { summary: "''" } } },
    type: { description: 'Native input type.', control: 'select', options: ['text', 'email', 'tel', 'password', 'number', 'url'], table: { defaultValue: { summary: "'text'" } } },
  },
  args: { label: 'Amount', value: '', placeholder: 'Enter amount', helper: '', state: 'default', required: false, optional: false, leadingIcon: '', prefix: '', suffix: '', type: 'text' },
  parameters: { docs: { description: { component: 'A single-line text field with a label. Show helper text for rules, and the error message under the field when the value is wrong.' } } },
};

export const Default = {};
export const Filled = { args: { value: '4,50,000.00', prefix: 'BDT' } };
export const WithSearchIcon = { name: 'With search icon', args: { label: 'Search', placeholder: 'Search vouchers…', leadingIcon: 'search' } };
export const Required = { args: { label: 'Payee', placeholder: 'e.g. Rahim Textiles Ltd.', required: true, helper: 'The party receiving the payment.' } };
export const Error = { args: { value: '4,50,000.00', state: 'error', helper: 'Amount exceeds PO balance (BDT 3,20,000)', prefix: 'BDT' } };
export const Warning = { args: { value: '1,20,000.00', state: 'warning', helper: 'Higher than usual for this payee', prefix: 'BDT' } };
export const ReadOnly = { name: 'Read only', args: { label: 'Department', value: 'Accounts & Finance', state: 'readonly' } };
export const WithInfo = { name: 'With info', args: { label: 'Exchange rate', value: '121.50', info: 'Rate from the bank on the voucher date. Change it only if the bank used another rate.' } };
export const Disabled = { args: { state: 'disabled', value: 'Locked after approval' } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const col = (...kids) => { const c = document.createElement('div'); c.style.cssText = 'display:grid;gap:16px;width:100%;max-width:360px'; c.append(...kids); return c; };
export const WithSuffix = { ...docOnly, tags: ['!dev'], name: 'With suffix', render: () => col(Input({ label: 'Fabric weight', value: '180', suffix: 'GSM', placeholder: '' }), Input({ label: 'Discount', value: '5', suffix: '%', placeholder: '' })) };
export const OptionalField = { ...docOnly, tags: ['!dev'], name: 'Optional field', render: () => col(Input({ label: 'Buyer reference', optional: true, placeholder: 'e.g. PO-2291', helper: 'Shown on the booking PDF.' })) };
export const DoLabel = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Payee', placeholder: 'e.g. Rahim Textiles Ltd.' })) };
export const DontPlaceholderLabel = { ...docOnly, tags: ['!dev'], render: () => { const f = Input({ label: '', placeholder: 'Payee' }); f.querySelector('label').remove(); return col(f); } };
export const DoHelpfulError = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Amount', prefix: 'BDT', value: '4,50,000.00', state: 'error', helper: 'Must be less than the PO balance of BDT 3,20,000' })) };
export const DontVagueError = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Amount', prefix: 'BDT', value: '4,50,000.00', state: 'error', helper: 'Invalid input' })) };
export const DoWidth = { ...docOnly, tags: ['!dev'], render: () => { const c = col(Input({ label: 'Postcode', value: '1205', placeholder: '' })); c.firstChild.style.maxWidth = '140px'; return c; } };
export const DontWidth = { ...docOnly, tags: ['!dev'], render: () => { const c = col(Input({ label: 'Postcode', value: '1205', placeholder: '' })); c.style.maxWidth = 'none'; return c; } };
export const DoReadOnly = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Voucher no.', value: 'JV-2026-0142', state: 'readonly', placeholder: '' })) };
export const DontDisabled = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Voucher no.', value: 'JV-2026-0142', state: 'disabled', placeholder: '' })) };
