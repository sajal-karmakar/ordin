import { icon } from '../icons.js';
import { Button } from '../button/button.js';
import '../avatar/avatar.css';
import '../kbd/kbd.css';
import './header.css';

/** Ordin Header: global search (Ctrl K), notifications and the signed-in user. */
export function Header({ placeholder = 'Search vouchers, ledgers, parties…', notifications = 12, name = 'Sajal Ahmed', role = 'Accountant' } = {}) {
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
  const input = el.querySelector('input');
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && el.isConnected) { e.preventDefault(); input.focus(); } });
  return el;
}
