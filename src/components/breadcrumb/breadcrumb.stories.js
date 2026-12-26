import { Breadcrumb } from './breadcrumb.js';
export default {
  title: 'Components/Navigation/Breadcrumb', render: (args) => Breadcrumb(args),
  tags: ['!autodocs'],
  argTypes: {
    items: { description: 'The levels, from the top of the app to the current page. The last one is the current page and isn’t a link.', control: 'object', table: { type: { summary: 'Array<string | { label, href }>' } } },
  },
  args: { items: ['Accounts & Finance', 'Vouchers', 'Journal vouchers', 'JV-0142'] },
};
export const Default = {};
export const WithLinks = { name: 'With links', args: { items: [{ label: 'Accounts & Finance', href: '/accounts' }, { label: 'Vouchers', href: '/accounts/vouchers' }, 'JV-0142'] } };
export const TwoLevels = { name: 'Two levels', args: { items: ['Merchandising', 'Fabric bookings'] } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
export const DoNames = { ...docOnly, tags: ['!dev'], render: () => Breadcrumb({ items: ['Merchandising', 'Fabric bookings', 'HMKS1FB1'] }) };
export const DontNames = { ...docOnly, tags: ['!dev'], render: () => Breadcrumb({ items: ['Home', 'Module', 'List page', 'Details'] }) };
