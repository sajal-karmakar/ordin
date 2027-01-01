import { Header } from './header.js';
export default {
  title: 'Components/Navigation/Header', render: (args) => Header(args),
  tags: ['!autodocs'],
  argTypes: {
    placeholder: { description: 'Hint in the search field: say what people can find.' },
    notifications: { description: 'Unread count on the bell. 0 hides the badge; over 99 shows 99+.' },
    name: { description: 'Signed-in person. Their initials show in the avatar.' },
    role: { description: 'Their role, under the name.' },
    themeToggle: { description: 'Shows the light / dark theme toggle (Figma “Show theme toggle”).', table: { defaultValue: { summary: 'true' } } },
    theme: { control: 'inline-radio', options: ['light', 'dark'], description: 'Theme the toggle starts in. Leave empty to read data-theme on the page.' },
    onThemeChange: { control: false, description: 'Called with the new theme. If set, your app switches the theme; if not, the toggle sets data-theme on the page and remembers it.' },
  },
  args: { placeholder: 'Search vouchers, ledgers, parties…', notifications: 12, name: 'Sajal Ahmed', role: 'Accountant' },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'The bar at the top of every screen: global search (press Ctrl K to jump to it), theme toggle, notifications and the signed-in user.' } } },
};
export const Default = {};
export const DarkTheme = { name: 'Dark theme', args: { theme: 'dark' } };
export const NoThemeToggle = { name: 'No theme toggle', args: { themeToggle: false } };
export const NoNotifications = { name: 'No notifications', args: { notifications: 0 } };
