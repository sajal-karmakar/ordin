import './skeleton.css';
/** Ordin Skeleton: a grey placeholder while content loads. Shape: line | title | circle | block */
export function Skeleton({ shape = 'line', width = '' } = {}) {
  const el = document.createElement('span');
  el.className = `o-skeleton o-skeleton--${shape}`;
  el.setAttribute('aria-hidden', 'true');
  if (width) el.style.width = typeof width === 'number' ? `${width}px` : width;
  return el;
}
