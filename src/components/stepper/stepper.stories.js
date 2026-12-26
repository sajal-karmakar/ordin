import { Stepper } from './stepper.js';
export default {
  title: 'Components/Navigation/Stepper', render: (args) => Stepper(args),
  tags: ['!autodocs'],
  argTypes: {
    steps: { description: 'The steps: { label, helper, state }. state: complete | current | upcoming | error.', control: 'object' },
    orientation: { description: 'Steps in a row, or stacked.', control: 'inline-radio', options: ['horizontal', 'vertical'], table: { defaultValue: { summary: "'horizontal'" } } },
    label: { description: 'Name of the steps for screen readers.', table: { defaultValue: { summary: "'Approval progress'" } } },
  },
  args: { orientation: 'horizontal', label: 'Approval progress' },
  parameters: { docs: { description: { component: 'Shows where a record is in a fixed set of steps, like its approvals. Use Timeline for the history of what happened.' } } },
};
export const Horizontal = {};
export const Vertical = { args: { orientation: 'vertical' } };
export const Rejected = { args: { steps: [{ label: 'Approval 1 · Merchandising', helper: 'Approved by Rahim · 12 Jul', state: 'complete' }, { label: 'Approval 2 · Accounts', helper: 'Rejected by Karim · quantity mismatch', state: 'error' }, { label: 'Approval 3 · Management', helper: 'Not started', state: 'upcoming' }] } };
