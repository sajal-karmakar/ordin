import { icon } from '../icons.js';
import './breadcrumb.css';

/** Ordin Breadcrumb. items: ['Accounts & Finance', 'Vouchers', 'Journal vouchers']; the last one is the current page. */
export function Breadcrumb({ items = ['Accounts & Finance', 'Vouchers', 'Journal vouchers'] } = {}) {
  const el = document.createElement('nav');
  el.className = 'o-breadcrumb';
  el.setAttribute('aria-label', 'Breadcrumb');
  el.innerHTML = `<ol>${items.map((t, i) => i < items.length - 1
    ? `<li><a href="#">${t}</a>${icon('chevronRight')}</li>` : `<li><span aria-current="page">${t}</span></li>`).join('')}</ol>`;
  return el;
}
