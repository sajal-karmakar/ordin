import { NumberInput } from './number-input.js';
import { Input } from '../input/input.js';
export default {
  title: 'Components/Inputs/Number input', render: (args) => NumberInput(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text above the field. Always required.', table: { defaultValue: { summary: "'Amount'" } } },
    value: { description: 'The number, as plain digits (e.g. 450000).', table: { defaultValue: { summary: "''" } } },
    placeholder: { description: 'Shown when empty.', table: { defaultValue: { summary: "'0.00'" } } },
    decimals: { description: 'Decimal places shown after leaving the field.', table: { defaultValue: { summary: '2' } } },
    currencies: { description: 'Currencies for the prefix menu. Empty hides the menu.', control: 'object', table: { type: { summary: 'string[]' }, defaultValue: { summary: '[]' } } },
    currency: { description: 'The selected currency in the menu.', table: { defaultValue: { summary: "'BDT'" } } },
    prefix: { description: 'Fixed text before the number, when there is no menu.', table: { defaultValue: { summary: "''" } } },
    suffix: { description: 'Unit after the number, like kg or %.', table: { defaultValue: { summary: "''" } } },
    helper: { description: 'Text under the field: a hint, or the error/warning message.', table: { defaultValue: { summary: "''" } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'warning', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'warning' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    required: { description: 'Adds * to the label and the native required attribute.', table: { defaultValue: { summary: 'false' } } },
    min: { description: 'Lowest allowed value. Lower values are raised to it when leaving the field.', control: 'number', table: { type: { summary: 'number' } } },
    max: { description: 'Highest allowed value. Higher values are lowered to it when leaving the field.', control: 'number', table: { type: { summary: 'number' } } },
  },
  args: { label: 'Amount', value: '', placeholder: '0.00', decimals: 2, currencies: ['BDT', 'USD', 'EUR'], currency: 'BDT', prefix: '', suffix: '', helper: '', state: 'default', required: false },
};
export const Amount = { args: { value: '450000' } };
export const Quantity = { args: { label: 'Finish qty', currencies: [], suffix: 'kg', value: '12', decimals: 2 } };
export const FixedPrefix = { name: 'Fixed prefix', args: { currencies: [], prefix: 'BDT', value: '320000' } };
export const Error = { args: { value: '450000', state: 'error', helper: 'Must be less than the PO balance of BDT 3,20,000' } };
export const ReadOnly = { name: 'Read only', args: { value: '320000', state: 'readonly' } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const col = (...kids) => { const c = document.createElement('div'); c.style.cssText = 'display:grid;gap:16px;width:100%;max-width:320px'; c.append(...kids); return c; };
export const WithRange = { ...docOnly, tags: ['!dev'], name: 'With range', render: () => col(NumberInput({ label: 'Discount', currencies: [], suffix: '%', decimals: 0, value: '5', min: 0, max: 20, helper: 'Between 0 and 20%.' })) };
export const Warning = { ...docOnly, tags: ['!dev'], render: () => col(NumberInput({ label: 'Amount', currencies: [], prefix: 'BDT', value: '120000', state: 'warning', helper: 'Higher than usual for this payee.' })) };
export const DoGrouped = { ...docOnly, tags: ['!dev'], render: () => col(NumberInput({ label: 'Amount', currencies: [], prefix: 'BDT', value: '450000' })) };
export const DontUngrouped = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Amount', prefix: 'BDT', value: '450000', placeholder: '' })) };
export const DoUnitInSuffix = { ...docOnly, tags: ['!dev'], render: () => col(NumberInput({ label: 'Fabric weight', currencies: [], suffix: 'GSM', decimals: 0, value: '180' })) };
export const DontUnitInLabel = { ...docOnly, tags: ['!dev'], render: () => col(NumberInput({ label: 'Fabric weight (in GSM)', currencies: [], decimals: 0, value: '180' })) };
export const DoTextForIds = { ...docOnly, tags: ['!dev'], render: () => col(Input({ label: 'Phone', type: 'tel', value: '01711 234567', placeholder: '' })) };
export const DontNumberForIds = { ...docOnly, tags: ['!dev'], render: () => col(NumberInput({ label: 'Phone', currencies: [], decimals: 0, value: '01711234567' })) };
