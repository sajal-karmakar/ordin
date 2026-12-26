import { addFieldInfo } from '../input/field-info.js';
import { icon } from '../icons.js';
import '../input/input.css';
import './checkbox.css';

/** Ordin Checkbox. checked: false | true | 'indeterminate'. State: default | error | readonly | disabled */
export function Checkbox({ label = 'Include VAT', description = '', checked = false, state = 'default' } = {}) {
  const el = document.createElement('label');
  el.className = `o-check${state !== 'default' ? ` o-check--${state}` : ''}`;
  el.innerHTML = `<span class="o-check__control"><input type="checkbox"${state === 'disabled' ? ' disabled' : ''}${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'readonly' ? ' aria-readonly="true"' : ''}><span class="o-check__box" aria-hidden="true">${icon('check', 'o-icon o-icon--check')}${icon('minus', 'o-icon o-icon--minus')}</span></span>${label || description ? `<span class="o-check__content">${label ? `<span class="o-check__label">${label}</span>` : ''}${description ? `<span class="o-check__desc">${description}</span>` : ''}</span>` : ''}`;
  const input = el.querySelector('input');
  input.checked = checked === true;
  input.indeterminate = checked === 'indeterminate';
  if (state === 'readonly') input.addEventListener('click', (e) => e.preventDefault());
  if (!label) input.setAttribute('aria-label', 'Select');
  return el;
}

let gid = 0;
/**
 * Ordin Checkbox group: matches the Figma "Checkbox group" (label row, options gap 8, helper).
 * options: [{ label, description }] or strings. value: array of checked labels.
 * State: default | error | readonly | disabled. Orientation: vertical | horizontal.
 */
export function CheckboxGroup({ info = '', label = 'Store category', options = ['Raw material', 'Accessories', 'Packaging'], value = [], orientation = 'vertical',
  state = 'default', helper = '', required = false, optional = false, onChange } = {}) {
  const id = `o-checkgroup-${++gid}`;
  const el = document.createElement('fieldset');
  el.className = `o-check-group o-check-group--${orientation}${state !== 'default' ? ` o-check-group--${state}` : ''}`;
  if (helper) el.setAttribute('aria-describedby', `${id}-help`);
  el.innerHTML = `<legend>${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}${optional ? '<span class="o-field__optional">(optional)</span>' : ''}</legend>
    <div class="o-check-group__options"></div>${helper ? `<span class="o-field__helper" id="${id}-help">${helper}</span>` : ''}`;
  const box = el.querySelector('.o-check-group__options');
  const opts = options.map((o) => (typeof o === 'string' ? { label: o } : o));
  const checked = new Set(value);
  opts.forEach((o) => {
    const c = Checkbox({ label: o.label, description: o.description || '', checked: checked.has(o.label), state });
    const input = c.querySelector('input');
    input.value = o.label;
    input.addEventListener('change', () => { input.checked ? checked.add(o.label) : checked.delete(o.label); onChange?.([...checked]); });
    box.append(c);
  });
  if (required) el.querySelector('legend .o-field__required')?.insertAdjacentHTML('afterend', '<span class="o-visually-hidden"> (required)</span>');
  addFieldInfo(el, info);
  return el;
}
