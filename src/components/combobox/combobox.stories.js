import { Combobox } from './combobox.js';
import { showToast } from '../toast/toast.js';
const pad = (el) => { const w = document.createElement('div'); w.style.paddingBottom = '260px'; w.append(el); return w; };
export default {
  title: 'Components/Combobox', render: (args) => pad(Combobox(args)),
  argTypes: { state: { control: 'select', options: ['default', 'error', 'readonly', 'disabled'] } },
  args: { label: 'Party', value: '', placeholder: 'Search…', helper: '', state: 'default', required: false, addNewLabel: '' },
  parameters: { docs: { description: { component: 'Use instead of Select when the list is long (more than ~10 items). Type to filter, arrow keys to move, Enter to pick, Esc to cancel. If people type something that isn\'t in the list, the field goes back to the last value.' } } },
};
export const Default = {};
export const Filled = { args: { value: 'Iota Textiles' } };
export const WithAddNew = { name: 'With add new', args: { addNewLabel: 'Add “{query}” as a party', helper: 'Type a name that isn\'t listed to add it' }, render: (args) => pad(Combobox({ ...args, onAddNew: (t) => showToast({ type: 'success', title: 'Party added', description: `${t} was added.` }) })) };
export const Error = { args: { state: 'error', required: true, helper: 'Choose a party' } };
export const Disabled = { args: { state: 'disabled', value: 'Zeta Fabrics' } };
