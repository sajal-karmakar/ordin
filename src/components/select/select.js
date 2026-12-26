import { addFieldInfo } from '../input/field-info.js';
import { icon } from '../icons.js';
import '../input/input.css';
import './select.css';

let uid = 0;
/** Ordin Select. State: default | error | readonly | disabled */
export function Select({ info = '', label = 'Bank account', options = ['City Bank — Current', 'BRAC Bank — Savings', 'Dutch-Bangla Bank — Current'],
  value = '', placeholder = 'Select an option', helper = '', state = 'default', required = false } = {}) {
  const id = `o-select-${++uid}`;
  const helpId = helper ? `${id}-help` : '';
  const wrap = document.createElement('div');
  wrap.className = `o-field${state !== 'default' ? ` o-field--${state}` : ''}`;
  wrap.innerHTML = `<label class="o-field__label" for="${id}">${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}</label>
    <div class="o-select"><select id="${id}"${required ? ' required' : ''}${state === 'disabled' ? ' disabled' : ''}${state === 'error' ? ' aria-invalid="true"' : ''}${helpId ? ` aria-describedby="${helpId}"` : ''}>
      <option value="" disabled>${placeholder}</option>${options.map((o) => `<option>${o}</option>`).join('')}</select>${icon('chevronDown')}</div>
    ${helper ? `<span class="o-field__helper" id="${helpId}">${helper}</span>` : ''}`;
  if (state === 'readonly') {
    // A native <select> can't be read only, so show the value in a read-only field: it can be focused, read and copied.
    const box = wrap.querySelector('.o-select');
    box.querySelector('select').replaceWith(Object.assign(document.createElement('input'), {
      id, type: 'text', readOnly: true, value: value || '', placeholder,
    }));
    const ro = box.querySelector('input');
    if (helpId) ro.setAttribute('aria-describedby', helpId);
    box.classList.toggle('o-select--empty', !value);
    return wrap;
  }
  const sel = wrap.querySelector('select');
  sel.value = value;
  const sync = () => wrap.querySelector('.o-select').classList.toggle('o-select--empty', !sel.value);
  sel.addEventListener('change', sync); sync();
  addFieldInfo(wrap, info);
  return wrap;
}
