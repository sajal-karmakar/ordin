import { OptionList } from './option-list.js';
export default {
  title: 'Components/Pickers/Option list', render: (args) => OptionList(args),
  tags: ['!autodocs'],
  argTypes: {
    options: { description: 'Strings, or { label, value, disabled }.', control: 'object' },
    selection: { description: 'Pick one (single) or several (multiple).', control: 'inline-radio', options: ['single', 'multiple'], table: { defaultValue: { summary: "'single'" } } },
    selected: { description: 'Values that are picked.', control: 'object', table: { type: { summary: 'string[]' } } },
    addNewLabel: { description: 'Adds an “Add new” row at the end. Empty hides it.', table: { defaultValue: { summary: "''" } } },
    emptyText: { description: 'Shown when there are no options.', table: { defaultValue: { summary: "'No matches'" } } },
    label: { description: 'Name of the list for screen readers.', table: { defaultValue: { summary: "'Options'" } } },
    onChange: { description: 'Called with the picked value (single) or an array of values (multiple).', control: false },
  },
  args: { selection: 'single', addNewLabel: '', label: 'Party', options: ['Zeta Fabrics', 'Theta Dye Works', 'Iota Textiles', 'Kappa Accessories', 'Lambda Packaging'], selected: ['Theta Dye Works'] },
};
export const Single = {};
export const Multiple = { args: { selection: 'multiple', selected: ['Zeta Fabrics', 'Iota Textiles'] } };
export const WithAddNew = { name: 'With add new', args: { addNewLabel: 'Add new party' } };
export const Empty = { args: { options: [], emptyText: 'No parties match “Omega”', addNewLabel: 'Add “Omega” as a party' } };
export const WithDisabled = { name: 'With disabled', args: { options: ['Zeta Fabrics', { label: 'Theta Dye Works (blocked)', disabled: true }, 'Iota Textiles'], selected: ['Zeta Fabrics'] } };
