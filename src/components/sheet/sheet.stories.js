import { Sheet, openSheet } from './sheet.js';
import { Input } from '../input/input.js';
import { Select } from '../select/select.js';
import { Checkbox } from '../checkbox/checkbox.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';
import { Timeline } from '../timeline/timeline.js';

const form = () => {
  const f = document.createElement('div');
  f.style.cssText = 'display:grid;gap:16px';
  const fields = [Input({ label: 'Style no.', value: 'HMKS1', required: true }), Select({ label: 'Fabric', options: ['Single jersey 160 GSM', 'Rib 1x1', 'Pique 220 GSM'], value: 'Single jersey 160 GSM' }),
    Input({ label: 'Colour', value: 'Navy' }), Input({ label: 'Finish qty', value: '12.00', suffix: 'kg' }), Input({ label: 'Remarks', placeholder: 'Anything the factory should know', optional: true })];
  fields.forEach((x) => { x.style.width = '100%'; f.append(x); });
  f.append(Checkbox({ label: 'Send for approval after saving' }));
  return f;
};

export default {
  title: 'Components/Surfaces/Sheet',
  render: ({ withForm, ...args }) => Sheet({ ...args, body: withForm ? form() : '' }),
  tags: ['!autodocs'],
  argTypes: {
    size: { description: 'Width: sm 400px, md 560px, lg 800px.', control: 'inline-radio', options: ['sm', 'md', 'lg'], table: { defaultValue: { summary: "'md'" } } },
    title: { description: 'What the sheet is for. Reuse the label of the button that opened it.', table: { defaultValue: { summary: "'Dialog title'" } } },
    description: { description: 'One line under the title with context.', table: { defaultValue: { summary: "''" } } },
    withForm: { description: 'Docs only: show a sample form. In code, pass `body` (a DOM node or HTML).', table: { type: { summary: 'boolean' } } },
    primaryLabel: { description: 'The main button, on the right of the footer.', table: { defaultValue: { summary: "'Save'" } } },
    cancelLabel: { description: 'Closes the sheet without saving. Empty hides it.', table: { defaultValue: { summary: "'Cancel'" } } },
    tertiaryLabel: { description: 'Optional ghost button on the left, like Save as draft.', table: { defaultValue: { summary: "''" } } },
    footer: { description: 'Show the button row.', table: { defaultValue: { summary: 'true' } } },
    closable: { description: 'Show the × button in the header.', table: { defaultValue: { summary: 'true' } } },
  },
  args: { size: 'sm', title: 'New fabric booking', description: 'Fill in the booking details.', withForm: true, primaryLabel: 'Save', cancelLabel: 'Cancel', tertiaryLabel: '', footer: true, closable: true },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'A panel that slides in from the right for longer forms and details, while the list behind stays in view. Same behaviour as Dialog: focus moves inside, Esc closes it, and the page behind is locked.' } } },
};

export const Default = {};
export const Medium = { args: { size: 'md' } };
export const WithBack = { name: 'With back', args: { title: 'Add trims', description: 'Step 2 of 2 · Booking HMKS1FB1', backLabel: 'Back to booking', primaryLabel: 'Add', withForm: false }, render: ({ withForm, ...args }) => Sheet({ ...args, onBack: () => {} }) };

export const Try = {
  name: 'Try it',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => {
    const b = Button({ label: 'New booking', startIcon: 'plus' });
    b.onclick = () => openSheet({ size: 'sm', title: 'New fabric booking', description: 'Fill in the booking details.', body: form(), primaryLabel: 'Save', tertiaryLabel: 'Save as draft',
      onPrimary: () => showToast({ type: 'success', title: 'Booking saved', description: 'HMKS1FB1 was created.' }) });
    return b;
  },
};

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const dl = (rows) => { const d = document.createElement('dl'); d.style.cssText = 'display:grid;grid-template-columns:140px 1fr;gap:10px 16px;margin:0;font:14px/1.5 var(--font-family-sans);color:var(--text-base-primary)'; rows.forEach(([k, v]) => { d.insertAdjacentHTML('beforeend', `<dt style="color:var(--text-base-muted)">${k}</dt><dd style="margin:0">${v}</dd>`); }); return d; };
export const Details = { ...docOnly, tags: ['!dev'], name: 'Details', parameters: { layout: 'fullscreen', controls: { disable: true } }, render: () => Sheet({ size: 'sm', title: 'HMKS1FB1', description: 'Fabric booking · Approved', body: dl([['Buyer', 'H&M'], ['Style no.', 'HMKS1'], ['Fabric', 'Single jersey 160 GSM'], ['Colour', 'Navy'], ['Finish qty', '12.00 kg'], ['Booked by', 'Rahim, 12 Dec 2026']]), primaryLabel: 'Edit', cancelLabel: 'Close' }) };

export const NonModal = {
  name: 'Non-modal', tags: ['!dev'], parameters: { layout: 'padded', controls: { disable: true } },
  render: () => {
    const w = document.createElement('div'); w.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap';
    const open = (booking, items) => openSheet({ modal: false, size: 'sm', title: 'Activity history', description: `${booking} · HKS82`, body: Timeline({ label: `${booking} activity`, items }), footer: false });
    const yarn = Button({ label: 'Yarn booking history', variant: 'outline' });
    yarn.onclick = () => open('Yarn booking', [
      { type: 'approved', title: 'Acknowledged', meta: 'Knitting department · Echotex · 16/07/2026, 10:30 AM' },
      { type: 'updated', title: 'Completed and sent for acknowledgement', meta: 'Sajal Karmakar · Merchandising · 16/07/2026, 10:30 AM' },
      { type: 'created', title: 'Started', meta: 'Sajal Karmakar · Merchandising · 16/07/2026, 10:30 AM' }]);
    const gar = Button({ label: 'Garments booking history', variant: 'outline' });
    gar.onclick = () => open('Garments booking', [
      { type: 'rejected', title: 'Halted', meta: 'Sajal Karmakar · Merchandising · 16/07/2026, 10:30 AM' },
      { type: 'created', title: 'Started', meta: 'Sajal Karmakar · Merchandising · 15/07/2026, 09:10 AM' }]);
    w.append(yarn, gar); return w;
  },
};
