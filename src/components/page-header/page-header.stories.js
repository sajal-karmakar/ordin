import { PageHeader } from './page-header.js';
export default {
  title: 'Components/Layout/Page header',  tags: ['!autodocs'], render: (args) => PageHeader(args),
  argTypes: { statusTone: { control: 'select', options: ['neutral', 'info', 'success', 'warning', 'error'] } },
  args: { title: 'Journal voucher JV-0142', status: 'Draft', statusTone: 'warning', meta: 'Created by Sajal Ahmed · 21 Nov 2026 · Unit 2', secondaryLabel: 'Save draft', primaryLabel: 'Submit for approval', showMore: true, tabs: true },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'The top of a page: where you are, what this record is, its status, the main actions, and its sections.' } } },
};
export const Detail = {};
export const List = { args: { breadcrumb: ['Accounts & Finance', 'Vouchers', 'Journal vouchers'], title: 'Journal vouchers', status: '', meta: '248 vouchers · Unit 2 · Nov 2026', secondaryLabel: '', primaryLabel: 'New voucher', primaryIcon: 'plus', tabs: false } };
