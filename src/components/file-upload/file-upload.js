import { icon } from '../icons.js';
import '../button/button.css';
import '../progress/progress.css';
import './file-upload.css';

let uid = 0;
const size = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

/** Ordin File upload / Item. State: uploading | uploaded | error. retry: false hides Retry (for files that can never succeed, like a wrong type). */
export function FileItem({ name = 'Rahman_invoice_Nov.pdf', bytes = 2097152, progress = 50, state = 'uploading', error = 'Upload failed. Check your connection and try again.', retry = true, onRemove, onRetry } = {}) {
  const el = document.createElement('li');
  el.className = `o-file-item o-file-item--${state}`;
  const meta = state === 'uploading' ? `${size(bytes * progress / 100)} of ${size(bytes)} · ${progress}%` : state === 'error' ? error : size(bytes);
  el.innerHTML = `${icon(state === 'error' ? 'alert' : 'file', 'o-icon o-file-item__icon')}
    <div class="o-file-item__body"><span class="o-file-item__name">${name}</span>
      ${state === 'uploading' ? `<div class="o-progress" role="progressbar" aria-label="Uploading ${name}" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><div class="o-progress__track"><div class="o-progress__fill" style="width:${progress}%"></div></div></div>` : ''}
      <span class="o-file-item__meta"${state === 'error' ? ' role="alert"' : ''}>${meta}</span></div>
    <div class="o-file-item__actions">
      ${state === 'error' && retry ? `<button type="button" class="o-btn o-btn--ghost" data-act="retry">Retry</button>` : ''}
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-act="remove" aria-label="${state === 'uploading' ? 'Cancel upload of' : 'Remove'} ${name}">${icon(state === 'uploading' ? 'x' : 'trash')}</button></div>`;
  el.querySelector('[data-act="remove"]').addEventListener('click', () => { onRemove?.(); el.remove(); });
  el.querySelector('[data-act="retry"]')?.addEventListener('click', () => onRetry?.());
  return el;
}

/**
 * Ordin File upload / Drop zone, with the list of files under it.
 * State: default | error | disabled. accept: e.g. ".pdf,.jpg,.png,.xlsx". maxBytes: size limit per file.
 */
export function FileUpload({ label = 'Attachments', helper = 'PDF, JPG, PNG, XLSX up to 10 MB each', accept = '.pdf,.jpg,.jpeg,.png,.xlsx', maxBytes = 10485760, multiple = true, state = 'default', error = '', files = [], onFiles } = {}) {
  const id = `o-upload-${++uid}`;
  const wrap = document.createElement('div');
  wrap.className = 'o-file-upload';
  wrap.innerHTML = `${label ? `<span class="o-field__label" id="${id}-label">${label}</span>` : ''}
    <label class="o-drop-zone o-drop-zone--${state}" for="${id}">
      <input id="${id}" type="file" class="o-drop-zone__input" accept="${accept}"${multiple ? ' multiple' : ''}${state === 'disabled' ? ' disabled' : ''}${label ? ` aria-labelledby="${id}-label ${id}-text"` : ''} aria-describedby="${id}-help">
      ${icon('upload', 'o-icon o-drop-zone__icon')}
      <span class="o-drop-zone__title" id="${id}-text">Drag files here or <span class="o-drop-zone__link">browse</span></span>
      <span class="o-drop-zone__helper" id="${id}-help">${state === 'error' && error ? error : helper}</span>
    </label><ul class="o-file-upload__list" aria-label="Uploaded files"></ul>`;
  const zone = wrap.querySelector('.o-drop-zone'); const input = wrap.querySelector('input'); const list = wrap.querySelector('ul');
  files.forEach((f) => list.append(FileItem(f)));
  const take = (fl) => {
    const okExt = accept.split(',').map((x) => x.trim().toLowerCase());
    [...fl].forEach((f) => {
      const ext = `.${f.name.split('.').pop().toLowerCase()}`;
      if (!okExt.includes(ext)) list.append(FileItem({ name: f.name, bytes: f.size, state: 'error', retry: false, error: `${ext.toUpperCase().slice(1)} files aren't allowed` }));
      else if (f.size > maxBytes) list.append(FileItem({ name: f.name, bytes: f.size, state: 'error', retry: false, error: `Larger than ${size(maxBytes)}` }));
      else list.append(FileItem({ name: f.name, bytes: f.size, state: 'uploaded' }));
    });
    onFiles?.([...fl]);
  };
  input.addEventListener('change', () => { take(input.files); input.value = ''; });
  ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { if (state === 'disabled') return; e.preventDefault(); zone.classList.add('is-dragging'); }));
  ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, () => zone.classList.remove('is-dragging')));
  zone.addEventListener('drop', (e) => { if (state === 'disabled') return; e.preventDefault(); take(e.dataTransfer.files); });
  return wrap;
}
