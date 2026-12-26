import { Tooltip, addTooltip } from './tooltip.js';
import { Button } from '../button/button.js';
export default {
  title: 'Components/Surfaces/Tooltip', render: (args) => { const w = document.createElement('div'); w.style.padding = '24px'; w.append(Tooltip(args)); return w; },
  argTypes: { side: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] } },
  args: { text: 'Edit voucher', shortcut: '', side: 'top' },
  parameters: { docs: { description: { component: 'A short label that appears on hover or keyboard focus. Use it to name icon buttons. Esc hides it. Never put anything people must click inside a tooltip.' } } },
};
export const Default = {};
export const WithShortcut = { name: 'With shortcut', args: { text: 'Search', shortcut: 'Ctrl K' } };
export const Try = { name: 'Try it', parameters: { controls: { disable: true } }, render: () => {
  const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:8px;padding:48px 24px';
  [['pencil', 'Edit voucher'], ['copy', 'Duplicate'], ['trash', 'Delete']].forEach(([ic, t]) => { const b = Button({ label: '', variant: 'outline', startIcon: ic }); b.classList.add('o-btn--icon'); b.setAttribute('aria-label', t); b.querySelector('span')?.remove(); addTooltip(b, { text: t }); r.append(b); });
  return r; } };
