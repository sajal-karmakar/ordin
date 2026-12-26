import { CheckboxGroup } from './checkbox.js';

export default {
  title: 'Components/Inputs/Checkbox group',  tags: ['!autodocs'],
  render: (args) => CheckboxGroup(args),
  argTypes: {
    label: { description: 'Group title, shown as the legend.' },
    options: { description: 'Options, as strings or { label, description }.', control: 'object' },
    value: { description: 'Labels of the checked options.', control: 'object', table: { type: { summary: 'string[]' } } },
    orientation: { description: 'Stack options or put them in a row.', control: 'inline-radio', options: ['vertical', 'horizontal'] },
    state: { description: 'Validation or edit state.', control: 'select', options: ['default', 'error', 'readonly', 'disabled'] },
    helper: { description: 'Text under the group: a hint, or the error message.' },
    required: { description: 'Adds * to the label.' },
    optional: { description: 'Adds “(optional)” to the label.' },
    onChange: { description: 'Called with the array of checked labels.', control: false },
  },
  args: { label: 'Store category', options: ['Raw material', 'Accessories', 'Packaging'], value: ['Raw material'], orientation: 'vertical', state: 'default', helper: '', required: false, optional: false },
  parameters: { docs: { description: { component: 'A titled set of checkboxes with one helper or error message for the whole group. See the Checkbox docs for usage guidelines.' } } },
};

export const Default = {};
export const Horizontal = { args: { orientation: 'horizontal' } };
export const WithHelper = { name: 'With helper', args: { helper: 'Pick every category this store handles.', required: true } };
export const Error = { args: { value: [], state: 'error', required: true, helper: 'Pick at least one category.' } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', value: ['Raw material', 'Packaging'] } };
export const Disabled = { args: { state: 'disabled' } };
