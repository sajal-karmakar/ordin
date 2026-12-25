import { icon } from '../icons.js';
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
