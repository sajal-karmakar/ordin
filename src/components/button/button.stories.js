import { Button } from './button.js';
import { iconNames } from '../icons.js';

export default {
  title: 'Components/Inputs/Button',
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

/* ---------- Examples used on the docs page (hidden from the sidebar) ---------- */
const row = (...kids) => { const r = document.createElement('div'); r.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center'; r.append(...kids); return r; };
const iconButton = (name, label, variant = 'ghost') => {
  const b = Button({ label: '', variant, startIcon: name });
  b.classList.add('o-btn--icon'); b.setAttribute('aria-label', label); b.title = label; b.querySelector('span:not(.o-icon)')?.remove();
  return b;
};
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };

export const IconOnly = { ...docOnly, tags: ['!dev'], name: 'Icon only', render: () => row(iconButton('pencil', 'Edit voucher'), iconButton('download', 'Download PDF', 'outline'), iconButton('trash', 'Delete voucher')) };
export const WithEndIcon = { ...docOnly, tags: ['!dev'], name: 'With end icon', render: () => row(Button({ label: 'Next step', endIcon: 'chevronRight' }), Button({ label: 'More actions', variant: 'outline', endIcon: 'chevronDown' })) };
export const DialogActions = { ...docOnly, tags: ['!dev'], name: 'Dialog actions', render: () => { const r = row(Button({ label: 'Save as draft', variant: 'ghost' }), Button({ label: 'Cancel', variant: 'outline' }), Button({ label: 'Submit booking' })); r.style.justifyContent = 'flex-end'; r.style.width = '100%'; r.children[0].style.marginRight = 'auto'; return r; } };
export const PageHeaderActions = { ...docOnly, tags: ['!dev'], name: 'Page header actions', render: () => { const r = row(Button({ label: 'Export', variant: 'outline', startIcon: 'download' }), Button({ label: 'New booking', startIcon: 'plus' })); r.style.justifyContent = 'flex-end'; r.style.width = '100%'; return r; } };
export const TableRowActions = { ...docOnly, tags: ['!dev'], name: 'Table row actions', render: () => row(Button({ label: 'View', variant: 'link' }), iconButton('pencil', 'Edit booking'), iconButton('trash', 'Delete booking')) };
export const DestructivePair = { ...docOnly, tags: ['!dev'], name: 'Destructive pair', render: () => row(Button({ label: 'Cancel', variant: 'outline' }), Button({ label: 'Delete voucher', variant: 'destructive', startIcon: 'trash' })) };

export const DoOnePrimary = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'Cancel', variant: 'outline' }), Button({ label: 'Save changes' })) };
export const DontTwoPrimary = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'Save changes' }), Button({ label: 'Submit' })) };
export const DoClearLabel = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'Approve voucher', startIcon: 'check' })) };
export const DontVagueLabel = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'OK' }), Button({ label: 'Click here', variant: 'outline' })) };
export const DoLowEmphasisDelete = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'Edit', variant: 'outline', startIcon: 'pencil' }), Button({ label: 'Delete', variant: 'destructive-subtle', startIcon: 'trash' })) };
export const DontLoudDelete = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'Edit', variant: 'outline', startIcon: 'pencil' }), Button({ label: 'Delete', variant: 'destructive', startIcon: 'trash' })) };
export const DoSameIcons = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'Cancel', variant: 'outline' }), Button({ label: 'Approve' })) };
export const DontMixedIcons = { ...docOnly, tags: ['!dev'], render: () => row(Button({ label: 'Cancel', variant: 'outline', startIcon: 'x' }), Button({ label: 'Approve' })) };
