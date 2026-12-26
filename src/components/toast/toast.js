import { icon } from '../icons.js';
import { Button } from '../button/button.js';
import '../button/button.css';
import './toast.css';

const typeIcon = { default: '', success: 'checkCircle', error: 'xCircle', warning: 'triangle', info: 'info' };

/** One Ordin Toast. Type: default | success | error | warning | info | loading */
export function Toast({ type = 'success', title = 'Voucher posted', description = 'JV-0142 was posted to the general ledger.', actionLabel = '', onAction, onClose } = {}) {
  const el = document.createElement('div');
  el.className = `o-toast o-toast--${type}`;
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  const ic = type === 'loading' ? '<span class="o-spinner" aria-hidden="true"></span>' : typeIcon[type] ? icon(typeIcon[type]) : '';
  el.innerHTML = `${ic ? `<span class="o-toast__icon">${ic}</span>` : ''}<div class="o-toast__content"><p class="o-toast__title">${title}</p>${description ? `<p class="o-toast__desc">${description}</p>` : ''}</div>`;
  if (actionLabel) {
    const b = Button({ label: actionLabel, variant: 'outline' });
    b.classList.add('o-toast__action');
    b.addEventListener('click', () => { onAction?.(); onClose?.(); });
    el.querySelector('.o-toast__content').append(b);
  }
  const close = Button({ label: '', variant: 'ghost', startIcon: 'x' });
  close.classList.add('o-btn--icon');
  close.setAttribute('aria-label', 'Close');
  close.querySelector('span')?.remove();
  close.addEventListener('click', () => onClose?.());
  el.append(close);
  return el;
}

/**
 * showToast(options): shows a toast in the bottom-right corner. It closes by itself after `duration` ms
 * (default 5000; errors, toasts with an action, and loading toasts stay until closed), pauses while the pointer is over it, and returns a close function.
 */
export function showToast({ duration, ...options } = {}) {
  // Toasts people need to act on (errors, or any with an action) stay until closed; others close after 5 s.
  if (duration === undefined) duration = options.type === 'error' || options.actionLabel ? 0 : 5000;
  let region = document.querySelector('.o-toaster');
  if (!region) {
    region = document.createElement('section');
    region.className = 'o-toaster';
    region.setAttribute('aria-label', 'Notifications');
    document.body.append(region);
  }
  let timer;
  const close = () => {
    clearTimeout(timer);
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 160);
  };
  const el = Toast({ ...options, onClose: close });
  region.append(el);
  const start = () => { if (options.type !== 'loading' && duration) timer = setTimeout(close, duration); };
  el.addEventListener('mouseenter', () => clearTimeout(timer));
  el.addEventListener('mouseleave', start);
  start();
  return close;
}
