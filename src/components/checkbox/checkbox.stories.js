import { Checkbox } from './checkbox.js';

export default {
  title: 'Components/Checkbox',
  render: (args) => Checkbox(args),
  argTypes: {
    checked: { control: 'inline-radio', options: [false, true, 'indeterminate'] },
    state: { control: 'select', options: ['default', 'error', 'readonly', 'disabled'] },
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
