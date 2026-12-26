import { ScrollArea } from './scroll-area.js';
const rows = Array.from({ length: 20 }, (_, i) => `<div style="padding:8px 12px;border-bottom:1px solid var(--border-base-default);font:var(--body-sm-size)/1.4 var(--font-family-sans);color:var(--text-base-primary)">JV-${String(230 + i).padStart(4, '0')} · Journal voucher</div>`).join('');
const wide = `<div style="display:flex;gap:8px;width:1200px">${Array.from({ length: 12 }, (_, i) => `<div style="flex:none;width:92px;height:64px;border-radius:8px;background:var(--background-layer-sunken);display:grid;place-items:center;font:var(--body-sm-size) var(--font-family-sans);color:var(--text-base-muted)">Card ${i + 1}</div>`).join('')}</div>`;
const frame = (el) => { el.style.border = '1px solid var(--border-base-default)'; el.style.width = '320px'; return el; };
export default {
  title: 'Components/Utilities/Scroll area',  tags: ['!autodocs'], parameters: { controls: { disable: true }, docs: { description: { component: 'A box that scrolls with Ordin\'s thin scrollbar. It can take keyboard focus, so people can scroll it with arrow keys.' } } },
};
export const Vertical = { render: () => frame(ScrollArea({ content: rows, height: 200, label: 'Vouchers' })) };
export const Horizontal = { render: () => { const el = ScrollArea({ content: wide, height: '', orientation: 'horizontal', label: 'Cards' }); el.style.width = '420px'; el.style.paddingBottom = '8px'; return el; } };
