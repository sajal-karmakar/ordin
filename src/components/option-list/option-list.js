import { icon } from '../icons.js';
import '../menu/menu.css';

let uid = 0;
/**
 * Ordin Option list: a list to pick from, used inside Select-like controls and Combobox.
 * Selection: single | multiple. options: strings or { label, value, disabled }. addNewLabel adds an "Add new" row at the end.
 */
export function OptionList({ options = ['Zeta Fabrics', 'Theta Dye Works', 'Iota Textiles', 'Kappa Accessories', 'Lambda Packaging'], selection = 'single', selected = ['Theta Dye Works'],
  addNewLabel = '', emptyText = 'No matches', label = 'Options', onChange } = {}) {
  const id = `o-opts-${++uid}`;
  const el = document.createElement('ul');
  el.className = 'o-options';
  el.id = id;
  el.setAttribute('role', 'listbox');
  el.setAttribute('aria-label', label);
  if (selection === 'multiple') el.setAttribute('aria-multiselectable', 'true');
  let picked = new Set(selected);
  const opts = options.map((o) => (typeof o === 'string' ? { label: o, value: o } : { value: o.label, ...o }));
  const render = () => {
    el.innerHTML = '';
    if (!opts.length) { el.innerHTML = `<li class="o-options__empty" role="presentation">${emptyText}</li>`; }
    opts.forEach((o, i) => {
      const li = document.createElement('li');
      li.className = 'o-option'; li.id = `${id}-${i}`; li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(picked.has(o.value)));
      if (o.disabled) li.setAttribute('aria-disabled', 'true');
      li.innerHTML = `<span class="o-menu__label">${o.label}</span>${icon('check', 'o-icon o-option__check')}`;
      li.addEventListener('mousedown', (e) => e.preventDefault());
      li.addEventListener('click', () => {
        if (o.disabled) return;
        if (selection === 'multiple') picked.has(o.value) ? picked.delete(o.value) : picked.add(o.value); else picked = new Set([o.value]);
        render(); onChange?.(selection === 'multiple' ? [...picked] : o.value);
      });
      el.append(li);
    });
    if (addNewLabel) { const li = document.createElement('li'); li.className = 'o-option o-option--add'; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false'); li.innerHTML = `${icon('plus')}<span class="o-menu__label">${addNewLabel}</span>`; el.append(li); }
  };
  el.setOptions = (list) => { opts.splice(0, opts.length, ...list.map((o) => (typeof o === 'string' ? { label: o, value: o } : { value: o.label, ...o }))); render(); };
  el.setSelected = (vals) => { picked = new Set(vals); render(); };
  render();
  return el;
}
