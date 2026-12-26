import './spinner.css';
/** Ordin Spinner: shows that something is loading. Size: xs | sm | md | lg. Tone: brand | neutral | on-color */
export function Spinner({ size = 'sm', tone = 'brand', label = 'Loading' } = {}) {
  const el = document.createElement('span');
  el.className = `o-spin o-spin--${size} o-spin--${tone}`;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', label);
  return el;
}
