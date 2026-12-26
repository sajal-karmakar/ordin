import { icon } from '../icons.js';
import './timeline.css';

const icons = { created: 'plus', updated: 'pencil', approved: 'check', rejected: 'x' };
/** Ordin Timeline: a record's history, newest first. items: [{ type: created | updated | approved | rejected, title, meta }] */
export function Timeline({ items = [{ type: 'approved', title: 'Rahim approved the booking', meta: 'Approval 1 of 3 · Today, 10:42' }, { type: 'updated', title: 'Sajal updated the booking · Rev. 1', meta: 'Finish qty 10.76 → 12.00 kg · Yesterday, 16:05' }, { type: 'rejected', title: 'Karim rejected the booking', meta: 'Reason: quantity mismatch · Yesterday, 11:20' }, { type: 'created', title: 'Sajal created the booking', meta: '08 Jul 2024, 09:15' }],
  label = 'History' } = {}) {
  const el = document.createElement('ol');
  el.className = 'o-timeline';
  el.setAttribute('aria-label', label);
  el.innerHTML = items.map((it) => `<li class="o-tl-item o-tl-item--${it.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${icon(icons[it.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${it.title}</span>${it.meta ? `<span class="o-tl-item__meta">${it.meta}</span>` : ''}</div></li>`).join('');
  return el;
}
