import { Button } from '../button/button.js';
import { Badge } from '../badge/badge.js';
import './card.css';

/** Ordin Card. body: a node or HTML string. clickable: the whole card is a link. Size: default | sm */
export function Card({ title = 'Monthly budget', description = 'Accounts & Finance · Nov 2026', body = '', size = 'default', clickable = false, href = '#',
  actionIcon = '', actionLabel = 'More actions', primaryLabel = '', secondaryLabel = '' } = {}) {
  const el = document.createElement(clickable ? 'a' : 'section');
  el.className = `o-card${size === 'sm' ? ' o-card--sm' : ''}${clickable ? ' o-card--clickable' : ''}`;
  if (clickable) el.href = href;
  el.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${title}</h3>${description ? `<p class="o-card__desc">${description}</p>` : ''}</div></div>`;
  if (actionIcon && !clickable) { const b = Button({ label: '', variant: 'ghost', startIcon: actionIcon }); b.classList.add('o-btn--icon'); b.setAttribute('aria-label', actionLabel); b.querySelector('span')?.remove(); el.firstElementChild.append(b); }
  if (body) { const c = document.createElement('div'); c.className = 'o-card__content'; typeof body === 'string' ? (c.innerHTML = body) : c.append(body); el.append(c); }
  if ((primaryLabel || secondaryLabel) && !clickable) {
    const f = document.createElement('div'); f.className = 'o-card__footer';
    if (secondaryLabel) f.append(Button({ label: secondaryLabel, variant: 'outline' }));
    if (primaryLabel) f.append(Button({ label: primaryLabel }));
    el.append(f);
  }
  return el;
}

/** Card / Stat: a number with its trend, for dashboards. trend: 'up' | 'down'. good: whether the change is good news. */
export function Stat({ value = '৳ 12,34,567', delta = '12%', trend = 'up', good = true, compare = 'vs last month' } = {}) {
  const el = document.createElement('div');
  el.className = 'o-stat';
  el.innerHTML = `<span class="o-stat__value">${value}</span><span class="o-stat__trend"></span>`;
  const t = el.querySelector('.o-stat__trend');
  t.append(Badge({ label: `${trend === 'up' ? '▲' : '▼'} ${delta}`, tone: good ? 'success' : 'error' }));
  t.insertAdjacentHTML('beforeend', `<span class="o-stat__compare">${compare}</span>`);
  return el;
}
