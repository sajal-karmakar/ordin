import { Tabs } from './tabs.js';
export default {
  title: 'Components/Navigation/Tabs', render: (args) => Tabs(args),
  args: { tabs: [{ label: 'Lines', count: 3 }, { label: 'Attachments', count: 2 }, { label: 'Approval' }, { label: 'History' }, { label: 'Audit log' }], selected: 0 },
  parameters: { docs: { description: { component: 'Switches between sections of one record. Use the arrow keys to move between tabs. A count shows how many items a section has.' } } },
};
export const Default = {};
export const NoCounts = { name: 'Without counts', args: { tabs: [{ label: 'Summary' }, { label: 'Detail' }, { label: 'By ledger' }] } };
