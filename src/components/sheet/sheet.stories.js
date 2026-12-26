import { Sheet, openSheet } from './sheet.js';
import { Input } from '../input/input.js';
import { Select } from '../select/select.js';
import { Checkbox } from '../checkbox/checkbox.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';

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
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  args: { size: 'sm', title: 'New fabric booking', description: 'Fill in the booking details.', withForm: true, primaryLabel: 'Save', cancelLabel: 'Cancel', tertiaryLabel: '', footer: true, closable: true },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'A panel that slides in from the right for longer forms and details, while the list behind stays in view. Same behaviour as Dialog: focus moves inside, Esc closes it, and the page behind is locked.' } } },
};

export const Default = {};
export const Medium = { args: { size: 'md' } };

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
