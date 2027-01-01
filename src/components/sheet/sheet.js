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

/**
 * openSheet(options): opens a Sheet from the right. Returns a close function.
 * modal (default true): page behind is blocked and dimmed, like openDialog.
 * modal: false — non-modal (NN/g): no scrim, the page stays usable; Esc or × closes it.
 *   Opening another non-modal sheet replaces the one that is open (e.g. another row's history).
 * onBack (and backLabel) adds a back button before the title.
 */
export function openSheet({ size = 'md', modal = true, onPrimary, onClose, onBack, backLabel = '', ...opts } = {}) {
  if (!modal) document.querySelectorAll('dialog.o-sheet--nonmodal').forEach((x) => x.close());
  const opener = document.activeElement;
  const d = document.createElement('dialog');
  d.className = `o-dialog o-sheet o-dialog--${size}${modal ? '' : ' o-sheet--nonmodal'}`;
  if (!modal) d.setAttribute('aria-modal', 'false');
  const close = () => d.close();
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  d.addEventListener('close', () => { document.removeEventListener('keydown', onKey); d.remove(); onClose?.(); if (opener?.isConnected) opener.focus?.(); });
  buildPanel(d, { prefix: 'o-sheet', ...opts, onClose: close, onPrimary: primaryThenClose(d, onPrimary, close) });
  addBack(d, onBack, backLabel);
  document.body.append(d);
  if (modal) d.showModal(); else { d.show(); document.addEventListener('keydown', onKey); }
  focusFirst(d);
  return close;
}
