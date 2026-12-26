import { Card, Stat } from './card.js';
import { ProgressBar } from '../progress/progress.js';
export default {
  title: 'Components/Content/Card', tags: ['!autodocs'], render: (args) => Card({ ...args, body: ProgressBar({ label: 'Spent ৳ 48.0L of ৳ 64.0L', value: 75, helper: '' }) }),
  argTypes: { size: { control: 'inline-radio', options: ['default', 'sm'] } },
  args: { title: 'Monthly budget', description: 'Accounts & Finance · Nov 2026', size: 'default', clickable: false, actionIcon: 'more', primaryLabel: '', secondaryLabel: '' },
  parameters: { docs: { description: { component: 'Groups related content on a surface. A clickable card is one big link; don\'t put other buttons inside it.' } } },
};
export const Default = {};
export const WithFooter = { name: 'With footer', args: { primaryLabel: 'Save', secondaryLabel: 'Cancel', actionIcon: '' } };
export const Clickable = { args: { clickable: true, actionIcon: '' } };
export const StatCards = {
  name: 'Stat cards', parameters: { controls: { disable: true } },
  render: () => {
    const g = document.createElement('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px';
    [['Vouchers posted', '248', '12%', 'up', true], ['Overdue payables', '৳ 6,15,250', '8%', 'up', false], ['Rejected', '9', '3%', 'down', true]]
      .forEach(([t, v, d, tr, good]) => g.append(Card({ title: t, description: '', size: 'sm', body: Stat({ value: v, delta: d, trend: tr, good }) })));
    return g;
  },
};
