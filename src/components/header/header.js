import { icon } from '../icons.js';
import { Button } from '../button/button.js';
import '../avatar/avatar.css';
import '../kbd/kbd.css';
import './header.css';

/**
 * Ordin Header: global search (Ctrl K), theme toggle, notifications and the signed-in user.
 * Theme toggle (Figma "Show theme toggle"): shows a moon in light mode and a sun in dark mode.
 * By default it switches data-theme on <html> and remembers the choice; pass onThemeChange to handle it yourself.
 */
export function Header({ themeToggle = true, theme, onThemeChange, placeholder = 'Search vouchers, ledgers, parties…', notifications = 12, name = 'Sajal Ahmed', role = 'Accountant' } = {}) {
  const el = document.createElement('header');
  el.className = 'o-header';
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  el.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${icon('search')}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${placeholder}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${initials}</span><span class="o-user__text"><span class="o-user__name">${name}</span><span class="o-user__role">${role}</span></span>${icon('chevronDown')}</button></div>`;
  const bell = Button({ label: '', variant: 'ghost', startIcon: 'bell' });
  bell.classList.add('o-btn--icon'); bell.querySelector('span')?.remove();
  bell.setAttribute('aria-label', notifications ? `Notifications, ${notifications} unread` : 'Notifications');
  const n = el.querySelector('.o-notify'); n.append(bell);
  if (notifications) { const b = document.createElement('span'); b.className = 'o-notify__badge'; b.setAttribute('aria-hidden', 'true'); b.textContent = notifications > 99 ? '99+' : notifications; n.append(b); }
  if (themeToggle) {
    const root = document.documentElement;
    let current = theme || root.getAttribute('data-theme') || 'light';
    const t = Button({ label: '', variant: 'ghost', startIcon: 'moon' });
    t.classList.add('o-btn--icon', 'o-header__theme'); t.querySelector('span')?.remove();
    const paint = () => {
      const next = current === 'dark' ? 'light' : 'dark';
      t.querySelector('svg').outerHTML = icon(current === 'dark' ? 'sun' : 'moon');
      t.setAttribute('aria-label', `Switch to ${next} theme`);
    };
    paint();
    t.addEventListener('click', () => {
      current = current === 'dark' ? 'light' : 'dark';
      paint();
      if (onThemeChange) onThemeChange(current);
      else { root.setAttribute('data-theme', current); try { localStorage.setItem('ordin-theme', current); } catch (e) { /* storage off */ } }
    });
    el.setTheme = (v) => { current = v; paint(); };
    n.before(t);
  }
  const input = el.querySelector('input');
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && el.isConnected) { e.preventDefault(); input.focus(); } });
  return el;
}
