import { RadioGroup } from './radio.js';
import { Select } from '../select/select.js';
import { Checkbox } from '../checkbox/checkbox.js';
export default {
  title: 'Components/Inputs/Radio group', render: (args) => RadioGroup(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Group title, shown as the legend.', table: { defaultValue: { summary: "'Payment method'" } } },
    options: { description: 'Options, as strings or { label, description }.', control: 'object', table: { type: { summary: 'string[] | { label, description }[]' } } },
    value: { description: 'The selected option’s label. Empty selects nothing.', table: { defaultValue: { summary: "'Bank transfer'" } } },
    orientation: { description: 'Stack options or put them in a row.', control: 'inline-radio', options: ['vertical', 'horizontal'], table: { defaultValue: { summary: "'vertical'" } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    helper: { description: 'Text under the group: a hint, or the error message.', table: { defaultValue: { summary: "''" } } },
    required: { description: 'Adds * to the label and aria-required.', table: { defaultValue: { summary: 'false' } } },
    optional: { description: 'Adds “(optional)” to the label.', table: { defaultValue: { summary: 'false' } } },
    onChange: { description: 'Called with the picked option’s label.', control: false, table: { type: { summary: '(value: string) => void' } } },
  },
  args: { label: 'Payment method', options: ['Cash', 'Bank transfer', 'Cheque'], value: 'Bank transfer', orientation: 'vertical', state: 'default', helper: '', required: false, optional: false },
};
export const Vertical = {};
export const Horizontal = { args: { orientation: 'horizontal' } };
export const WithDescriptions = { name: 'With descriptions', args: { label: 'Approval route', value: 'Standard', options: [{ label: 'Standard', description: 'Merchandising, then Accounts, then Management.' }, { label: 'Fast track', description: 'Management only. Use for urgent samples.' }] } };
export const Error = { args: { value: '', required: true, state: 'error', helper: 'Choose a payment method.' } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly' } };
export const Disabled = { args: { state: 'disabled' } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
export const DoRadio = { ...docOnly, tags: ['!dev'], render: () => RadioGroup({ label: 'Delivery', options: ['Air', 'Sea', 'Road'], value: 'Sea' }) };
export const DontSelectShort = { ...docOnly, tags: ['!dev'], render: () => Select({ label: 'Delivery', options: ['Air', 'Sea', 'Road'], value: 'Sea' }) };
export const DoCheckboxYesNo = { ...docOnly, tags: ['!dev'], render: () => Checkbox({ label: 'Include VAT' }) };
export const DontRadioYesNo = { ...docOnly, tags: ['!dev'], render: () => RadioGroup({ label: 'VAT', options: ['Include VAT', 'Don’t include VAT'], value: 'Don’t include VAT', orientation: 'horizontal' }) };
export const DoVerticalLong = { ...docOnly, tags: ['!dev'], render: () => RadioGroup({ label: 'Shipment term', options: ['FOB — buyer pays freight', 'CIF — we pay freight and insurance', 'EXW — buyer collects from factory'], value: 'FOB — buyer pays freight' }) };
export const DontHorizontalLong = { ...docOnly, tags: ['!dev'], render: () => RadioGroup({ label: 'Shipment term', orientation: 'horizontal', options: ['FOB — buyer pays freight', 'CIF — we pay freight and insurance', 'EXW — buyer collects from factory'], value: 'FOB — buyer pays freight' }) };
export const NoDefault = { ...docOnly, tags: ['!dev'], name: 'No default', render: () => RadioGroup({ label: 'Reason for rejection', required: true, value: '', options: ['Wrong amount', 'Missing documents', 'Duplicate voucher', 'Other'] }) };
