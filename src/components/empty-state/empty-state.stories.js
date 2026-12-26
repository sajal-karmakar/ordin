import { EmptyState } from './empty-state.js';
export default {
  title: 'Components/Content/Empty state', tags: ['!autodocs'], render: (args) => EmptyState(args),
  argTypes: { type: { control: 'inline-radio', options: ['no-data', 'no-results', 'error'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  args: { type: 'no-data', size: 'md', title: 'No vouchers yet', description: 'Vouchers you create will appear here.', actionLabel: 'New voucher', actionIcon: 'plus', linkLabel: '' },
  parameters: { docs: { description: { component: 'Shown when a list or table has nothing in it. Say what is missing and give the next step.' } } },
};
export const NoData = { name: 'No data' };
export const NoResults = { name: 'No results', args: { type: 'no-results', title: 'No vouchers match “Zeta”', description: 'Try another name or clear the filters.', actionLabel: 'Clear filters', actionIcon: 'x' } };
export const Error = { args: { type: 'error', title: 'Couldn\'t load vouchers', description: 'Check your connection and try again.', actionLabel: 'Try again', actionIcon: '', linkLabel: 'Contact support' } };
