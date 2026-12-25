import { Select } from './select.js';

export default {
  title: 'Components/Select',
  render: (args) => Select(args),
  argTypes: { state: { control: 'select', options: ['default', 'error', 'readonly', 'disabled'] } },
  args: { label: 'Bank account', value: '', placeholder: 'Select an option', helper: '', state: 'default', required: false },
  parameters: { docs: { description: { component: 'Picks one option from a short list. It uses the browser\'s own list, so it works with the keyboard and screen readers. For long lists that need search, use Combobox.' } } },
};

export const Default = {};
export const Filled = { args: { value: 'City Bank — Current' } };
export const Required = { args: { required: true, helper: 'Payments are made from this account.' } };
export const Error = { args: { state: 'error', helper: 'Choose a bank account to continue.', required: true } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', value: 'BRAC Bank — Savings' } };
export const Disabled = { args: { state: 'disabled', value: 'City Bank — Current' } };
