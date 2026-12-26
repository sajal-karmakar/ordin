import { Badge } from './badge.js';

export default {
  title: 'Components/Content/Badge', tags: ['!autodocs'],
  render: (args) => Badge(args),
  argTypes: {
    variant: { control: 'inline-radio', options: ['solid', 'subtle', 'outline'] },
    tone: { control: 'select', options: ['neutral', 'info', 'success', 'warning', 'error'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    iconName: { control: 'select', options: ['', 'check', 'alert', 'info'] },
  },
  args: { label: 'Approved', variant: 'subtle', tone: 'success', size: 'sm', dot: false, iconName: '' },
  parameters: { docs: { description: { component: 'Badges show a status, like Draft, In review or Approved. Use one tone per meaning.' } } },
};

export const Default = {};
export const WithDot = { name: 'With dot', args: { dot: true, label: 'In review', tone: 'info' } };

export const AllTones = {
  name: 'All tones and variants',
  parameters: { controls: { disable: true } },
  render: () => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:grid;gap:12px';
    const labels = { neutral: 'Draft', info: 'In review', success: 'Approved', warning: 'Pending', error: 'Rejected' };
    for (const variant of ['solid', 'subtle', 'outline']) {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
      for (const [tone, label] of Object.entries(labels)) row.append(Badge({ variant, tone, label }));
      wrap.append(row);
    }
    return wrap;
  },
};
