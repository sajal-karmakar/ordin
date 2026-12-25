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

/** A Dialog drawn in place, for documentation and for screen mockups. */
export function Dialog({ size = 'md', ...opts } = {}) {
  const el = document.createElement('div');
  el.className = `o-dialog o-dialog--${size}`;
  el.setAttribute('role', 'dialog');
  return buildPanel(el, opts);
}

/**
 * openDialog(options): opens a modal Dialog. Focus moves inside, Esc and Cancel close it,
 * the page behind can't be used, and focus returns to the button that opened it. Returns a close function.
 */
export function openDialog({ size = 'md', onPrimary, onClose, ...opts } = {}) {
  const opener = document.activeElement;
  const d = document.createElement('dialog');
  d.className = `o-dialog o-dialog--${size}`;
  const close = () => { d.close(); };
  d.addEventListener('close', () => { d.remove(); onClose?.(); opener?.focus?.(); });
  buildPanel(d, { ...opts, onClose: close, onPrimary: () => { onPrimary?.(); close(); } });
  document.body.append(d);
  d.showModal();
  return close;
}
