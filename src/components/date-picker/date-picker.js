import { addFieldInfo } from '../input/field-info.js';
import { icon } from '../icons.js';
import '../input/input.css';
import '../button/button.css';
import './date-picker.css';

let uid = 0;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const same = (a, b) => a && b && a.toDateString() === b.toDateString();
export const formatDate = (d) => (d ? `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}` : '');
export const parseDate = (s) => { const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s.trim()); if (!m) return null; const d = new Date(+m[3], +m[2] - 1, +m[1]); return d.getMonth() === +m[2] - 1 ? d : null; };

/**
 * Ordin Calendar. Type: single | range. value: Date (single) or [Date, Date] (range).
 * min/max limit what can be picked. onChange(value). showFooter adds Today / Clear.
 */
export function Calendar({ type = 'single', value = null, month = null, min = null, max = null, today = new Date(), showFooter = true, onChange } = {}) {
  const el = document.createElement('div');
  el.className = 'o-calendar';
  let sel = type === 'range' ? (value || [null, null]) : value;
  const start = month || (type === 'range' ? sel[0] : sel) || today;
  let view = new Date(start.getFullYear(), start.getMonth(), 1);
  let focusDay = (type === 'range' ? sel[0] : sel) || today;
  const disabled = (d) => (min && d < new Date(min.toDateString())) || (max && d > max);
  const render = (keepFocus) => {
    const y = view.getFullYear(); const m = view.getMonth();
    const first = new Date(y, m, 1 - new Date(y, m, 1).getDay());
    const cells = Array.from({ length: 42 }, (_, i) => new Date(first.getFullYear(), first.getMonth(), first.getDate() + i));
    const [a, b] = type === 'range' ? sel : [sel, null];
    el.innerHTML = `<div class="o-calendar__body"><div class="o-calendar__head">
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="-1" aria-label="Previous month">${icon('chevronLeft')}</button>
      <span class="o-calendar__title" aria-live="polite">${MONTHS[m]} ${y}</span>
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="1" aria-label="Next month">${icon('chevronRight')}</button></div>
      <table class="o-calendar__grid" role="grid" aria-label="${MONTHS[m]} ${y}"><thead><tr>${DAYS.map((d) => `<th scope="col" abbr="${d}">${d}</th>`).join('')}</tr></thead><tbody>
      ${[0, 1, 2, 3, 4, 5].map((r) => `<tr>${cells.slice(r * 7, r * 7 + 7).map((d) => {
        const isSel = same(d, a) || same(d, b); const inRange = a && b && d > a && d < b;
        const cls = ['o-calendar__day', d.getMonth() !== m && 'is-outside', isSel && 'is-selected', inRange && 'is-in-range', same(d, a) && b && 'is-range-start', same(d, b) && 'is-range-end', same(d, today) && 'is-today'].filter(Boolean).join(' ');
        return `<td role="gridcell" class="${inRange || (b && (same(d, a) || same(d, b))) ? 'o-calendar__cell--range' : ''}${same(d, a) && b ? ' is-start' : ''}${same(d, b) ? ' is-end' : ''}"><button type="button" class="${cls}" data-date="${d.toISOString()}" tabindex="${same(d, focusDay) ? 0 : -1}" aria-pressed="${!!isSel}"${disabled(d) ? ' disabled' : ''} aria-label="${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}">${d.getDate()}</button></td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div>
      ${showFooter ? `<div class="o-calendar__footer"><button type="button" class="o-btn o-btn--ghost" data-act="today">Today</button><button type="button" class="o-btn o-btn--ghost" data-act="clear">Clear</button></div>` : ''}`;
    if (keepFocus) el.querySelector('.o-calendar__day[tabindex="0"]')?.focus();
  };
  const choose = (d) => {
    if (type === 'range') { const [a, b] = sel; sel = !a || b || d < a ? [d, null] : [a, d]; } else sel = d;
    focusDay = d; render(true); onChange?.(sel);
  };
  el.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]'); const day = e.target.closest('.o-calendar__day'); const act = e.target.closest('[data-act]');
    if (nav) { view = new Date(view.getFullYear(), view.getMonth() + +nav.dataset.nav, 1); render(); }
    else if (day) choose(new Date(day.dataset.date));
    else if (act?.dataset.act === 'today') { view = new Date(today.getFullYear(), today.getMonth(), 1); choose(new Date(today.toDateString())); }
    else if (act?.dataset.act === 'clear') { sel = type === 'range' ? [null, null] : null; render(); onChange?.(sel); }
  });
  el.addEventListener('keydown', (e) => {
    if (!e.target.classList.contains('o-calendar__day')) return;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step && e.key !== 'PageUp' && e.key !== 'PageDown') return;
    e.preventDefault();
    const d = new Date(e.target.dataset.date);
    focusDay = step ? new Date(d.getFullYear(), d.getMonth(), d.getDate() + step) : new Date(d.getFullYear(), d.getMonth() + (e.key === 'PageUp' ? -1 : 1), d.getDate());
    view = new Date(focusDay.getFullYear(), focusDay.getMonth(), 1); render(true);
  });
  el.setValue = (v) => { sel = v; render(); };
  render();
  return el;
}

