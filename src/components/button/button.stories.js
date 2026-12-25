import { Button } from './button.js';
import { iconNames } from '../icons.js';

export default {
  title: 'Components/Button',
  render: (args) => Button(args),
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost', 'destructive', 'destructive-subtle', 'link'] },
    startIcon: { control: 'select', options: ['', ...iconNames] },
    endIcon: { control: 'select', options: ['', ...iconNames] },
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
