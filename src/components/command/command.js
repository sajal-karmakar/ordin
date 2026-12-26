import { icon } from '../icons.js';
import '../menu/menu.css';
import '../kbd/kbd.css';
import './command.css';

let uid = 0;
const DEFAULT = [
  { group: 'Go to', items: [{ label: 'Journal vouchers', icon: 'inbox', description: 'Accounts › Vouchers' }, { label: 'Fabric booking', icon: 'box', description: 'Sample booking' }, { label: 'Parties', icon: 'users', description: 'Masters' }] },
  { group: 'Actions', items: [{ label: 'New journal voucher', icon: 'plus', shortcut: 'N' }, { label: 'Export trial balance', icon: 'download' }] },
];

/**
 * Ordin Command: a search box that finds pages and actions, opened with Ctrl/⌘ K.
 * groups: [{ group, items: [{ label, icon, description, shortcut, onSelect }] }]. Arrow keys move, Enter runs, Esc closes.
 */
export function Command({ groups = DEFAULT, placeholder = 'Search pages and actions…', onSelect, onClose } = {}) {
  const id = `o-cmd-${++uid}`;
  const el = document.createElement('div');
  el.className = 'o-command';
  el.innerHTML = `<div class="o-command__search">${icon('search')}<input id="${id}" role="combobox" aria-expanded="true" aria-controls="${id}-list" aria-autocomplete="list" autocomplete="off" placeholder="${placeholder}" aria-label="Search"><kbd class="o-kbd">Esc</kbd></div>
    <div class="o-menu__divider"></div><div class="o-command__list" id="${id}-list" role="listbox" aria-label="Results"></div>`;
  const input = el.querySelector('input'); const list = el.querySelector('.o-command__list');
  let rows = []; let active = 0;
  const setActive = (i) => { rows.forEach((r) => r.classList.remove('is-active')); if (!rows.length) { input.removeAttribute('aria-activedescendant'); return; } active = (i + rows.length) % rows.length; rows[active].classList.add('is-active'); input.setAttribute('aria-activedescendant', rows[active].id); rows[active].scrollIntoView({ block: 'nearest' }); };
  const render = () => {
    const q = input.value.trim().toLowerCase(); list.innerHTML = ''; rows = []; let n = 0;
    groups.forEach((g, gi) => {
      const hits = g.items.filter((it) => !q || `${it.label} ${it.description || ''}`.toLowerCase().includes(q));
      if (!hits.length) return;
      if (list.children.length) list.insertAdjacentHTML('beforeend', '<div class="o-menu__divider" role="presentation"></div>');
      const grp = document.createElement('div'); grp.setAttribute('role', 'group'); grp.setAttribute('aria-labelledby', `${id}-g${gi}`);
      grp.innerHTML = `<div class="o-menu__group" id="${id}-g${gi}">${g.group}</div>`;
      hits.forEach((it) => {
        const r = document.createElement('div'); r.className = 'o-option o-command__item'; r.id = `${id}-${n++}`; r.setAttribute('role', 'option'); r.setAttribute('aria-selected', 'false');
        r.innerHTML = `${it.icon ? icon(it.icon) : ''}<span class="o-menu__label"><span>${it.label}</span>${it.description ? `<span class="o-menu__desc">${it.description}</span>` : ''}</span>${it.shortcut ? `<kbd class="o-kbd">${it.shortcut}</kbd>` : ''}`;
        r.addEventListener('mousedown', (e) => e.preventDefault());
        r.addEventListener('mousemove', () => setActive(rows.indexOf(r)));
        r.addEventListener('click', () => { it.onSelect?.(); onSelect?.(it); });
        grp.append(r); rows.push(r);
      });
      list.append(grp);
    });
    list.setAttribute('role', rows.length ? 'listbox' : 'status');
    if (!rows.length) list.innerHTML = `<div class="o-command__empty">${icon('search')}<span>No results for “${input.value.trim()}”</span><span class="o-menu__desc">Try a page name, like “vouchers”</span></div>`;
    setActive(0);
  };
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); } else if (e.key === 'Enter' && rows[active]) { e.preventDefault(); rows[active].click(); } else if (e.key === 'Escape') onClose?.();
  });
  el.search = (q) => { input.value = q; render(); };
  render();
  return el;
}

/** Opens Command as a modal. Returns a close function. */
export function openCommand({ onSelect, ...opts } = {}) {
  const opener = document.activeElement;
  const d = document.createElement('dialog'); d.className = 'o-command-dialog'; d.setAttribute('aria-label', 'Command menu');
  const close = () => d.close();
  d.append(Command({ ...opts, onClose: close, onSelect: (it) => { close(); onSelect?.(it); } }));
  d.addEventListener('close', () => { d.remove(); opener?.focus?.(); });
  d.addEventListener('click', (e) => { if (e.target === d) close(); });
  document.body.append(d); d.showModal(); d.querySelector('input').focus();
  return close;
}

/** Opens Command when people press Ctrl K or ⌘ K. Returns a function that removes the shortcut. */
export function bindCommandShortcut(opts = {}) {
  const h = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !document.querySelector('.o-command-dialog')) { e.preventDefault(); openCommand(opts); } };
  document.addEventListener('keydown', h);
  return () => document.removeEventListener('keydown', h);
}
