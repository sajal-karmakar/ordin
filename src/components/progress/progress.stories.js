import { ProgressBar } from './progress.js';
export default {
  title: 'Components/Feedback/Progress bar',  tags: ['!autodocs'], render: (args) => ProgressBar(args),
  argTypes: { state: { control: 'select', options: ['active', 'success', 'error', 'indeterminate'] }, size: { control: 'inline-radio', options: ['md', 'sm'] }, value: { control: { type: 'range', min: 0, max: 100, step: 1 } } },
  args: { label: 'Uploading voucher file', value: 50, state: 'active', helper: '84 / 168 rows', size: 'md' },
  parameters: { docs: { description: { component: 'Shows how far a longer task has got, like an Excel import or a bulk posting. Use Indeterminate when the length is unknown.' } } },
};
export const Active = {};
export const Success = { args: { state: 'success', helper: 'Upload complete' } };
export const Error = { args: { state: 'error', value: 62, helper: 'Upload failed. Check the file format and try again.' } };
export const Indeterminate = { args: { state: 'indeterminate', label: 'Fetching data', helper: '' } };
