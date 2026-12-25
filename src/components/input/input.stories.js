import { Input } from './input.js';

export default {
  title: 'Components/Input',
  render: (args) => Input(args),
  argTypes: {
    state: { control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'] },
    leadingIcon: { control: 'select', options: ['', 'search', 'info'] },
  },
  args: { label: 'Amount', value: '', placeholder: 'Enter amount', helper: '', state: 'default', required: false, optional: false, leadingIcon: '', prefix: '', suffix: '' },
  parameters: { docs: { description: { component: 'A single-line text field with a label. Show helper text for rules, and the error message under the field when the value is wrong.' } } },
};

export const Default = {};
export const Filled = { args: { value: '4,50,000.00', prefix: 'BDT' } };
export const WithSearchIcon = { name: 'With search icon', args: { label: 'Search', placeholder: 'Search vouchers…', leadingIcon: 'search' } };
export const Required = { args: { label: 'Payee', required: true, helper: 'The party receiving the payment.' } };
export const Error = { args: { value: '4,50,000.00', state: 'error', helper: 'Amount exceeds PO balance (BDT 3,20,000)', prefix: 'BDT' } };
export const Warning = { args: { value: '1,20,000.00', state: 'warning', helper: 'Higher than usual for this payee', prefix: 'BDT' } };
export const ReadOnly = { name: 'Read only', args: { label: 'Department', value: 'Accounts & Finance', state: 'readonly' } };
export const Disabled = { args: { state: 'disabled', value: 'Locked after approval' } };
