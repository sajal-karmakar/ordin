import { Toast, showToast } from './toast.js';
import { Button } from '../button/button.js';

export default {
  title: 'Components/Toast',
  render: (args) => Toast(args),
  argTypes: { type: { control: 'select', options: ['default', 'success', 'error', 'warning', 'info', 'loading'] } },
  args: { type: 'success', title: 'Voucher posted', description: 'JV-0142 was posted to the general ledger.', actionLabel: '' },
  parameters: { docs: { description: { component: 'A short message after an action, in the bottom-right corner. It closes by itself after 5 seconds and pauses while the pointer is over it. Use Alert for messages that must stay.' } } },
};

export const Success = {};
export const Error = { args: { type: 'error', title: 'Could not post the voucher', description: 'Check your connection and try again.', actionLabel: 'Retry' } };
export const Warning = { args: { type: 'warning', title: 'Saved as draft', description: 'Two lines are missing a cost center.' } };
export const Info = { args: { type: 'info', title: 'Exporting 248 vouchers', description: 'We\'ll email you when the file is ready.' } };
export const Loading = { args: { type: 'loading', title: 'Posting voucher…', description: '' } };
export const Default = { args: { type: 'default', title: 'Link copied', description: '' } };

export const Try = {
  name: 'Try it',
  parameters: { controls: { disable: true } },
  render: () => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    const a = Button({ label: 'Approve voucher', variant: 'primary', startIcon: 'check' });
    a.onclick = () => showToast({ type: 'success', title: 'Voucher approved', description: 'PV-2026-0142 was sent for payment.', actionLabel: 'Undo' });
    const b = Button({ label: 'Delete voucher', variant: 'destructive', startIcon: 'trash' });
    b.onclick = () => showToast({ type: 'error', title: 'Could not delete', description: 'Approved vouchers can\'t be deleted.' });
    const c = Button({ label: 'Post voucher', variant: 'outline' });
    c.onclick = () => { const close = showToast({ type: 'loading', title: 'Posting voucher…', description: '' }); setTimeout(() => { close(); showToast({ type: 'success', title: 'Voucher posted', description: 'JV-0142 was posted to the general ledger.' }); }, 1500); };
    row.append(a, b, c);
    return row;
  },
};
