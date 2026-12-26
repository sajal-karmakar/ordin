import { Badge } from '../badge/badge.js';
import './tabs.css';

/**
 * Ordin Tabs (line). tabs: [{ label, count }]. Arrow keys move between tabs (WAI-ARIA tabs pattern).
 * onChange(index) runs when the selected tab changes.
 */
export function Tabs({ tabs = [{ label: 'Lines', count: 3 }, { label: 'Attachments', count: 2 }, { label: 'Approval' }, { label: 'History' }], selected = 0, onChange, label = 'Sections' } = {}) {
  const el = document.createElement('div');
  el.className = 'o-tabs';
  el.setAttribute('role', 'tablist');
  el.setAttribute('aria-label', label);
  const select = (i, focus) => {
    el.querySelectorAll('.o-tab').forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; if (i === j) { if (focus) t.focus(); t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } });
    onChange?.(i);
  };
  tabs.forEach((t, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'o-tab'; b.setAttribute('role', 'tab');
    b.textContent = t.label;
    if (t.count !== undefined) b.append(Badge({ label: String(t.count), tone: 'neutral' }));
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', (e) => {
      const n = tabs.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % n, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + n) % n, true); }
      if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      if (e.key === 'End') { e.preventDefault(); select(n - 1, true); }
    });
    el.append(b);
  });
  el.querySelectorAll('.o-tab').forEach((t, j) => { t.setAttribute('aria-selected', String(j === selected)); t.tabIndex = j === selected ? 0 : -1; });
  return el;
}
