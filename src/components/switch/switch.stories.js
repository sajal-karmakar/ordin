import { Switch } from './switch.js';
export default {
  title: 'Components/Switch', render: (args) => Switch(args),
  argTypes: { state: { control: 'select', options: ['default', 'readonly', 'disabled'] }, labelPosition: { control: 'inline-radio', options: ['right', 'left'] } },
  args: { label: 'Email on approval', description: '', checked: false, state: 'default', labelPosition: 'right' },
  parameters: { docs: { description: { component: 'Turns a setting on or off, and it takes effect at once. For a choice that is saved with a form, use Checkbox.' } } },
};
export const Off = {};
export const On = { args: { checked: true } };
export const WithDescription = { name: 'With description', args: { checked: true, label: 'Auto-post', description: 'Post approved vouchers to the ledger straight away.' } };
export const LabelLeft = { name: 'Label on the left', args: { labelPosition: 'left', checked: true } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', checked: true } };
export const Disabled = { args: { state: 'disabled' } };
