import { Header } from './header.js';
export default {
  title: 'Components/Navigation/Header', render: (args) => Header(args),
  tags: ['!autodocs'],
  argTypes: {
    placeholder: { description: 'Hint in the search field: say what people can find.' },
    notifications: { description: 'Unread count on the bell. 0 hides the badge; over 99 shows 99+.' },
    name: { description: 'Signed-in person. Their initials show in the avatar.' },
    role: { description: 'Their role, under the name.' },
  },
  args: { placeholder: 'Search vouchers, ledgers, parties…', notifications: 12, name: 'Sajal Ahmed', role: 'Accountant' },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'The bar at the top of every screen: global search (press Ctrl K to jump to it), notifications and the signed-in user.' } } },
};
export const Default = {};
export const NoNotifications = { name: 'No notifications', args: { notifications: 0 } };
