import { buildPanel, focusFirst, primaryThenClose } from '../dialog/dialog.js';
import { Button } from '../button/button.js';
import '../dialog/dialog.css';
import './sheet.css';

/** Adds a back button before the title (Figma "Show back"), for going one step back inside a sheet. */
function addBack(el, onBack, backLabel) {
  if (!onBack && !backLabel) return el;
  const b = Button({ label: '', variant: 'ghost', startIcon: 'chevronLeft' });
  b.classList.add('o-btn--icon', 'o-sheet__back'); b.setAttribute('aria-label', backLabel || 'Back');
  b.querySelector('span:not(.o-icon)')?.remove();
  b.addEventListener('click', () => onBack?.());
  el.querySelector('.o-dialog__header').prepend(b);
  return el;
}

/** A Sheet drawn in place, for documentation and mockups. */
export function Sheet({ size = 'md', onBack, backLabel = '', ...opts } = {}) {
  const el = document.createElement('div');
  el.className = `o-dialog o-sheet o-dialog--${size}`;
  el.setAttribute('role', 'dialog');
  return addBack(buildPanel(el, { prefix: 'o-sheet', ...opts }), onBack, backLabel);
}

/** openSheet(options): opens a modal Sheet from the right. Same behaviour as openDialog. onBack (and backLabel) adds a back button before the title. Returns a close function. */
export function openSheet({ size = 'md', onPrimary, onClose, onBack, backLabel = '', ...opts } = {}) {
  const opener = document.activeElement;
  const d = document.createElement('dialog');
  d.className = `o-dialog o-sheet o-dialog--${size}`;
  const close = () => d.close();
  d.addEventListener('close', () => { d.remove(); onClose?.(); opener?.focus?.(); });
  buildPanel(d, { prefix: 'o-sheet', ...opts, onClose: close, onPrimary: primaryThenClose(d, onPrimary, close) });
  addBack(d, onBack, backLabel);
  document.body.append(d);
  d.showModal();
  focusFirst(d);
  return close;
}
