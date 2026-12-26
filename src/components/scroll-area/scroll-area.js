import './scroll-area.css';
/** Ordin Scroll area: a box with Ordin's thin scrollbar. Orientation: vertical | horizontal | both. Focusable so keyboard users can scroll it. */
export function ScrollArea({ content = '', height = 200, width = '', orientation = 'vertical', label = 'Scrollable content' } = {}) {
  const el = document.createElement('div');
  el.className = `o-scroll-area o-scroll-area--${orientation}`;
  el.tabIndex = 0; el.setAttribute('role', 'region'); el.setAttribute('aria-label', label);
  if (height) el.style.maxHeight = typeof height === 'number' ? `${height}px` : height;
  if (width) el.style.maxWidth = typeof width === 'number' ? `${width}px` : width;
  if (typeof content === 'string') el.innerHTML = content; else el.append(content);
  return el;
}
