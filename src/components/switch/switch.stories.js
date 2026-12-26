import { Switch } from './switch.js';
import { Checkbox } from '../checkbox/checkbox.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';
export default {
  title: 'Components/Inputs/Switch', render: (args) => Switch(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Names the setting. Clicking it flips the switch.', table: { defaultValue: { summary: "'Email on approval'" } } },
    description: { description: 'Smaller text under the label, to explain what the setting does.', table: { defaultValue: { summary: "''" } } },
    checked: { description: 'On or off.', table: { defaultValue: { summary: 'false' } } },
    state: { description: 'Edit state.', control: 'select', options: ['default', 'readonly', 'disabled'], table: { type: { summary: "'default' | 'readonly' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    labelPosition: { description: 'Label after the switch (default) or before it, for settings lists.', control: 'inline-radio', options: ['right', 'left'], table: { defaultValue: { summary: "'right'" } } },
    onChange: { description: 'Called with true or false when flipped.', control: false, table: { type: { summary: '(checked: boolean) => void' } } },
  },
  args: { label: 'Email on approval', description: '', checked: false, state: 'default', labelPosition: 'right' },
};
export const Off = {};
export const On = { args: { checked: true } };
export const WithDescription = { name: 'With description', args: { checked: true, label: 'Auto-post', description: 'Post approved vouchers to the ledger straight away.' } };
export const LabelLeft = { name: 'Label on the left', args: { labelPosition: 'left', checked: true } };
export const ReadOnly = { name: 'Read only', args: { state: 'readonly', checked: true } };
export const Disabled = { args: { state: 'disabled' } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const col = (...kids) => { const c = document.createElement('div'); c.style.cssText = 'display:flex;flex-direction:column;gap:16px;width:100%;max-width:420px'; c.append(...kids); return c; };
const settingsRow = (label, description, checked) => { const s = Switch({ label, description, checked, labelPosition: 'left' }); s.style.cssText = 'display:flex;justify-content:space-between;width:100%'; return s; };
export const SettingsList = { ...docOnly, tags: ['!dev'], name: 'Settings list', render: () => col(
  settingsRow('Email on approval', 'Get an email when a voucher you raised is approved.', true),
  settingsRow('Daily summary', 'One email each morning with pending approvals.', false),
  settingsRow('Auto-post', 'Post approved vouchers to the ledger straight away.', true)) };
export const InstantFeedback = { ...docOnly, tags: ['!dev'], name: 'Instant feedback', render: () => Switch({ label: 'Auto-post', description: 'Post approved vouchers to the ledger straight away.', onChange: (on) => showToast({ type: 'success', title: on ? 'Auto-post is on' : 'Auto-post is off' }) }) };
export const DoSwitchInstant = { ...docOnly, tags: ['!dev'], render: () => col(Switch({ label: 'Daily summary', checked: true })) };
export const DontSwitchInForm = { ...docOnly, tags: ['!dev'], render: () => { const c = col(Switch({ label: 'Include VAT', checked: true }), Button({ label: 'Save booking' })); c.lastChild.style.alignSelf = 'flex-start'; return c; } };
export const DoCheckboxInForm = { ...docOnly, tags: ['!dev'], render: () => { const c = col(Checkbox({ label: 'Include VAT', checked: true }), Button({ label: 'Save booking' })); c.lastChild.style.alignSelf = 'flex-start'; return c; } };
export const DoNounLabel = { ...docOnly, tags: ['!dev'], render: () => Switch({ label: 'Auto-post', checked: true }) };
export const DontActionLabel = { ...docOnly, tags: ['!dev'], render: () => Switch({ label: 'Click to turn auto-post on or off', checked: true }) };
