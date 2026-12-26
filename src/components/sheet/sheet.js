import { buildPanel, focusFirst, primaryThenClose } from '../dialog/dialog.js';
import '../dialog/dialog.css';
import './sheet.css';

/** A Sheet drawn in place, for documentation and mockups. */
export function Sheet({ size = 'md', ...opts } = {}) {
  const el = document.createElement('div');
  el.className = `o-dialog o-sheet o-dialog--${size}`;
  el.setAttribute('role', 'dialog');
  return buildPanel(el, { prefix: 'o-sheet', ...opts });
}

/** openSheet(options): opens a modal Sheet from the right. Same behaviour as openDialog. Returns a close function. */
export function openSheet({ size = 'md', onPrimary, onClose, ...opts } = {}) {
  const opener = document.activeElement;
  const d = document.createElement('dialog');
  d.className = `o-dialog o-sheet o-dialog--${size}`;
  const close = () => d.close();
  d.addEventListener('close', () => { d.remove(); onClose?.(); opener?.focus?.(); });
  buildPanel(d, { prefix: 'o-sheet', ...opts, onClose: close, onPrimary: primaryThenClose(d, onPrimary, close) });
  document.body.append(d);
  d.showModal();
  focusFirst(d);
  return close;
}
