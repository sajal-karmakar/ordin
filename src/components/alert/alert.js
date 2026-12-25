import { icon } from '../icons.js';
import { Button } from '../button/button.js';
import './alert.css';

export const toneIcon = { neutral: 'info', info: 'info', success: 'checkCircle', warning: 'triangle', error: 'xCircle' };

/** Ordin Alert. Tone: neutral | info | success | warning | error. A message that stays on the page until it is fixed or closed. */
export function Alert({ tone = 'info', title = 'Bank statement imported', description = '42 entries matched, 3 need review.',
  showIcon = true, actionLabel = '', closable = true } = {}) {
  const el = document.createElement('div');
  el.className = `o-alert o-alert--${tone}`;
  el.setAttribute('role', tone === 'error' || tone === 'warning' ? 'alert' : 'status');
  el.innerHTML = `${showIcon ? `<span class="o-alert__icon">${icon(toneIcon[tone])}</span>` : ''}
    <div class="o-alert__content"><p class="o-alert__title">${title}</p>${description ? `<p class="o-alert__desc">${description}</p>` : ''}</div>`;
  if (actionLabel) {
    const a = document.createElement('div');
    a.className = 'o-alert__actions';
    a.append(Button({ label: actionLabel, variant: 'outline' }));
    el.querySelector('.o-alert__content').append(a);
  }
  if (closable) {
    const close = Button({ label: '', variant: 'ghost', startIcon: 'x' });
    close.classList.add('o-btn--icon', 'o-alert__close');
    close.setAttribute('aria-label', 'Close');
    close.querySelector('span:not(.o-spinner)')?.remove();
    close.addEventListener('click', () => el.remove());
    el.append(close);
  }
  return el;
}
