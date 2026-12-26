import { icon } from '../icons.js';
import './stepper.css';

/** Ordin Stepper: where a record is in a fixed set of steps, like approvals. state per step: complete | current | upcoming | error */
export function Stepper({ steps = [{ label: 'Approval 1 · Merchandising', helper: 'Approved by Rahim · 12 Jul', state: 'complete' }, { label: 'Approval 2 · Accounts', helper: 'Waiting for Karim', state: 'current' }, { label: 'Approval 3 · Management', helper: 'Not started', state: 'upcoming' }],
  orientation = 'horizontal', label = 'Approval progress' } = {}) {
  const el = document.createElement('ol');
  el.className = `o-stepper${orientation === 'vertical' ? ' o-stepper--vertical' : ''}`;
  el.setAttribute('aria-label', label);
  const words = { complete: 'Done', current: 'Current step', upcoming: 'Not started', error: 'Rejected' };
  steps.forEach((s, i) => {
    const li = document.createElement('li');
    li.className = `o-step o-step--${s.state}`;
    if (s.state === 'current') li.setAttribute('aria-current', 'step');
    const dot = s.state === 'complete' ? icon('check') : s.state === 'error' ? icon('x') : s.state === 'current' ? '' : String(i + 1);
    li.innerHTML = `<div class="o-step__track"><span class="o-step__dot" aria-hidden="true">${dot}</span><span class="o-step__line"></span></div>
      <div class="o-step__text"><span class="o-step__label">${s.label}<span style="position:absolute;left:-9999px">, ${words[s.state]}</span></span>${s.helper ? `<span class="o-step__helper">${s.helper}</span>` : ''}</div>`;
    el.append(li);
  });
  return el;
}
