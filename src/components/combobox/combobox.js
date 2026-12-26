import { addFieldInfo } from '../input/field-info.js';
import { icon } from '../icons.js';
import { OptionList } from '../option-list/option-list.js';
import '../input/input.css';
import './combobox.css';

let uid = 0;
/**
 * Ordin Combobox: a field you type in to filter a long list, then pick one.
 * State: default | error | readonly | disabled. addNewLabel adds an "Add new" row (onAddNew gets the typed text).
 */
export function Combobox({ info = '', label = 'Party', options = ['Zeta Fabrics', 'Theta Dye Works', 'Iota Textiles', 'Kappa Accessories', 'Lambda Packaging', 'Mu Trims', 'Nu Labels'],
  value = '', placeholder = 'Search…', helper = '', state = 'default', required = false, addNewLabel = '', onChange, onAddNew } = {}) {
  const id = `o-combo-${++uid}`;
  const wrap = document.createElement('div');
  wrap.className = `o-field o-combobox${state !== 'default' ? ` o-field--${state}` : ''}`;
  const off = state === 'disabled' || state === 'readonly';
  wrap.innerHTML = `<label class="o-field__label" for="${id}">${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}</label>
    <div class="o-input o-combobox__control"><input id="${id}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="${placeholder}" value="${value}"${state === 'disabled' ? ' disabled' : ''}${state === 'readonly' ? ' readonly' : ''}${state === 'error' ? ' aria-invalid="true"' : ''}>
      <button type="button" class="o-combobox__toggle" tabindex="-1" aria-label="Show options"${off ? ' disabled' : ''}>${icon('chevronDown')}</button></div>
    ${helper ? `<span class="o-field__helper">${helper}</span>` : ''}`;
  const input = wrap.querySelector('input');
  const control = wrap.querySelector('.o-combobox__control');
  let chosen = value; let active = -1;
  const list = OptionList({ options, selected: value ? [value] : [], label, addNewLabel: '', onChange: (v) => pick(v) });
  list.classList.add('o-options--floating', 'o-combobox__list');
  list.hidden = true;
  input.setAttribute('aria-controls', list.id);
  wrap.append(list);
  const rows = () => [...list.querySelectorAll('.o-option')];
  const setActive = (i) => { const r = rows(); r.forEach((x) => x.classList.remove('is-active')); active = r.length ? (i + r.length) % r.length : -1; if (active >= 0) { r[active].classList.add('is-active'); input.setAttribute('aria-activedescendant', r[active].id || ''); r[active].scrollIntoView({ block: 'nearest' }); } };
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    const hits = options.filter((o) => o.toLowerCase().includes(q));
    list.setOptions(hits); list.setSelected(chosen ? [chosen] : []);
    if (addNewLabel && q && !options.some((o) => o.toLowerCase() === q)) {
      const li = document.createElement('li'); li.className = 'o-option o-option--add'; li.id = `${list.id}-add`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      li.innerHTML = `${icon('plus')}<span class="o-menu__label">${addNewLabel.replace('{query}', input.value.trim())}</span>`;
      li.addEventListener('mousedown', (e) => e.preventDefault());
      li.addEventListener('click', () => { const t = input.value.trim(); close(); onAddNew?.(t); });
      list.append(li);
    }
    if (!hits.length && !list.querySelector('.o-option--add')) list.innerHTML = `<li class="o-options__empty" role="presentation">No matches for “${input.value.trim()}”</li>`;
    setActive(hits.indexOf(chosen) >= 0 ? hits.indexOf(chosen) : 0);
  };
  const open = () => { if (off || !list.hidden) return; list.hidden = false; input.setAttribute('aria-expanded', 'true'); wrap.classList.add('is-open'); filter(); };
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); wrap.classList.remove('is-open'); };
  function pick(v) { chosen = v; input.value = v; close(); onChange?.(v); }
  input.addEventListener('focus', open);
  input.addEventListener('click', open);
  input.addEventListener('input', () => { open(); filter(); });
  input.addEventListener('blur', () => { close(); if (!options.includes(input.value)) input.value = chosen; });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); list.hidden ? open() : setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter' && !list.hidden && active >= 0) { e.preventDefault(); rows()[active].click(); }
    else if (e.key === 'Escape') { close(); input.value = chosen; }
  });
  wrap.querySelector('.o-combobox__toggle').addEventListener('mousedown', (e) => { e.preventDefault(); if (list.hidden) { input.focus(); open(); } else close(); });
  control.addEventListener('mousedown', (e) => { if (e.target === control) { e.preventDefault(); input.focus(); } });
  addFieldInfo(wrap, info);
  return wrap;
}
