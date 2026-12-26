import { icon } from '../icons.js';
import './breadcrumb.css';

/**
 * Ordin Breadcrumb. items: strings or { label, href }; the last one is the current page.
 * e.g. [{ label: 'Accounts & Finance', href: '/accounts' }, { label: 'Vouchers', href: '/accounts/vouchers' }, 'JV-0142']
 */
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function Breadcrumb({ items = ['Accounts & Finance', 'Vouchers', 'Journal vouchers'] } = {}) {
  const el = document.createElement('nav');
  el.className = 'o-breadcrumb';
  el.setAttribute('aria-label', 'Breadcrumb');
  const list = items.map((it) => (typeof it === 'string' ? { label: it, href: '#' } : { href: '#', ...it }));
  el.innerHTML = `<ol>${list.map((it, i) => i < list.length - 1
    ? `<li><a href="${esc(it.href)}">${esc(it.label)}</a>${icon('chevronRight')}</li>` : `<li><span aria-current="page">${esc(it.label)}</span></li>`).join('')}</ol>`;
  return el;
}
