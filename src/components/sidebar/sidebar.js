import { icon } from '../icons.js';
import { Badge } from '../badge/badge.js';
import { Button } from '../button/button.js';
import { Input } from '../input/input.js';
import './sidebar.css';

const defaultModules = [['home', 'Home'], ['bank', 'Accounts'], ['box', 'Inventory'], ['cart', 'Purchase'], ['users', 'HR'], ['chart', 'Reports']];
const defaultNav = [
  { label: 'Dashboard' },
  { group: 'Transactions' },
  { label: 'Vouchers', open: true, items: [{ label: 'Journal voucher', count: 12 }, { label: 'Payment voucher', current: true }, { label: 'Receipt voucher' }, { label: 'Contra voucher' }] },
  { label: 'Bank reconciliation' },
  { group: 'Ledger', open: false }, { label: 'General ledger' }, { label: 'Trial balance' },
  { group: 'Reports', open: false }, { label: 'Cash flow' }, { label: 'Profit and loss' },
  { group: 'Setup', open: false }, { label: 'Chart of accounts' }, { label: 'Bank accounts' },
];

/**
 * Ordin Sidebar: a module rail on the left and the module's navigation on the right.
 * nav: [{ label }, { label, items: [{ label, count, current }], open }, { group, open }] — a group owns the items after it.
 * search: shows the "Search menu" field. collapsed / onToggle: rail-only mode.
 */
export function Sidebar({ brand = 'Kestrel', product = 'ERP', modules = defaultModules, activeModule = 1, title = 'Accounts & Finance', nav = defaultNav, collapsed = false, search = true, onToggle } = {}) {
  const el = document.createElement('aside');
  el.className = 'o-sidebar';
  el.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${brand[0]}</span><span class="o-sidebar__name">${brand} <span>${product}</span></span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${modules.map(([ic, l], i) => `<button type="button" class="o-rail-item"${i === activeModule ? ' aria-current="true"' : ''}>${icon(ic)}<span>${l}</span></button>`).join('')}</nav>
    <nav class="o-sidebar__panel" aria-label="${title}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${title}</h2></div><div data-search></div><div data-nav></div></nav></div>`;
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
  // A group label owns the items after it, up to the next group. It opens and closes them (Figma "Sidebar / Group label").
  let target = box;
  const groups = [];
  nav.forEach((n, i) => {
    if (n.group) {
      const open = n.open !== false;
      const g = document.createElement('button');
      g.type = 'button'; g.className = 'o-sidebar__group'; g.setAttribute('aria-expanded', String(open)); g.setAttribute('aria-controls', `o-group-${i}`);
      g.innerHTML = `<span>${n.group}</span>${icon('chevronDown')}`;
      const sec = document.createElement('div'); sec.className = 'o-sidebar__section'; sec.id = `o-group-${i}`; sec.hidden = !open;
      g.addEventListener('click', () => { const o = g.getAttribute('aria-expanded') !== 'true'; g.setAttribute('aria-expanded', String(o)); sec.hidden = !o; });
      box.append(g, sec); target = sec; groups.push([g, sec]); return;
    }
    if (!n.items) { const a = document.createElement('a'); a.href = '#'; a.className = 'o-side-item'; a.innerHTML = `<span>${n.label}</span>`; if (n.current) a.setAttribute('aria-current', 'page'); target.append(a); return; }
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
    target.append(b, ul);
  });
  // "Search menu": filters items and sub-items by name, and opens the groups and trees that hold matches.
  if (search) {
    const field = Input({ label: 'Search menu', placeholder: 'Search menu', leadingIcon: 'search', type: 'search' });
    field.classList.add('o-sidebar__search');
    const lab = field.querySelector('label'); lab.classList.add('o-visually-hidden');
    el.querySelector('[data-search]').replaceWith(field);
    const q = field.querySelector('input');
    const saved = new Map();
    const empty = document.createElement('p'); empty.className = 'o-sidebar__empty'; empty.hidden = true; box.append(empty);
    q.addEventListener('input', () => {
      const t = q.value.trim().toLowerCase();
      const toggles = [...box.querySelectorAll('[aria-expanded]')];
      if (t && !saved.size) toggles.forEach((x) => saved.set(x, x.getAttribute('aria-expanded')));
      const show = (node, on) => { node.style.display = on ? '' : 'none'; };
      let hits = 0;
      box.querySelectorAll('.o-side-item').forEach((it) => {
        const tree = it.tagName === 'BUTTON' ? it.nextElementSibling : null;
        const subs = tree ? [...tree.querySelectorAll('li')] : [];
        const selfHit = !t || it.textContent.toLowerCase().includes(t);
        let subHit = false;
        subs.forEach((li) => { const h = !t || selfHit || li.textContent.toLowerCase().includes(t); show(li, h); if (h && t) subHit = true; });
        const on = selfHit || subHit; show(it, on); if (tree) show(tree, on);
        if (t && on) { hits++; if (tree && subHit) { it.setAttribute('aria-expanded', 'true'); tree.hidden = false; } }
      });
      groups.forEach(([g, sec]) => {
        const any = [...sec.querySelectorAll('.o-side-item')].some((x) => x.style.display !== 'none');
        show(g, !t || any);
        if (t && any) { g.setAttribute('aria-expanded', 'true'); sec.hidden = false; }
      });
      if (!t && saved.size) { saved.forEach((v, x) => { x.setAttribute('aria-expanded', v); const c = document.getElementById(x.getAttribute('aria-controls')); if (c) c.hidden = v !== 'true'; }); saved.clear(); }
      empty.hidden = !t || hits > 0; empty.textContent = `No menu items match “${q.value.trim()}”`;
    });
  }
  el.querySelectorAll('.o-rail-item').forEach((r) => r.addEventListener('click', () => { el.querySelectorAll('.o-rail-item').forEach((x) => x.removeAttribute('aria-current')); r.setAttribute('aria-current', 'true'); }));
  return el;
}
