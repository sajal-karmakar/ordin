import { icon } from '../icons.js';
import { Kbd } from '../kbd/kbd.js';
import './menu.css';

/**
 * Ordin Menu: a list of actions. items: [{ label, icon, shortcut, description, destructive, disabled, onSelect }] plus { divider: true } and { group: 'Label' }.
 */
export function Menu({ items = [{ label: 'Edit', icon: 'pencil' }, { label: 'Duplicate', icon: 'copy', shortcut: 'Ctrl D' }, { label: 'Export PDF', icon: 'download' }, { divider: true }, { label: 'Delete', icon: 'trash', destructive: true }], label = 'Actions' } = {}) {
  const el = document.createElement('div');
  el.className = 'o-menu';
  el.setAttribute('role', 'menu');
  el.setAttribute('aria-label', label);
  items.forEach((it) => {
    if (it.divider) { const d = document.createElement('div'); d.className = 'o-menu__divider'; d.setAttribute('role', 'separator'); el.append(d); return; }
    if (it.group) { const g = document.createElement('div'); g.className = 'o-menu__group'; g.textContent = it.group; g.setAttribute('role', 'presentation'); el.append(g); return; }
    const m = document.createElement('div');
    m.className = `o-menu__item${it.destructive ? ' o-menu__item--destructive' : ''}`;
    m.setAttribute('role', 'menuitem'); m.tabIndex = -1;
    if (it.disabled) m.setAttribute('aria-disabled', 'true');
    m.innerHTML = `${it.icon ? icon(it.icon) : ''}<span class="o-menu__label"><span>${it.label}</span>${it.description ? `<span class="o-menu__desc">${it.description}</span>` : ''}</span>`;
    if (it.shortcut) { const k = Kbd({ keys: it.shortcut, size: 'sm' }); m.append(k); }
    m._onSelect = it.onSelect;
    el.append(m);
  });
  return el;
}

/**
 * attachMenu(button, options): opens a Menu under the button. Arrow keys move, Enter picks, Esc closes and returns focus.
 * Same options as Menu. Each item's onSelect runs when it is picked.
 */
export function attachMenu(button, options = {}) {
  button.setAttribute('aria-haspopup', 'menu');
  button.setAttribute('aria-expanded', 'false');
  let menu = null;
  const items = () => [...menu.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')];
  const close = (focus = true) => {
    if (!menu) return; menu.remove(); menu = null; button.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', outside, true); if (focus) button.focus();
  };
  const outside = (e) => { if (menu && !menu.contains(e.target) && !button.contains(e.target)) close(false); };
  const open = (first = true) => {
    menu = Menu(options); menu.classList.add('o-menu--floating');
    document.body.append(menu);
    const r = button.getBoundingClientRect();
    menu.style.top = `${r.bottom + window.scrollY + 4}px`;
    menu.style.left = `${Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - menu.offsetWidth - 8)}px`;
    button.setAttribute('aria-expanded', 'true');
    const list = items(); (first ? list[0] : list.at(-1))?.focus();
    menu.addEventListener('keydown', (e) => {
      const l = items(), i = l.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); l[(i + 1) % l.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); l[(i - 1 + l.length) % l.length].focus(); }
      if (e.key === 'Home') { e.preventDefault(); l[0].focus(); }
      if (e.key === 'End') { e.preventDefault(); l.at(-1).focus(); }
      if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); close(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.activeElement.click(); }
    });
    menu.addEventListener('click', (e) => {
      const it = e.target.closest('.o-menu__item');
      if (!it || it.getAttribute('aria-disabled') === 'true') return;
      const fn = it._onSelect; close(); fn?.();
    });
    setTimeout(() => document.addEventListener('pointerdown', outside, true));
  };
  button.addEventListener('click', () => (menu ? close() : open()));
  button.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); if (!menu) open(true); } if (e.key === 'ArrowUp') { e.preventDefault(); if (!menu) open(false); } });
  return { close };
}
