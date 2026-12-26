import { Button } from '../button/button.js';
import '../button/button.css';
import './dialog.css';

let uid = 0;
const closeButton = () => {
  const b = Button({ label: '', variant: 'ghost', startIcon: 'x' });
  b.classList.add('o-btn--icon');
  b.setAttribute('aria-label', 'Close');
  b.querySelector('span')?.remove();
  return b;
};

/**
 * Build the parts of a Dialog or Sheet. `body` is a DOM node or an HTML string.
 * Footer: tertiary (left, ghost), cancel (outline) and primary (right). `destructive` makes the primary red.
 */
export function buildPanel(el, { label = '', title = 'Dialog title', description = '', body = '', primaryLabel = 'Save', cancelLabel = 'Cancel',
  tertiaryLabel = '', destructive = false, footer = true, closable = true, onPrimary, onClose, prefix = 'o-dialog' } = {}) {
  const id = `${prefix}-${++uid}`;
  el.setAttribute('aria-labelledby', `${id}-title`);
  if (description) el.setAttribute('aria-describedby', `${id}-desc`);
  el.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${label ? `<p class="o-dialog__label">${label}</p>` : ''}<h2 class="o-dialog__title" id="${id}-title">${title}</h2>${description ? `<p class="o-dialog__desc" id="${id}-desc">${description}</p>` : ''}</div></header><div class="o-dialog__body"></div>`;
  const bodyEl = el.querySelector('.o-dialog__body');
  if (typeof body === 'string') bodyEl.innerHTML = body; else if (body) bodyEl.append(body);
  if (!body) bodyEl.remove();
  if (closable) { const c = closeButton(); c.addEventListener('click', () => onClose?.()); el.querySelector('header').append(c); }
  if (footer) {
    const f = document.createElement('footer');
    f.className = 'o-dialog__footer';
    if (tertiaryLabel) f.append(Button({ label: tertiaryLabel, variant: 'ghost' }));
    const sp = document.createElement('span'); sp.className = 'o-dialog__spacer'; f.append(sp);
    if (cancelLabel) { const c = Button({ label: cancelLabel, variant: 'outline' }); c.addEventListener('click', () => onClose?.()); f.append(c); }
    const p = Button({ label: primaryLabel, variant: destructive ? 'destructive' : 'primary' });
    p.addEventListener('click', () => onPrimary?.());
    f.append(p);
    el.append(f);
  }
  return el;
}

/** Where focus goes when a dialog or sheet opens: the first field in the body, else the primary button (Cancel if it's destructive). */
export function focusFirst(el) {
  const field = el.querySelector('.o-dialog__body :is(input, select, textarea):not([disabled]):not([readonly]):not([type="hidden"])');
  const primary = el.querySelector('.o-dialog__footer .o-btn:last-child');
  // With nothing to type, focus the primary button, or Cancel when the primary is destructive.
  const safe = primary?.classList.contains('o-btn--destructive') ? el.querySelector('.o-dialog__footer .o-btn--outline') : null;
  (field || safe || primary || el).focus();
}

/**
 * Runs onPrimary and closes only if it doesn't return false (or a Promise of false).
 * While a returned Promise is pending, the primary button shows it is busy.
 */
export function primaryThenClose(el, onPrimary, close) {
  return async () => {
    const btn = el.querySelector('.o-dialog__footer .o-btn:last-child');
    let res;
    try {
      const out = onPrimary?.();
      if (out && typeof out.then === 'function') { btn?.setAttribute('aria-busy', 'true'); btn && (btn.disabled = true); }
      res = await out;
    } catch (err) { res = false; console.error(err); }
    finally { btn?.removeAttribute('aria-busy'); btn && (btn.disabled = false); }
    if (res !== false) close();
  };
}

/** A Dialog drawn in place, for documentation and for screen mockups. */
export function Dialog({ size = 'md', ...opts } = {}) {
  const el = document.createElement('div');
  el.className = `o-dialog o-dialog--${size}`;
  el.setAttribute('role', 'dialog');
  return buildPanel(el, opts);
}

/**
 * openDialog(options): opens a modal Dialog. Focus moves to the first field (or the primary button), Esc and Cancel close it.
 * onPrimary can return false (or a Promise of false) to keep it open, e.g. when saving fails.
 * The page behind can't be used,
 * the page behind can't be used, and focus returns to the button that opened it. Returns a close function.
 */
export function openDialog({ size = 'md', onPrimary, onClose, ...opts } = {}) {
  const opener = document.activeElement;
  const d = document.createElement('dialog');
  d.className = `o-dialog o-dialog--${size}`;
  const close = () => { d.close(); };
  d.addEventListener('close', () => { d.remove(); onClose?.(); opener?.focus?.(); });
  buildPanel(d, { ...opts, onClose: close, onPrimary: primaryThenClose(d, onPrimary, close) });
  document.body.append(d);
  d.showModal();
  focusFirst(d);
  return close;
}
