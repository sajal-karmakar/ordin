import { addFieldInfo } from '../input/field-info.js';
import { icon } from '../icons.js';
import '../input/input.css';
import './number-input.css';

let uid = 0;
const fmt = (n, decimals) => Number.isFinite(n) ? n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : '';
const parse = (s) => { const n = parseFloat(String(s).replace(/,/g, '')); return Number.isFinite(n) ? n : NaN; };

/**
 * Ordin Number input for amounts and quantities. Groups digits the Bangladeshi way (4,50,000.00) when you leave the field.
 * currencies: ['BDT', 'USD'] shows a prefix menu; prefix: 'BDT' shows a fixed prefix; suffix: 'kg'.
 */
export function NumberInput({ info = '', label = 'Amount', value = '', placeholder = '0.00', decimals = 2, currencies = [], currency = 'BDT', prefix = '', suffix = '',
  helper = '', state = 'default', required = false, min, max } = {}) {
  const id = `o-number-${++uid}`;
  const helpId = helper ? `${id}-help` : '';
  const wrap = document.createElement('div');
  wrap.className = `o-field o-number${state !== 'default' ? ` o-field--${state}` : ''}`;
  const menu = currencies.length ? `<span class="o-number__prefix"><select aria-label="Currency"${state === 'readonly' || state === 'disabled' ? ' disabled' : ''}>${currencies.map((c) => `<option${c === currency ? ' selected' : ''}>${c}</option>`).join('')}</select>${icon('chevronDown')}</span>` : '';
  wrap.innerHTML = `<label class="o-field__label" for="${id}">${label}${required ? '<span class="o-field__required" aria-hidden="true">*</span>' : ''}</label>
    <div class="o-input">${menu}${!menu && prefix ? `<span class="o-input__affix">${prefix}</span>` : ''}<input id="${id}" type="text" inputmode="decimal" autocomplete="off" placeholder="${placeholder}"${helpId ? ` aria-describedby="${helpId}"` : ''}${state === 'error' ? ' aria-invalid="true"' : ''}${state === 'readonly' ? ' readonly' : ''}${state === 'disabled' ? ' disabled' : ''}${required ? ' required' : ''}>${suffix ? `<span class="o-input__affix">${suffix}</span>` : ''}</div>
    ${helper ? `<span class="o-field__helper" id="${helpId}">${helper}</span>` : ''}`;
  const input = wrap.querySelector('input');
  input.value = value === '' ? '' : fmt(parse(value), decimals);
  input.addEventListener('focus', () => { const raw = input.value; if (/^-?[\d,]*\.?\d*$/.test(raw.trim())) { const n = parse(raw); if (Number.isFinite(n)) input.value = String(n); } });
  // Not-a-number text is kept and flagged, so people can fix it instead of losing it.
  const baseClass = wrap.className;
  const baseHelper = helper;
  const showInvalid = (bad) => {
    wrap.className = bad ? `${baseClass.replace(/ o-field--\w+/, '')} o-field--error` : baseClass;
    if (bad || state === 'error') input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    let h = wrap.querySelector('.o-field__helper');
    const text = bad ? 'Enter a number, like 450000' : baseHelper;
    if (!h && text) { h = document.createElement('span'); h.className = 'o-field__helper'; h.id = `${id}-help`; wrap.append(h); input.setAttribute('aria-describedby', h.id); }
    if (h) { h.textContent = text; h.hidden = !text; }
  };
  input.addEventListener('blur', () => {
    const raw = input.value.trim();
    let n = parse(raw);
    const bad = raw !== '' && (!Number.isFinite(n) || !/^-?[\d,]*\.?\d*$/.test(raw));
    showInvalid(bad);
    if (raw === '' || bad) return;
    if (min !== undefined) n = Math.max(min, n);
    if (max !== undefined) n = Math.min(max, n);
    input.value = fmt(n, decimals);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const n = (Number.isFinite(parse(input.value)) ? parse(input.value) : 0) + (e.key === 'ArrowUp' ? 1 : -1);
    input.value = String(max !== undefined ? Math.min(max, min !== undefined ? Math.max(min, n) : n) : min !== undefined ? Math.max(min, n) : n);
  });
  addFieldInfo(wrap, info);
  return wrap;
}
