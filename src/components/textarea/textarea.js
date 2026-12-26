import { addFieldInfo } from '../input/field-info.js';
import '../input/input.css';
import './textarea.css';

let uid = 0;
/** Ordin Textarea. State: default | error | warning | readonly | disabled. maxLength shows a live counter. */
export function Textarea({ info = '', label = 'Remarks', value = '', placeholder = 'Write remarks', helper = '', state = 'default', required = false, optional = false, maxLength = 0, rows = 3 } = {}) {
  const id = `o-textarea-${++uid}`;
  const helpId = helper ? `${id}-help` : '';
  const wrap = document.createElement('div');
  wrap.className = `o-field${state !== 'default' ? ` o-field--${state}` : ''}`;
  wrap.innerHTML = `<label class="o-field__label" for="${id}">${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}${optional ? '<span class="o-field__optional">(optional)</span>' : ''}</label>
    <div class="o-textarea"><textarea id="${id}" rows="${rows}" placeholder="${placeholder}"${helpId ? ` aria-describedby="${helpId}"` : ''}${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'readonly' ? ' readonly' : ''}${state === 'disabled' ? ' disabled' : ''}${required ? ' required' : ''}></textarea></div>
    ${helper || maxLength ? `<div class="o-field__foot">${helper ? `<span class="o-field__helper" id="${helpId}">${helper}</span>` : ''}${maxLength ? '<span class="o-field__counter" aria-live="polite"></span>' : ''}</div>` : ''}`;
  const ta = wrap.querySelector('textarea');
  ta.value = value;
  const counter = wrap.querySelector('.o-field__counter');
  const count = () => { if (!counter) return; const n = ta.value.length; counter.textContent = `${n}/${maxLength}`; counter.classList.toggle('is-over', n > maxLength); };
  ta.addEventListener('input', count); count();
  addFieldInfo(wrap, info);
  return wrap;
}
