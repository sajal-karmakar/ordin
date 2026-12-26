import './switch.css';

/** Ordin Switch: turns a setting on or off at once. State: default | readonly | disabled. labelPosition: right | left */
export function Switch({ label = 'Email on approval', description = '', checked = false, state = 'default', labelPosition = 'right', onChange } = {}) {
  const el = document.createElement('label');
  el.className = `o-switch${labelPosition === 'left' ? ' o-switch--left' : ''}${state !== 'default' ? ` o-switch--${state}` : ''}`;
  el.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${checked ? ' checked' : ''}${state === 'disabled' ? ' disabled' : ''}${state === 'readonly' ? ' aria-readonly="true"' : ''}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${label}</span>${description ? `<span class="o-switch__desc">${description}</span>` : ''}</span>`;
  const input = el.querySelector('input');
  if (state === 'readonly') input.addEventListener('click', (e) => e.preventDefault());
  input.addEventListener('change', () => onChange?.(input.checked));
  return el;
}
