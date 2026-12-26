import { icon } from '../icons.js';
import '../button/button.css';
import '../menu/menu.css';
import './notification-panel.css';

const DEFAULT = [
  { title: 'Fabric booking PRMK2FB1 is waiting for your approval', description: 'Approval 1 of 3', time: '2 min ago', read: false },
  { title: 'Karim rejected JV-0142', description: 'Reason: quantity mismatch', time: '1 h ago', read: false },
  { title: 'October period was closed', description: 'By Accounts', time: 'Yesterday', read: true },
  { title: 'Trial balance export is ready', description: 'trial-balance-nov.xlsx', time: '2 days ago', read: true },
];

/** Ordin Notification panel / Item. */
export function NotificationItem({ title, description = '', time = '', read = false, onClick } = {}) {
  const el = document.createElement('li');
  el.innerHTML = `<button type="button" class="o-notice${read ? ' is-read' : ''}"><span class="o-notice__dot" aria-hidden="true"></span>
    <span class="o-notice__text"><span class="o-notice__title">${read ? '' : '<span class="o-visually-hidden">Unread: </span>'}${title}</span>${description ? `<span class="o-notice__desc">${description}</span>` : ''}</span>
    <span class="o-notice__time">${time}</span></button>`;
  el.querySelector('button').addEventListener('click', () => { el.querySelector('button').classList.add('is-read'); el.querySelector('.o-visually-hidden')?.remove(); onClick?.(); });
  return el;
}

/** Ordin Notification panel. State comes from items: an empty list shows the empty state. onChange(unreadCount). */
export function NotificationPanel({ items = DEFAULT, onChange } = {}) {
  const el = document.createElement('section');
  el.className = 'o-notifications'; el.setAttribute('aria-label', 'Notifications');
  const unread = () => el.querySelectorAll('.o-notice:not(.is-read)').length;
  el.innerHTML = `<header class="o-notifications__header"><h2 class="o-notifications__title">Notifications</h2><button type="button" class="o-btn o-btn--link">Mark all as read</button></header><div class="o-menu__divider"></div>`;
  const markAll = el.querySelector('header button');
  if (items.length) {
    const ul = document.createElement('ul'); ul.className = 'o-notifications__list';
    items.forEach((it) => ul.append(NotificationItem({ ...it, onClick: () => { it.onClick?.(); sync(); } })));
    el.append(ul);
  } else {
    el.insertAdjacentHTML('beforeend', `<div class="o-notifications__empty">${icon('bell')}<span class="o-notifications__empty-title">You're all caught up</span><span class="o-notice__desc">Approvals and updates will show here.</span></div>`);
  }
  const sync = () => { markAll.disabled = !unread(); onChange?.(unread()); };
  markAll.addEventListener('click', () => { el.querySelectorAll('.o-notice').forEach((b) => b.classList.add('is-read')); el.querySelectorAll('.o-notice .o-visually-hidden').forEach((s) => s.remove()); sync(); });
  sync();
  return el;
}
