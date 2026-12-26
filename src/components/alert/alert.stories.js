import { Alert } from './alert.js';

export default {
  title: 'Components/Feedback/Alert',
  render: (args) => Alert(args),
  tags: ['!autodocs'],
  argTypes: {
    tone: { description: 'What kind of message it is. Sets the colour and icon.', control: 'select', options: ['neutral', 'info', 'success', 'warning', 'error'], table: { type: { summary: "'neutral' | 'info' | 'success' | 'warning' | 'error'" }, defaultValue: { summary: "'info'" } } },
    title: { description: 'The main message, in one short sentence.', table: { defaultValue: { summary: "'Bank statement imported'" } } },
    description: { description: 'Extra detail or what to do next. Empty hides it.', table: { defaultValue: { summary: "'42 entries matched, 3 need review.'" } } },
    showIcon: { description: 'Show the tone icon.', table: { defaultValue: { summary: 'true' } } },
    actionLabel: { description: 'Adds one outline button under the text. Empty hides it.', table: { defaultValue: { summary: "''" } } },
    closable: { description: 'Shows a close (×) button that removes the alert.', table: { defaultValue: { summary: 'true' } } },
  },
  args: { tone: 'info', title: 'Bank statement imported', description: '42 entries matched, 3 need review.', showIcon: true, actionLabel: '', closable: true },
  parameters: { docs: { description: { component: 'A message on the page that stays until it is fixed or closed. Use it for something people need to know about this screen. For a quick "done" message, use Toast.' } } },
};

export const Info = {};
export const Success = { args: { tone: 'success', title: 'Voucher approved', description: 'PV-2026-0142 was sent to the Finance Manager for payment.' } };
export const Warning = { args: { tone: 'warning', title: '3 vouchers are waiting for your approval', description: 'The oldest was submitted 2 days ago.', actionLabel: 'Review now', closable: false } };
export const Error = { args: { tone: 'error', title: 'Could not post the voucher', description: 'The amount exceeds the PO balance (BDT 3,20,000).', closable: false } };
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

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const stack = (...kids) => { const w = document.createElement('div'); w.style.cssText = 'display:grid;gap:12px;width:100%'; w.append(...kids); return w; };
export const DoSpecific = { ...docOnly, tags: ['!dev'], render: () => Alert({ tone: 'error', title: 'Could not post the voucher', description: 'The amount exceeds the PO balance (BDT 3,20,000). Lower the amount or raise a new PO.', closable: false }) };
export const DontVague = { ...docOnly, tags: ['!dev'], render: () => Alert({ tone: 'error', title: 'An error occurred', description: 'Please try again.', closable: false }) };
export const DoOne = { ...docOnly, tags: ['!dev'], render: () => Alert({ tone: 'warning', title: '3 vouchers need your attention', description: 'Two are waiting for approval and one has a missing bank detail.', actionLabel: 'Review', closable: false }) };
export const DontStacked = { ...docOnly, tags: ['!dev'], render: () => stack(Alert({ tone: 'warning', title: 'PV-0142 is waiting for approval', description: '', closable: false }), Alert({ tone: 'warning', title: 'PV-0143 is waiting for approval', description: '', closable: false }), Alert({ tone: 'error', title: 'PV-0144 has no bank detail', description: '', closable: false })) };
export const DoRightTone = { ...docOnly, tags: ['!dev'], render: () => Alert({ tone: 'info', title: 'Exchange rates update at 10 AM', description: 'Vouchers in USD use the rate at the time of posting.', closable: false }) };
export const DontWrongTone = { ...docOnly, tags: ['!dev'], render: () => Alert({ tone: 'error', title: 'Exchange rates update at 10 AM', description: 'Vouchers in USD use the rate at the time of posting.', closable: false }) };
