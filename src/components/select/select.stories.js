import { RadioGroup } from '../radio/radio.js';
import { OptionList } from '../option-list/option-list.js';
import { Select } from './select.js';

export default {
  title: 'Components/Pickers/Select',
  render: (args) => Select(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text above the field. Always required.', table: { defaultValue: { summary: "'Bank account'" } } },
    options: { description: 'The list of options, as strings.', control: 'object', table: { type: { summary: 'string[]' } } },
    value: { description: 'The selected option. Empty shows the placeholder.', table: { defaultValue: { summary: "''" } } },
    placeholder: { description: 'Text shown before a choice is made.', table: { defaultValue: { summary: "'Select an option'" } } },
    helper: { description: 'Text under the field: a hint, or the error message.', table: { defaultValue: { summary: "''" } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    required: { description: 'Adds * to the label and the native required attribute.', table: { defaultValue: { summary: 'false' } } },
  },
  args: { label: 'Bank account', value: '', placeholder: 'Select an option', helper: '', state: 'default', required: false },
  parameters: { docs: { description: { component: 'Picks one option from a short list. It uses the browser\'s own list, so it works with the keyboard and screen readers. For long lists that need search, use Combobox.' } } },
};

export const Default = {};
export const Filled = { args: { value: 'City Bank — Current' } };
export const Required = { args: { required: true, helper: 'Payments are made from this account.' } };
export const Error = { args: { state: 'error', helper: 'Choose a bank account to continue.', required: true } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', value: 'BRAC Bank — Savings' } };
export const Disabled = { args: { state: 'disabled', value: 'City Bank — Current' } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const col = (...kids) => { const c = document.createElement('div'); c.style.cssText = 'display:grid;gap:16px;width:100%;max-width:320px'; c.append(...kids); return c; };
export const DoSorted = { ...docOnly, tags: ['!dev'], render: () => col(OptionList({ label: 'Currency', options: ['BDT', 'EUR', 'GBP', 'USD'], selected: ['BDT'] })) };
export const DontUnsorted = { ...docOnly, tags: ['!dev'], render: () => col(OptionList({ label: 'Currency', options: ['USD', 'BDT', 'GBP', 'EUR'], selected: ['USD'] })) };
export const DoClearPlaceholder = { ...docOnly, tags: ['!dev'], render: () => col(Select({ label: 'Payment method', options: ['Bank transfer', 'Cheque', 'Cash'], placeholder: 'Select a method' })) };
export const DontInstructionLabel = { ...docOnly, tags: ['!dev'], render: () => col(Select({ label: 'Please select how you would like to pay', options: ['Bank transfer', 'Cheque', 'Cash'], placeholder: '--' })) };
export const DontTwoOptions = { ...docOnly, tags: ['!dev'], render: () => col(Select({ label: 'Booking type', options: ['Bulk', 'Sample'], value: 'Bulk' })) };
export const DoRadioForTwo = { ...docOnly, tags: ['!dev'], render: () => col(RadioGroup({ label: 'Booking type', options: ['Bulk', 'Sample'], value: 'Bulk', orientation: 'horizontal' })) };
