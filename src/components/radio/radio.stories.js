import { RadioGroup } from './radio.js';
export default {
  title: 'Components/Radio group', render: (args) => RadioGroup(args),
  argTypes: { orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] }, state: { control: 'select', options: ['default', 'error', 'readonly', 'disabled'] } },
  args: { label: 'Payment method', options: ['Cash', 'Bank transfer', 'Cheque'], value: 'Bank transfer', orientation: 'vertical', state: 'default', helper: '', required: false },
  parameters: { docs: { description: { component: 'Picks exactly one option from a short list that people should see all at once. Arrow keys move between options. For more than 5 options, use Select.' } } },
};
export const Vertical = {};
export const Horizontal = { args: { orientation: 'horizontal' } };
export const WithDescriptions = { name: 'With descriptions', args: { label: 'Approval route', value: 'Standard', options: [{ label: 'Standard', description: 'Merchandising, then Accounts, then Management.' }, { label: 'Fast track', description: 'Management only. Use for urgent samples.' }] } };
export const Error = { args: { value: '', required: true, state: 'error', helper: 'Choose a payment method.' } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly' } };
export const Disabled = { args: { state: 'disabled' } };
