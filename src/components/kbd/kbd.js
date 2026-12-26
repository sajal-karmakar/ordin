import './kbd.css';
/** Ordin Kbd: shows a keyboard key or shortcut. keys: 'Ctrl K' becomes two keys. Size: sm | md */
export function Kbd({ keys = 'Ctrl K', size = 'md' } = {}) {
  const el = document.createElement('span');
  el.className = 'o-kbd-group';
  el.innerHTML = keys.split(' ').map((k) => `<kbd class="o-kbd${size === 'sm' ? ' o-kbd--sm' : ''}">${k}</kbd>`).join('');
  return el;
}
