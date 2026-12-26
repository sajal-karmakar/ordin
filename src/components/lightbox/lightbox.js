import { icon } from '../icons.js';
import '../button/button.css';
import '../dialog/dialog.css';
import './lightbox.css';

const btn = (cls, ic, label) => `<button type="button" class="o-btn o-btn--outline o-btn--icon ${cls}" aria-label="${label}">${icon(ic)}</button>`;

/** Ordin Lightbox content, drawn in place. images: [{ src, alt, name, details }]. Type follows the count: one image is Single, more is Gallery. */
export function Lightbox({ images = [], index = 0, title = 'Images', onClose } = {}) {
  const el = document.createElement('div');
  el.className = 'o-dialog o-lightbox'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', title);
  let i = index; const many = images.length > 1;
  el.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text"><h2 class="o-dialog__title">${title}</h2></div>${btn('o-btn--ghost o-lightbox__close', 'x', 'Close')}</header>
    <div class="o-lightbox__content"><div class="o-lightbox__stage"><img alt="">${many ? btn('o-lightbox__prev', 'chevronLeft', 'Previous image') + btn('o-lightbox__next', 'chevronRight', 'Next image') : ''}</div>
    <div class="o-lightbox__info"><span class="o-lightbox__details"></span>${many ? '<span class="o-lightbox__counter" aria-live="polite"></span>' : ''}</div></div>`;
  el.querySelector('.o-lightbox__close').classList.remove('o-btn--outline');
  const img = el.querySelector('img');
  const show = (n) => {
    i = (n + images.length) % images.length; const im = images[i];
    img.src = im.src; img.alt = im.alt || im.name || '';
    el.querySelector('.o-lightbox__details').textContent = [im.name, im.details].filter(Boolean).join(' · ');
    if (many) el.querySelector('.o-lightbox__counter').textContent = `${i + 1} of ${images.length}`;
  };
  el.querySelector('.o-lightbox__prev')?.addEventListener('click', () => show(i - 1));
  el.querySelector('.o-lightbox__next')?.addEventListener('click', () => show(i + 1));
  el.querySelector('.o-lightbox__close').addEventListener('click', () => onClose?.());
  el.addEventListener('keydown', (e) => { if (!many) return; if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  if (images.length) show(i);
  return el;
}

/** Opens a Lightbox as a modal. Arrow keys move between images, Esc closes. Returns a close function. */
export function openLightbox(opts = {}) {
  const opener = document.activeElement;
  const d = document.createElement('dialog'); d.className = 'o-lightbox-dialog'; d.setAttribute('aria-label', opts.title || 'Images');
  const close = () => d.close();
  const lb = Lightbox({ ...opts, onClose: close }); lb.removeAttribute('role');
  d.append(lb);
  d.addEventListener('close', () => { d.remove(); opener?.focus?.(); });
  d.addEventListener('click', (e) => { if (e.target === d) close(); });
  document.body.append(d); d.showModal();
  (d.querySelector('.o-lightbox__next') || d.querySelector('.o-lightbox__close')).focus();
  return close;
}
