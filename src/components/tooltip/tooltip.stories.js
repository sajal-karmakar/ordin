import { Tooltip, addTooltip } from './tooltip.js';
import { Button } from '../button/button.js';
export default {
  title: 'Components/Surfaces/Tooltip', render: (args) => { const w = document.createElement('div'); w.style.padding = '24px'; w.append(Tooltip(args)); return w; },
  tags: ['!autodocs'],
  argTypes: {
    text: { description: 'The label: one to a few words.', table: { defaultValue: { summary: "'Edit voucher'" } } },
    shortcut: { description: 'Optional keyboard shortcut shown after the text.', table: { defaultValue: { summary: "''" } } },
    side: { description: 'Where the tooltip appears next to its target.', control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'], table: { defaultValue: { summary: "'top'" } } },
  },
  args: { text: 'Edit voucher', shortcut: '', side: 'top' },
  parameters: { docs: { description: { component: 'A short label that appears on hover or keyboard focus. Use it to name icon buttons. Esc hides it. Never put anything people must click inside a tooltip.' } } },
};
export const Default = {};
export const WithShortcut = { name: 'With shortcut', args: { text: 'Search', shortcut: 'Ctrl K' } };
export const Try = { name: 'Try it', parameters: { controls: { disable: true } }, render: () => {
  const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:8px;padding:48px 24px';
  [['pencil', 'Edit voucher'], ['copy', 'Duplicate'], ['trash', 'Delete']].forEach(([ic, t]) => { const b = Button({ label: '', variant: 'outline', startIcon: ic }); b.classList.add('o-btn--icon'); b.setAttribute('aria-label', t); b.querySelector('span')?.remove(); addTooltip(b, { text: t }); r.append(b); });
  return r; } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const pad = (el) => { const w = document.createElement('div'); w.style.padding = '16px'; w.append(el); return w; };
export const DoShort = { ...docOnly, tags: ['!dev'], render: () => pad(Tooltip({ text: 'Duplicate voucher' })) };
export const DontLong = { ...docOnly, tags: ['!dev'], render: () => pad(Tooltip({ text: 'Click this button to make an exact copy of this voucher, including all of its lines and attachments' })) };
export const Sides = { ...docOnly, tags: ['!dev'], name: 'Sides', render: () => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:24px;flex-wrap:wrap;padding:16px'; ['top', 'bottom', 'left', 'right'].forEach((side) => r.append(Tooltip({ text: side[0].toUpperCase() + side.slice(1), side }))); return r; } };
