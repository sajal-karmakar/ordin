import { addFieldInfo } from './field-info.js';
import { icon } from '../icons.js';
import './input.css';

let uid = 0;
/** Ordin Input. State: default | error | warning | readonly | disabled */
export function Input({ info = '', label = 'Label', value = '', placeholder = 'Placeholder', helper = '', state = 'default',
  required = false, optional = false, leadingIcon = '', prefix = '', suffix = '', type = 'text' } = {}) {
  const id = `o-input-${++uid}`;
  const wrap = document.createElement('div');
  wrap.className = `o-field${state !== 'default' ? ` o-field--${state}` : ''}`;
  const status = state === 'error' || state === 'warning' ? icon('alert', 'o-icon o-input__status') : '';
  const helpId = helper ? `${id}-help` : '';
  wrap.innerHTML = `
    <label class="o-field__label" for="${id}">${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}${optional ? '<span class="o-field__optional">(optional)</span>' : ''}</label>
    <div class="o-input">
      ${leadingIcon ? icon(leadingIcon) : ''}${prefix ? `<span class="o-input__affix">${prefix}</span>` : ''}
      <input id="${id}" type="${type}" placeholder="${placeholder}"${helpId ? ` aria-describedby="${helpId}"` : ''}${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'readonly' ? ' readonly' : ''}${state === 'disabled' ? ' disabled' : ''}${required ? ' required' : ''}>
      ${suffix ? `<span class="o-input__affix">${suffix}</span>` : ''}${status}
    </div>
    ${helper ? `<span class="o-field__helper" id="${helpId}">${helper}</span>` : ''}`;
  wrap.querySelector('input').value = value;
  addFieldInfo(wrap, info);
  return wrap;
}
