import { OptionList } from './option-list.js';
export default {
  title: 'Components/Pickers/Option list', render: (args) => OptionList(args), argTypes: { selection: { control: 'inline-radio', options: ['single', 'multiple'] } },
  args: { selection: 'single', addNewLabel: '' },
  parameters: { docs: { description: { component: 'The list inside Combobox and similar controls. Single shows a tick on the chosen row; Multiple lets people tick several. "Add new" lets people create a missing item.' } } },
};
export const Single = {};
export const Multiple = { args: { selection: 'multiple', selected: ['Zeta Fabrics', 'Iota Textiles'] } };
export const WithAddNew = { name: 'With add new', args: { addNewLabel: 'Add new party' } };
export const Empty = { args: { options: [], emptyText: 'No parties match “Omega”', addNewLabel: 'Add “Omega” as a party' } };
