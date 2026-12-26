import { AlertDialog, openAlertDialog } from './alert-dialog.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';
export default {
  title: 'Components/Surfaces/Alert dialog', render: (args) => AlertDialog(args), argTypes: { tone: { control: 'inline-radio', options: ['destructive', 'warning', 'info'] } },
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
