import { icon } from '../icons.js';
import './progress.css';

/** Ordin Progress bar. State: active | success | error | indeterminate. value: 0 to 100. Size: md | sm */
export function ProgressBar({ label = 'Uploading voucher file', value = 50, state = 'active', helper = '84 / 168 rows', size = 'md' } = {}) {
  const el = document.createElement('div');
  el.className = `o-progress o-progress--${state}${size === 'sm' ? ' o-progress--sm' : ''}`;
  const pct = Math.round(Math.min(100, Math.max(0, state === 'success' ? 100 : value)));
  const right = state === 'success' ? icon('checkCircle') : state === 'error' ? icon('alert') : state === 'indeterminate' ? '' : `<span class="o-progress__value">${pct}%</span>`;
  el.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${label}</span>${right}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${label}"${state === 'indeterminate' ? '' : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"`}><div class="o-progress__fill" style="width:${pct}%"></div></div>
    ${helper ? `<span class="o-progress__helper">${helper}</span>` : ''}`;
  return el;
}
