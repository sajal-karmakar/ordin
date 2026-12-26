import { AlertDialog, openAlertDialog } from './alert-dialog.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';
export default {
  title: 'Components/Surfaces/Alert dialog', render: (args) => AlertDialog(args),
  tags: ['!autodocs'],
  argTypes: {
    tone: { description: 'How serious the action is. Sets the icon, and makes the action red for destructive.', control: 'inline-radio', options: ['destructive', 'warning', 'info'], table: { type: { summary: "'destructive' | 'warning' | 'info'" }, defaultValue: { summary: "'destructive'" } } },
    title: { description: 'The question, naming the action and the record.', table: { defaultValue: { summary: "'Delete JV-0142?'" } } },
    description: { description: 'What will happen, and whether it can be undone.', table: { defaultValue: { summary: '…' } } },
    actionLabel: { description: 'The confirm button. Repeat the verb from the title.', table: { defaultValue: { summary: "'Delete'" } } },
    cancelLabel: { description: 'The safe choice. It has focus when the dialog opens.', table: { defaultValue: { summary: "'Cancel'" } } },
  },
  args: { tone: 'destructive', title: 'Delete JV-0142?', description: 'This removes the voucher and its 3 lines. You can\'t undo this.', actionLabel: 'Delete', cancelLabel: 'Cancel' },
  parameters: { docs: { description: { component: 'Asks people to confirm an action that is hard to undo. It has no close button, so people must choose. Focus starts on Cancel, so pressing Enter never deletes by accident.' } } },
};
export const Destructive = {};
export const Warning = { args: { tone: 'warning', title: 'Submit with missing cost centers?', description: '2 lines have no cost center. Accounts may send it back.', actionLabel: 'Submit anyway' } };
export const Info = { args: { tone: 'info', title: 'Close the October period?', description: 'Vouchers dated in October can no longer be edited after this.', actionLabel: 'Close period' } };
export const Try = { name: 'Try it', parameters: { controls: { disable: true } }, render: () => {
  const b = Button({ label: 'Delete voucher', variant: 'destructive-subtle', startIcon: 'trash' });
  b.onclick = async () => { if (await openAlertDialog({ title: 'Delete JV-0142?', description: 'This removes the voucher and its 3 lines. You can\'t undo this.' })) showToast({ type: 'success', title: 'Voucher deleted', description: '' }); };
  return b; } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
export const DoSpecific = { ...docOnly, tags: ['!dev'], render: () => AlertDialog({ title: 'Delete JV-0142?', description: 'This removes the voucher and its 3 lines. You can’t undo this.', actionLabel: 'Delete voucher' }) };
export const DontVague = { ...docOnly, tags: ['!dev'], render: () => AlertDialog({ title: 'Are you sure?', description: 'This action cannot be undone.', actionLabel: 'Yes', cancelLabel: 'No' }) };
