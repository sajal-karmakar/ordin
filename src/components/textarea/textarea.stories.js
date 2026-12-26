import { Textarea } from './textarea.js';
import { Input } from '../input/input.js';
export default {
  title: 'Components/Inputs/Textarea', render: (args) => Textarea(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text above the field. Always required.', table: { defaultValue: { summary: "'Remarks'" } } },
    value: { description: 'The current text.', table: { defaultValue: { summary: "''" } } },
    placeholder: { description: 'Example text shown when empty.', table: { defaultValue: { summary: "'Write remarks'" } } },
    helper: { description: 'Text under the field: a hint, or the error/warning message.', table: { defaultValue: { summary: "''" } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'warning' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    required: { description: 'Adds * to the label and the native required attribute.', table: { defaultValue: { summary: 'false' } } },
    optional: { description: 'Adds “(optional)” to the label.', table: { defaultValue: { summary: 'false' } } },
    maxLength: { description: 'Character limit. Shows a live counter that turns red past the limit. 0 hides it.', table: { defaultValue: { summary: '0' } } },
    rows: { description: 'Visible height, in lines of text.', table: { defaultValue: { summary: '3' } } },
  },
  args: { label: 'Remarks', value: '', placeholder: 'Write remarks', helper: '', state: 'default', required: false, optional: true, maxLength: 0, rows: 3 },
};
export const Default = {};
export const WithCounter = { name: 'With counter', args: { label: 'Narration', optional: false, placeholder: '', value: 'Payment to Sheikh Brothers for October fabric delivery.', maxLength: 120, helper: 'Shown on the voucher print.' } };
export const Error = { args: { state: 'error', optional: false, required: true, helper: 'Add a reason for the rejection.', label: 'Rejection reason' } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', value: 'Approved by Rahim on 12 Jul.', optional: false } };
export const Disabled = { args: { state: 'disabled' } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const col = (el, w = 420) => { const c = document.createElement('div'); c.style.cssText = `width:100%;max-width:${w}px`; c.append(el); return c; };
export const OverLimit = { ...docOnly, tags: ['!dev'], name: 'Over the limit', render: () => col(Textarea({ label: 'Narration', optional: false, maxLength: 60, state: 'error', helper: 'Keep it to 60 characters. Remove 2.', value: 'Payment to Sheikh Brothers for October fabric delivery, lot 4.' })) };
export const WarningState = { ...docOnly, tags: ['!dev'], name: 'Warning', render: () => col(Textarea({ label: 'Remarks', optional: true, state: 'warning', helper: 'Remarks are visible to the buyer.', value: 'Shade is slightly off from the lab dip.' })) };
export const DoTextarea = { ...docOnly, tags: ['!dev'], render: () => col(Textarea({ label: 'Rejection reason', optional: false, rows: 3, placeholder: 'Explain what needs to change' })) };
export const DontInputLong = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Rejection reason', placeholder: 'Explain what needs to change', value: 'The amount does not match the PO and the bank details are missing for this' })) };
export const DoHelpfulLimit = { ...docOnly, tags: ['!dev'], render: () => col(Textarea({ label: 'Narration', optional: false, maxLength: 120, helper: 'Shown on the voucher print.', value: 'Payment to Sheikh Brothers.', placeholder: '' })) };
export const DontSilentLimit = { ...docOnly, tags: ['!dev'], render: () => { const t = Textarea({ label: 'Narration', optional: false, value: 'Payment to Sheikh Brothers.' }); t.querySelector('textarea').maxLength = 120; return col(t); } };
