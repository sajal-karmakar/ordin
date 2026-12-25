import { icon } from '../icons.js';
import '../button/button.css';
import '../select/select.css';
import './pagination.css';

let uid = 0;
/**
 * Ordin Pagination. Shows "11–20 of 42 bookings", rows per page, "Page 2 of 5" and previous / next.
 * onChange({ page, perPage }) runs when the page or rows per page changes.
 */
export function Pagination({ total = 42, page = 1, perPage = 10, perPageOptions = [10, 20, 50], noun = 'bookings', onChange } = {}) {
  const el = document.createElement('nav');
  el.className = 'o-pagination';
  el.setAttribute('aria-label', 'Pagination');
  const id = `o-pg-${++uid}`;
  let state = { page, perPage };

  const render = () => {
    const pages = Math.max(1, Math.ceil(total / state.perPage));
    state.page = Math.min(Math.max(1, state.page), pages);
    const from = total ? (state.page - 1) * state.perPage + 1 : 0;
    const to = Math.min(total, state.page * state.perPage);
    el.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${from}–${to} of ${total} ${noun}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${id}">Rows per page</label>
          <div class="o-select"><select id="${id}">${perPageOptions.map((n) => `<option${n === state.perPage ? ' selected' : ''}>${n}</option>`).join('')}</select>${icon('chevronDown')}</div></div>
        <span class="o-pagination__page">Page ${state.page} of ${pages}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${state.page === 1 ? ' disabled' : ''}>${icon('chevronLeft')}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${state.page === pages ? ' disabled' : ''}>${icon('chevronRight')}</button>
      </div>`;
    el.querySelector('select').addEventListener('change', (e) => { state = { page: 1, perPage: Number(e.target.value) }; render(); onChange?.(state); el.querySelector('select').focus(); });
    el.querySelectorAll('[data-dir]').forEach((b) => b.addEventListener('click', () => {
      state.page += Number(b.dataset.dir); render(); onChange?.(state);
      const again = el.querySelector(`[data-dir="${b.dataset.dir}"]`);
      (again.disabled ? el.querySelector('[data-dir]:not([disabled])') : again)?.focus();
    }));
  };
  render();
  return el;
}
