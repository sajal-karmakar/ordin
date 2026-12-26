import { DatePicker, Calendar } from './date-picker.js';
const today = new Date(2026, 11, 26);
const pad = (el) => { const w = document.createElement('div'); w.style.paddingBottom = '360px'; w.append(el); return w; };
export default {
  title: 'Components/Date picker', render: (args) => pad(DatePicker({ ...args, today })),
  argTypes: { state: { control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'] } },
  args: { label: 'Voucher date', helper: '', state: 'default', required: false },
  parameters: { docs: { description: { component: 'People can type the date as DD/MM/YYYY or pick it from the calendar. Arrow keys move by day and week, Page Up/Down by month, Esc closes. A wrong date shows a clear message under the field.' } } },
};
export const Default = {};
export const Filled = { args: { value: new Date(2026, 10, 5) } };
export const WithLimits = { name: 'With min and max', args: { helper: 'Must be in the open period (1–31 Dec 2026)', min: new Date(2026, 11, 1), max: new Date(2026, 11, 31) } };
export const Error = { args: { state: 'error', required: true, helper: 'Enter a voucher date' } };
export const Disabled = { args: { state: 'disabled', value: new Date(2026, 10, 5) } };
export const CalendarSingle = { name: 'Calendar / Single', render: () => Calendar({ value: new Date(2026, 11, 18), today }) };
export const CalendarRange = { name: 'Calendar / Range', render: () => Calendar({ type: 'range', value: [new Date(2026, 11, 8), new Date(2026, 11, 17)], today }) };
