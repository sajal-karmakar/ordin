import { Button } from './button.js';
import { iconNames } from '../icons.js';

export default {
  title: 'Components/Button',
  tags: ['!autodocs'],
  render: (args) => Button(args),
  argTypes: {
    label: { description: 'Text on the button.', table: { defaultValue: { summary: "'Button'" } } },
    variant: { description: 'Visual style and emphasis.', control: 'select', options: ['primary', 'secondary', 'outline', 'ghost', 'destructive', 'destructive-subtle', 'link'], table: { type: { summary: "'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'destructive-subtle' | 'link'" }, defaultValue: { summary: "'primary'" } } },
    startIcon: { description: 'Icon name shown before the label.', control: 'select', options: ['', ...iconNames], table: { defaultValue: { summary: "''" } } },
    endIcon: { description: 'Icon name shown after the label.', control: 'select', options: ['', ...iconNames], table: { defaultValue: { summary: "''" } } },
    disabled: { description: 'Turns the button off.', table: { defaultValue: { summary: 'false' } } },
    loading: { description: 'Shows a spinner and blocks clicks.', table: { defaultValue: { summary: 'false' } } },
  },
  args: { label: 'Approve', variant: 'primary', startIcon: '', endIcon: '', disabled: false, loading: false },
  parameters: { docs: { description: { component: 'Buttons start an action. Use one primary button per area; use secondary or outline for the rest. Destructive is for actions that delete or reject.' } } },
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary', label: 'Save draft' } };
export const Outline = { args: { variant: 'outline', label: 'Export', startIcon: 'download' } };
export const Ghost = { args: { variant: 'ghost', label: 'Cancel' } };
export const Destructive = { args: { variant: 'destructive', label: 'Delete', startIcon: 'trash' } };
export const DestructiveSubtle = { name: 'Destructive subtle', args: { variant: 'destructive-subtle', label: 'Reject' } };
export const Link = { args: { variant: 'link', label: 'Forgot password?' } };
export const Loading = { args: { loading: true, label: 'Posting' } };
export const Disabled = { args: { disabled: true } };

export const AllVariants = {
  name: 'All variants',
  parameters: { controls: { disable: true } },
  render: () => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;align-items:center';
    [['primary', 'Approve', 'check'], ['secondary', 'Save draft'], ['outline', 'Export', 'download'], ['ghost', 'Cancel'], ['destructive', 'Delete', 'trash'], ['destructive-subtle', 'Reject'], ['link', 'View details']]
      .forEach(([variant, label, startIcon]) => row.append(Button({ variant, label, startIcon })));
    return row;
  },
};
