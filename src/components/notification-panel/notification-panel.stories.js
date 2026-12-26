import { NotificationPanel } from './notification-panel.js';
export default {
  title: 'Components/Surfaces/Notification panel',  tags: ['!autodocs'], parameters: { controls: { disable: true }, docs: { description: { component: 'Opens from the bell in the Header. Unread items have a dot and bold title; clicking one marks it read. "Mark all as read" turns off when nothing is unread.' } } },
};
export const Default = { render: () => NotificationPanel() };
export const Empty = { render: () => NotificationPanel({ items: [] }) };
