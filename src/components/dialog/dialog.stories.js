import { Dialog, openDialog } from './dialog.js';
import { Input } from '../input/input.js';
import { Select } from '../select/select.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';

const form = () => {
  const f = document.createElement('div');
  f.style.cssText = 'display:grid;gap:16px';
  const a = Input({ label: 'Payee', value: 'Sheikh Brothers Ltd' }); a.style.width = '100%';
  const b = Input({ label: 'Amount', prefix: 'BDT', value: '4,50,000.00' }); b.style.width = '100%';
  const c = Select({ label: 'Bank account', value: 'City Bank — Current' }); c.style.width = '100%';
  f.append(a, b, c);
  return f;
};

export default {
  title: 'Components/Surfaces/Dialog',
  render: ({ withForm, ...args }) => Dialog({ ...args, body: withForm ? form() : '' }),
  tags: ['!autodocs'],
  argTypes: {
    size: { description: 'Width: sm 400px, md 560px, lg 800px, xl 1120px.', control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'], table: { defaultValue: { summary: "'md'" } } },
    label: { description: 'Small text above the title, like a step.', table: { defaultValue: { summary: "''" } } },
    title: { description: 'What the dialog is for. Reuse the label of the button that opened it.', table: { defaultValue: { summary: "'Dialog title'" } } },
    description: { description: 'One line under the title with context.', table: { defaultValue: { summary: "''" } } },
    withForm: { description: 'Docs only: show a sample form as the body. In code, pass `body` (a DOM node or HTML).', table: { type: { summary: 'boolean' } } },
    primaryLabel: { description: 'The main button, on the right.', table: { defaultValue: { summary: "'Save'" } } },
    cancelLabel: { description: 'The outline button that closes the dialog. Empty hides it.', table: { defaultValue: { summary: "'Cancel'" } } },
    tertiaryLabel: { description: 'Optional ghost button on the left, like Back.', table: { defaultValue: { summary: "''" } } },
    destructive: { description: 'Makes the primary button red, for deleting.', table: { defaultValue: { summary: 'false' } } },
    footer: { description: 'Show the button row.', table: { defaultValue: { summary: 'true' } } },
    closable: { description: 'Show the × button in the header.', table: { defaultValue: { summary: 'true' } } },
  },
  args: { size: 'md', label: '', title: 'New payment voucher', description: 'The voucher is saved as a draft until you submit it.', withForm: true,
    primaryLabel: 'Save draft', cancelLabel: 'Cancel', tertiaryLabel: '', destructive: false, footer: true, closable: true },
  parameters: { docs: { description: { component: 'A window over the page for one focused task, like a short form or a confirmation. It uses the browser\'s own <dialog>: focus moves inside, Esc closes it, and the page behind is locked. Use Sheet for longer forms.' } } },
};

export const Default = {};
export const Small = { args: { size: 'sm', withForm: false, title: 'Discard changes?', description: 'Your edits to JV-0142 will be lost.', primaryLabel: 'Discard', destructive: true } };
export const WithLabel = { name: 'With label', args: { label: 'Step 1 of 2', tertiaryLabel: 'Back' } };

export const Try = {
  name: 'Try it',
  parameters: { controls: { disable: true } },
  render: () => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px';
    const a = Button({ label: 'New voucher', startIcon: 'plus' });
    a.onclick = () => openDialog({ title: 'New payment voucher', description: 'The voucher is saved as a draft until you submit it.', body: form(), primaryLabel: 'Save draft',
      onPrimary: () => showToast({ type: 'success', title: 'Draft saved', description: 'PV-2026-0143 was saved as a draft.' }) });
    const b = Button({ label: 'Delete voucher', variant: 'destructive-subtle', startIcon: 'trash' });
    b.onclick = () => openDialog({ size: 'sm', title: 'Delete JV-0142?', description: 'This removes the voucher and its 3 lines. You can\'t undo this.', primaryLabel: 'Delete', destructive: true,
      onPrimary: () => showToast({ type: 'success', title: 'Voucher deleted' , description: '' }) });
    row.append(a, b);
    return row;
  },
};

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
export const DoTitle = { ...docOnly, tags: ['!dev'], render: () => Dialog({ size: 'sm', title: 'Approve PV-0142?', description: 'BDT 4,50,000 will be sent to Sheikh Brothers Ltd for payment.', primaryLabel: 'Approve', cancelLabel: 'Cancel' }) };
export const DontTitle = { ...docOnly, tags: ['!dev'], render: () => Dialog({ size: 'sm', title: 'Are you sure?', description: 'Do you want to continue?', primaryLabel: 'OK', cancelLabel: 'Cancel' }) };
export const DoSmallForm = { ...docOnly, tags: ['!dev'], render: () => Dialog({ size: 'sm', title: 'Rename voucher', body: (() => { const i = Input({ label: 'Voucher name', value: 'October fabric payment' }); i.style.width = '100%'; return i; })(), primaryLabel: 'Rename' }) };
export const Destructive = { ...docOnly, tags: ['!dev'], render: () => Dialog({ size: 'sm', title: 'Delete JV-0142?', description: 'This removes the voucher and its 3 lines. You can’t undo this.', primaryLabel: 'Delete voucher', destructive: true }) };
