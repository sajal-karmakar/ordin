import { NumberInput } from './number-input.js';
export default {
  title: 'Components/Number input', render: (args) => NumberInput(args),
  argTypes: { state: { control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'] } },
  args: { label: 'Amount', value: '', placeholder: '0.00', decimals: 2, currencies: ['BDT', 'USD', 'EUR'], currency: 'BDT', prefix: '', suffix: '', helper: '', state: 'default', required: false },
  parameters: { docs: { description: { component: 'For amounts and quantities. Type plain digits; when you leave the field it groups them the Bangladeshi way (4,50,000.00). Arrow up and down change the value by 1. Use the currency menu for amounts, or a suffix for units.' } } },
};
export const Amount = { args: { value: '450000' } };
export const Quantity = { args: { label: 'Finish qty', currencies: [], suffix: 'kg', value: '12', decimals: 2 } };
export const FixedPrefix = { name: 'Fixed prefix', args: { currencies: [], prefix: 'BDT', value: '320000' } };
export const Error = { args: { value: '450000', state: 'error', helper: 'Amount exceeds PO balance (BDT 3,20,000)' } };
export const ReadOnly = { name: 'Read only', args: { value: '320000', state: 'readonly' } };
