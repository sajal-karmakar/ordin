import { Textarea } from './textarea.js';
export default {
  title: 'Components/Textarea', render: (args) => Textarea(args),
  argTypes: { state: { control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'] } },
  args: { label: 'Remarks', value: '', placeholder: 'Write remarks', helper: '', state: 'default', required: false, optional: true, maxLength: 0, rows: 3 },
  parameters: { docs: { description: { component: 'A text field for several lines, like remarks or a narration. Set maxLength to show a live counter; it turns red past the limit.' } } },
};
export const Default = {};
export const WithCounter = { name: 'With counter', args: { label: 'Narration', optional: false, value: 'Payment to Sheikh Brothers for October fabric delivery.', maxLength: 120, helper: 'Shown on the voucher print.' } };
export const Error = { args: { state: 'error', optional: false, required: true, helper: 'Add a reason for the rejection.', label: 'Rejection reason' } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', value: 'Approved by Rahim on 12 Jul.', optional: false } };
export const Disabled = { args: { state: 'disabled' } };
