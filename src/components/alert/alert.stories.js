import { Alert } from './alert.js';

export default {
  title: 'Components/Alert',
  render: (args) => Alert(args),
  argTypes: { tone: { control: 'select', options: ['neutral', 'info', 'success', 'warning', 'error'] } },
  args: { tone: 'info', title: 'Bank statement imported', description: '42 entries matched, 3 need review.', showIcon: true, actionLabel: '', closable: true },
  parameters: { docs: { description: { component: 'A message on the page that stays until it is fixed or closed. Use it for something people need to know about this screen. For a quick "done" message, use Toast.' } } },
};

export const Info = {};
export const Success = { args: { tone: 'success', title: 'Voucher approved', description: 'PV-2026-0142 was sent to the Finance Manager for payment.' } };
export const Warning = { args: { tone: 'warning', title: '3 vouchers are waiting for your approval', description: 'The oldest was submitted 2 days ago.', actionLabel: 'Review now' } };
export const Error = { args: { tone: 'error', title: 'Could not post the voucher', description: 'The amount exceeds the PO balance (BDT 3,20,000).' } };
export const Neutral = { args: { tone: 'neutral', title: 'Accounting period is closed', description: 'Vouchers dated in October 2026 can no longer be edited.' } };

export const AllTones = {
  name: 'All tones',
  parameters: { controls: { disable: true } },
  render: () => {
    const w = document.createElement('div');
    w.style.cssText = 'display:grid;gap:12px';
    [['neutral', 'Accounting period is closed'], ['info', 'Bank statement imported'], ['success', 'Voucher approved'], ['warning', '3 vouchers waiting for approval'], ['error', 'Could not post the voucher']]
      .forEach(([tone, title]) => w.append(Alert({ tone, title, description: '' })));
    return w;
  },
};
