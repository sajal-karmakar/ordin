import { addFieldInfo } from '../input/field-info.js';
import '../input/input.css';
import './radio.css';

let uid = 0;
/** Ordin Radio group. options: [{ label, description }] or strings. State: default | error | readonly | disabled. Orientation: vertical | horizontal */
export function RadioGroup({ info = '', label = 'Payment method', options = ['Cash', 'Bank transfer', 'Cheque'], value = 'Bank transfer', orientation = 'vertical',
  state = 'default', helper = '', required = false, optional = false, onChange } = {}) {
  const name = `o-radio-${++uid}`;
  const el = document.createElement('fieldset');
  el.className = `o-radio-group o-radio-group--${orientation}${state !== 'default' ? ` o-radio-group--${state}` : ''}`;
  if (helper) el.setAttribute('aria-describedby', `${name}-help`);
  const opts = options.map((o) => (typeof o === 'string' ? { label: o } : o));
  el.innerHTML = `<legend>${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}${optional ? '<span class="o-field__optional">(optional)</span>' : ''}</legend>
    <div class="o-radio-group__options">${opts.map((o) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${name}" value="${o.label}"${o.label === value ? ' checked' : ''}${state === 'disabled' ? ' disabled' : ''}${required ? ' required' : ''}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${o.label}</span>${o.description ? `<span class="o-radio__desc">${o.description}</span>` : ''}</span></label>`).join('')}</div>
    ${helper ? `<span class="o-field__helper" id="${name}-help">${helper}</span>` : ''}`;
  el.querySelectorAll('input').forEach((i) => {
    if (state === 'readonly') { i.addEventListener('click', (e) => e.preventDefault()); }
    if (state === 'error') i.setAttribute('aria-invalid', 'true');
    i.addEventListener('change', () => onChange?.(i.value));
  });
  el.setAttribute('role', 'radiogroup');
  if (required) el.setAttribute('aria-required', 'true');
  if (state === 'readonly') el.setAttribute('aria-readonly', 'true');
  addFieldInfo(el, info);
  return el;
}
