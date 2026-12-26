import { Fieldset } from './fieldset.js';
import { Input } from '../input/input.js';
import { Select } from '../select/select.js';
import { NumberInput } from '../number-input/number-input.js';
export default {
  title: 'Components/Inputs/Fieldset',  tags: ['!autodocs'], argTypes: { columns: { control: 'inline-radio', options: [1, 2, 3] } }, args: { title: 'Bank details', description: 'Payments are made from this account.', columns: 2 },
  render: (args) => Fieldset({ ...args, fields: [Select({ label: 'Bank', value: 'City Bank — Current' }), Input({ label: 'Account no.', value: '1102 4455 0091' }), Input({ label: 'Branch', value: 'Gulshan' }), NumberInput({ label: 'Opening balance', currencies: [], prefix: 'BDT', value: '250000' })] }),
  parameters: { docs: { description: { component: 'Groups related fields under one title in long forms, like a booking or a vendor profile.' } } },
};
export const TwoColumns = { name: 'Two columns' };
export const OneColumn = { name: 'One column', args: { columns: 1 } };
