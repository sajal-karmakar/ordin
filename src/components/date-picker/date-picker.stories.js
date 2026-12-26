import { DatePicker, Calendar } from './date-picker.js';
const today = new Date(2026, 11, 26);
const pad = (el) => { const w = document.createElement('div'); w.style.paddingBottom = '360px'; w.append(el); return w; };
export default {
  title: 'Components/Date & time/Date picker', render: (args) => pad(DatePicker({ ...args, today })),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text above the field. Always required.', table: { defaultValue: { summary: "'Date'" } } },
    value: { description: 'The selected date.', control: 'date', table: { type: { summary: 'Date | null' }, defaultValue: { summary: 'null' } } },
    placeholder: { description: 'Shows the format to type.', table: { defaultValue: { summary: "'DD/MM/YYYY'" } } },
    helper: { description: 'Text under the field: a hint, or the error/warning message.', table: { defaultValue: { summary: "''" } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'warning' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    required: { description: 'Adds * to the label.', table: { defaultValue: { summary: 'false' } } },
    min: { description: 'Earliest date that can be picked or typed.', control: 'date', table: { type: { summary: 'Date | null' } } },
    max: { description: 'Latest date that can be picked or typed.', control: 'date', table: { type: { summary: 'Date | null' } } },
    today: { description: 'The date marked as today. Defaults to the real date.', control: false, table: { type: { summary: 'Date' } } },
    onChange: { description: 'Called with the new Date, or null when cleared.', control: false, table: { type: { summary: '(date: Date | null) => void' } } },
  },
  args: { label: 'Voucher date', helper: '', state: 'default', required: false },
};
export const Default = {};
export const Filled = { args: { value: new Date(2026, 10, 5) }, render: (args) => DatePicker({ ...args, today }) };
export const WithLimits = { name: 'With min and max', args: { helper: 'Must be in the open period (1–31 Dec 2026)', min: new Date(2026, 11, 1), max: new Date(2026, 11, 31) } };
export const Error = { args: { state: 'error', required: true, helper: 'Enter a voucher date' }, render: (args) => DatePicker({ ...args, today }) };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', value: new Date(2026, 10, 5) }, render: (args) => DatePicker({ ...args, today }) };
export const Disabled = { args: { state: 'disabled', value: new Date(2026, 10, 5) }, render: (args) => DatePicker({ ...args, today }) };
export const CalendarSingle = { name: 'Calendar / Single', render: () => Calendar({ value: new Date(2026, 11, 18), today }) };
export const CalendarRange = { name: 'Calendar / Range', render: () => Calendar({ type: 'range', value: [new Date(2026, 11, 8), new Date(2026, 11, 17)], today }) };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const typed = (el, text) => { setTimeout(() => { const i = el.querySelector('input'); i.value = text; i.dispatchEvent(new Event('blur')); }, 50); return el; };
export const Open = { ...docOnly, tags: ['!dev'], name: 'Open', render: () => { const d = DatePicker({ label: 'Voucher date', value: new Date(2026, 11, 18), today }); setTimeout(() => { d.querySelector('.o-date-picker__toggle').click(); document.activeElement?.blur(); }, 80); return pad(d); } };
export const WrongFormat = { ...docOnly, tags: ['!dev'], name: 'Wrong format', render: () => typed(DatePicker({ label: 'Voucher date', today }), '5 Nov') };
export const OutOfRange = { ...docOnly, tags: ['!dev'], name: 'Out of range', render: () => typed(DatePicker({ label: 'Voucher date', today, min: new Date(2026, 11, 1), max: new Date(2026, 11, 31), helper: 'Must be in the open period (1–31 Dec 2026)' }), '28/11/2026') };
export const DoPeriodHelper = { ...docOnly, tags: ['!dev'], render: () => DatePicker({ label: 'Voucher date', today, helper: 'Must be in the open period (1–31 Dec 2026)', min: new Date(2026, 11, 1), max: new Date(2026, 11, 31) }) };
export const DontNoHint = { ...docOnly, tags: ['!dev'], render: () => DatePicker({ label: 'Voucher date', today, min: new Date(2026, 11, 1), max: new Date(2026, 11, 31) }) };
