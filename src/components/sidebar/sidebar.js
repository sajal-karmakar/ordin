import { icon } from '../icons.js';
import { Badge } from '../badge/badge.js';
import { Button } from '../button/button.js';
import './sidebar.css';

const defaultModules = [['home', 'Home'], ['bank', 'Accounts'], ['box', 'Inventory'], ['cart', 'Purchase'], ['users', 'HR'], ['chart', 'Reports']];
const defaultNav = [
  { label: 'Dashboard' },
  { group: 'Transactions' },
  { label: 'Vouchers', open: true, items: [{ label: 'Journal voucher', count: 12 }, { label: 'Payment voucher', current: true }, { label: 'Receipt voucher' }, { label: 'Contra voucher' }] },
  { label: 'Bank reconciliation' },
  { group: 'Ledger' }, { group: 'Reports' },
];

/** Ordin Sidebar: a module rail on the left and the module's navigation on the right. */
export function Sidebar({ brand = 'Kestrel', product = 'ERP', modules = defaultModules, activeModule = 1, title = 'Accounts & Finance', nav = defaultNav, collapsed = false, onToggle } = {}) {
  const el = document.createElement('aside');
  el.className = 'o-sidebar';
  el.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${brand[0]}</span><span class="o-sidebar__name">${brand} <span>${product}</span></span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${modules.map(([ic, l], i) => `<button type="button" class="o-rail-item"${i === activeModule ? ' aria-current="true"' : ''}>${icon(ic)}<span>${l}</span></button>`).join('')}</nav>
    <nav class="o-sidebar__panel" aria-label="${title}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${title}</h2></div><div data-nav></div></nav></div>`;
  const collapse = Button({ label: '', variant: 'ghost', startIcon: 'panel' });
  collapse.classList.add('o-btn--icon'); collapse.setAttribute('aria-label', 'Collapse sidebar'); collapse.querySelector('span')?.remove();
  el.querySelector('.o-sidebar__head').append(collapse);
  // Expand button sits at the bottom of the rail (as in Figma) and only shows while the panel is collapsed.
  const expand = Button({ label: '', variant: 'ghost', startIcon: 'panel' });
  expand.classList.add('o-btn--icon', 'o-sidebar__expand'); expand.setAttribute('aria-label', 'Expand sidebar'); expand.querySelector('span')?.remove();
  el.querySelector('.o-sidebar__rail').append(expand);
  const panel = el.querySelector('.o-sidebar__panel');
  panel.id = panel.id || `o-panel-${Math.random().toString(36).slice(2, 8)}`;
  [collapse, expand].forEach((b) => b.setAttribute('aria-controls', panel.id));
  const setCollapsed = (c, focus) => {
    el.classList.toggle('o-sidebar--collapsed', c);
    panel.hidden = c;
    collapse.setAttribute('aria-expanded', String(!c)); expand.setAttribute('aria-expanded', String(!c));
    if (focus) (c ? expand : collapse).focus();
    onToggle?.(c);
  };
  collapse.addEventListener('click', () => setCollapsed(true, true));
  expand.addEventListener('click', () => setCollapsed(false, true));
  el.setCollapsed = (c) => setCollapsed(c, false);
  setCollapsed(collapsed, false);
  const box = el.querySelector('[data-nav]');
  nav.forEach((n, i) => {
    if (n.group) { const g = document.createElement('p'); g.className = 'o-sidebar__group'; g.textContent = n.group; box.append(g); return; }
    if (!n.items) { const a = document.createElement('a'); a.href = '#'; a.className = 'o-side-item'; a.innerHTML = `<span>${n.label}</span>`; if (n.current) a.setAttribute('aria-current', 'page'); box.append(a); return; }
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'o-side-item'; b.setAttribute('aria-expanded', String(!!n.open)); b.setAttribute('aria-controls', `o-tree-${i}`);
    b.innerHTML = `<span>${n.label}</span>${icon('chevronDown')}`;
    const ul = document.createElement('ul'); ul.className = 'o-side-tree'; ul.id = `o-tree-${i}`; ul.hidden = !n.open;
    n.items.forEach((s) => {
      const li = document.createElement('li');
      li.innerHTML = `<a href="#" class="o-side-sub"${s.current ? ' aria-current="page"' : ''}><span>${s.label}</span></a>`;
      if (s.count) li.querySelector('span').append(Badge({ label: String(s.count), tone: 'neutral' }));
      ul.append(li);
    });
    b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(open)); ul.hidden = !open; });
    box.append(b, ul);
  });
  el.querySelectorAll('.o-rail-item').forEach((r) => r.addEventListener('click', () => { el.querySelectorAll('.o-rail-item').forEach((x) => x.removeAttribute('aria-current')); r.setAttribute('aria-current', 'true'); }));
  return el;
}