/**
 * Ordin Date picker: a DD/MM/YYYY field with a calendar button. People can type the date or pick it.
 * State: default | error | warning | readonly | disabled.
 */
export function DatePicker({ info = '', label = 'Date', value = null, placeholder = 'DD/MM/YYYY', helper = '', state = 'default', required = false, min = null, max = null, today, onChange } = {}) {
  const id = `o-date-${++uid}`;
  const wrap = document.createElement('div');
  wrap.className = `o-field o-date-picker${state !== 'default' ? ` o-field--${state}` : ''}`;
  const off = state === 'disabled' || state === 'readonly';
  wrap.innerHTML = `<label class="o-field__label" for="${id}">${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}</label>
    <div class="o-input"><input id="${id}" inputmode="numeric" placeholder="${placeholder}" value="${formatDate(value)}"${state === 'disabled' ? ' disabled' : ''}${state === 'readonly' ? ' readonly' : ''}${state === 'error' ? ' aria-invalid="true"' : ''}>
      <button type="button" class="o-date-picker__toggle" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false"${off ? ' disabled' : ''}>${icon('calendar')}</button></div>
    <span class="o-field__helper"${helper ? '' : ' hidden'}>${helper}</span>`;
  const input = wrap.querySelector('input'); const btn = wrap.querySelector('.o-date-picker__toggle'); const help = wrap.querySelector('.o-field__helper');
  let cur = value;
  const pop = document.createElement('div');
  pop.className = 'o-date-picker__popover'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', `Choose ${label.toLowerCase()}`); pop.hidden = true;
  const cal = Calendar({ value: cur, min, max, today, onChange: (d) => { set(d); if (d) { close(); input.focus(); } } });
  pop.append(cal); wrap.append(pop);
  const set = (d) => { cur = d; input.value = formatDate(d); onChange?.(d); };
  const open = () => { pop.hidden = false; btn.setAttribute('aria-expanded', 'true'); cal.setValue(cur); (cal.querySelector('.o-calendar__day.is-selected') || cal.querySelector('.o-calendar__day[tabindex="0"]'))?.focus(); };
  const close = () => { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => (pop.hidden ? open() : close()));
  pop.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); btn.focus(); } });
  document.addEventListener('mousedown', (e) => { if (!pop.hidden && !wrap.contains(e.target)) close(); });
  const rangeMsg = () => (min && max ? `Pick a date between ${formatDate(min)} and ${formatDate(max)}`
    : min ? `Pick a date on or after ${formatDate(min)}` : `Pick a date on or before ${formatDate(max)}`);
  input.addEventListener('blur', () => {
    if (!input.value.trim()) { set(null); return; }
    const d = parseDate(input.value);
    const bad = !d || (min && d < min) || (max && d > max);
    wrap.classList.toggle('o-field--error', !!bad); input.toggleAttribute('aria-invalid', !!bad);
    help.hidden = !bad && !helper; help.textContent = bad ? (d ? rangeMsg() : 'Use DD/MM/YYYY, for example 05/11/2026') : helper;
    if (!bad) set(d);
  });
  addFieldInfo(wrap, info);
  return wrap;
}
