import { Breadcrumb } from './breadcrumb.js';
export default {
  title: 'Components/Navigation/Breadcrumb', render: (args) => Breadcrumb(args),
  args: { items: ['Accounts & Finance', 'Vouchers', 'Journal vouchers', 'JV-0142'] },
  parameters: { docs: { description: { component: 'Shows where the page sits and links back to the levels above. The last item is the current page and is not a link.' } } },
};
export const Default = {};
export const TwoLevels = { name: 'Two levels', args: { items: ['Merchandising', 'Fabric bookings'] } };
