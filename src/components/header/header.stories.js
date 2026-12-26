import { Header } from './header.js';
export default {
  title: 'Components/Navigation/Header', render: (args) => Header(args),
  args: { placeholder: 'Search vouchers, ledgers, parties…', notifications: 12, name: 'Sajal Ahmed', role: 'Accountant' },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'The bar at the top of every screen: global search (press Ctrl K to jump to it), notifications and the signed-in user.' } } },
};
export const Default = {};
export const NoNotifications = { name: 'No notifications', args: { notifications: 0 } };
