import { icon } from '../icons.js';
import { buildPanel } from '../dialog/dialog.js';
import '../dialog/dialog.css';
import './alert-dialog.css';

const icons = { destructive: 'trash', warning: 'triangle', info: 'info' };
const decorate = (el, tone) => {
  el.classList.add('o-alert-dialog', `o-alert-dialog--${tone}`);
  el.querySelector('.o-dialog__header').insertAdjacentHTML('afterbegin', `<span class="o-alert-dialog__icon" aria-hidden="true">${icon(icons[tone])}</span>`);
  return el;
};

/** An Alert dialog drawn in place, for documentation. Tone: destructive | warning | info */
export function AlertDialog({ tone = 'destructive', title = 'Delete JV-0142?', description = 'This removes the voucher and its 3 lines. You can\'t undo this.', actionLabel = 'Delete', cancelLabel = 'Cancel' } = {}) {
  const el = document.createElement('div');
  el.className = 'o-dialog';
  el.setAttribute('role', 'alertdialog');
  buildPanel(el, { title, description, primaryLabel: actionLabel, cancelLabel, destructive: tone === 'destructive', closable: false });
  return decorate(el, tone);
}

/**
 * openAlertDialog(options): asks people to confirm an important action. Unlike Dialog, it has no close button:
 * people must choose. Focus starts on Cancel, so Enter never deletes by accident. Returns a Promise that resolves true or false.
 */
export function openAlertDialog({ tone = 'destructive', title, description, actionLabel = 'Delete', cancelLabel = 'Cancel' } = {}) {
  return new Promise((resolve) => {
    const opener = document.activeElement;
    const d = document.createElement('dialog');
    d.className = 'o-dialog';
    d.setAttribute('role', 'alertdialog');
    let result = false;
    buildPanel(d, { title, description, primaryLabel: actionLabel, cancelLabel, destructive: tone === 'destructive', closable: false,
      onClose: () => d.close(), onPrimary: () => { result = true; d.close(); } });
    decorate(d, tone);
    d.addEventListener('close', () => { d.remove(); opener?.focus?.(); resolve(result); });
    document.body.append(d);
    d.showModal();
    d.querySelector('.o-dialog__footer .o-btn--outline')?.focus();
  });
}
