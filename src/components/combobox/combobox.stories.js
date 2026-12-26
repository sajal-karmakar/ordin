import { Combobox } from './combobox.js';
import { showToast } from '../toast/toast.js';
const pad = (el) => { const w = document.createElement('div'); w.style.paddingBottom = '200px'; w.append(el); return w; };
export default {
  title: 'Components/Inputs/Combobox', render: (args) => pad(Combobox(args)),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text above the field. Always required.', table: { defaultValue: { summary: "'Party'" } } },
    options: { description: 'The full list of options, as strings.', control: 'object', table: { type: { summary: 'string[]' } } },
    value: { description: 'The selected option.', table: { defaultValue: { summary: "''" } } },
    placeholder: { description: 'Text shown when empty.', table: { defaultValue: { summary: "'Search…'" } } },
    helper: { description: 'Text under the field: a hint, or the error message.', table: { defaultValue: { summary: "''" } } },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'error' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    required: { description: 'Adds * to the label.', table: { defaultValue: { summary: 'false' } } },
    addNewLabel: { description: 'Shows an “Add new” row when the typed text isn’t in the list. {query} is replaced with the text.', table: { defaultValue: { summary: "''" } } },
    onChange: { description: 'Called with the picked option.', control: false, table: { type: { summary: '(value: string) => void' } } },
    onAddNew: { description: 'Called with the typed text when “Add new” is picked.', control: false, table: { type: { summary: '(text: string) => void' } } },
  },
  args: { label: 'Party', value: '', placeholder: 'Search…', helper: '', state: 'default', required: false, addNewLabel: '' },
  parameters: { docs: { description: { component: 'Use instead of Select when the list is long (more than ~10 items). Type to filter, arrow keys to move, Enter to pick, Esc to cancel. If people type something that isn\'t in the list, the field goes back to the last value.' } } },
};
export const Default = {};
export const Filled = { args: { value: 'Iota Textiles' } };
export const WithAddNew = { name: 'With add new', args: { addNewLabel: 'Add “{query}” as a party', helper: 'Type a name that isn\'t listed to add it' }, render: (args) => pad(Combobox({ ...args, onAddNew: (t) => showToast({ type: 'success', title: 'Party added', description: `${t} was added.` }) })) };
export const Error = { args: { state: 'error', required: true, helper: 'Choose a party' } };
export const Disabled = { args: { state: 'disabled', value: 'Zeta Fabrics' }, render: (args) => Combobox(args) };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', value: 'Theta Dye Works' }, render: (args) => Combobox(args) };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const typed = (el, text) => { setTimeout(() => { const i = el.querySelector('input'); i.value = text; i.dispatchEvent(new Event('input')); }, 50); return el; };
const parties = ['Rahim Textiles Ltd. — Dhaka', 'Rahim Textiles Ltd. — Gazipur', 'Karim Dyeing Mills', 'Sonali Accessories', 'Meghna Packaging', 'Padma Trims', 'Jamuna Labels'];
export const NoMatchAddNew = { ...docOnly, tags: ['!dev'], name: 'No match, add new', render: () => pad(typed(Combobox({ label: 'Party', options: parties, placeholder: 'Search parties…', addNewLabel: 'Add “{query}” as a party' }), 'Rupsha')) };
export const Filtering = { ...docOnly, tags: ['!dev'], name: 'Filtering', render: () => pad(typed(Combobox({ label: 'Party', options: parties, placeholder: 'Search parties…' }), 'rahim')) };
export const DoNames = { ...docOnly, tags: ['!dev'], render: () => pad(typed(Combobox({ label: 'Party', options: parties, placeholder: 'Search parties…' }), 'rah')) };
export const DontCodes = { ...docOnly, tags: ['!dev'], render: () => pad(typed(Combobox({ label: 'Party', options: ['PRT-00231', 'PRT-00232', 'PRT-00417', 'PRT-00508', 'PRT-00611'], placeholder: 'Search…' }), 'PRT')) };
