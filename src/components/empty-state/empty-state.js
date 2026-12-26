import { icon } from '../icons.js';
import { Button } from '../button/button.js';
import './empty-state.css';

const icons = { 'no-data': 'inbox', 'no-results': 'searchOff', error: 'alert' };
/** Ordin Empty state. Type: no-data | no-results | error. Size: sm | md | lg. Says what's missing and what to do next. */
export function EmptyState({ type = 'no-data', size = 'sm', title = 'No vouchers yet', description = 'Vouchers you create will appear here.', actionLabel = 'New voucher', actionIcon = 'plus', linkLabel = '' } = {}) {
  const el = document.createElement('div');
  el.className = `o-empty o-empty--${size}${type === 'error' ? ' o-empty--error' : ''}`;
  el.innerHTML = `<span class="o-empty__media" aria-hidden="true">${icon(icons[type])}</span><div><p class="o-empty__title">${title}</p>${description ? `<p class="o-empty__desc">${description}</p>` : ''}</div>`;
  if (actionLabel || linkLabel) {
    const a = document.createElement('div'); a.className = 'o-empty__actions';
    if (actionLabel) a.append(Button({ label: actionLabel, variant: 'outline', startIcon: actionIcon }));
    if (linkLabel) a.append(Button({ label: linkLabel, variant: 'link' }));
    el.append(a);
  }
  return el;
}
