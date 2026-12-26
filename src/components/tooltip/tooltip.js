import './tooltip.css';

let uid = 0;
/** A Tooltip drawn in place, for documentation. */
export function Tooltip({ text = 'Edit voucher', shortcut = '', side = 'top' } = {}) {
  const el = document.createElement('span');
  el.className = 'o-tooltip o-tooltip--static';
  el.dataset.side = side;
  el.innerHTML = `${text}${shortcut ? `<span class="o-tooltip__shortcut">${shortcut}</span>` : ''}`;
  return el;
}

/**
 * addTooltip(target, { text, shortcut, side }): shows a short label when the target is hovered or focused, and hides it on Esc.
 * Use it for icon buttons and truncated text. Don't put links or anything people must click inside a tooltip.
 */
export function addTooltip(target, { text, shortcut = '', side = 'top', delay = 300 } = {}) {
  const tip = Tooltip({ text, shortcut, side });
  tip.classList.remove('o-tooltip--static');
  tip.id = `o-tip-${++uid}`;
  tip.setAttribute('role', 'tooltip');
  // If the tooltip only repeats the target's aria-label, don't link it too, or screen readers say it twice.
  if ((target.getAttribute('aria-label') || '').trim().toLowerCase() !== String(text).trim().toLowerCase()) target.setAttribute('aria-describedby', tip.id);
  let timer;
  const place = () => {
    const r = target.getBoundingClientRect(), t = tip.getBoundingClientRect(), x = window.scrollX, y = window.scrollY, gap = 8;
    const pos = { top: [r.top - t.height - gap, r.left + r.width / 2 - t.width / 2], bottom: [r.bottom + gap, r.left + r.width / 2 - t.width / 2],
      left: [r.top + r.height / 2 - t.height / 2, r.left - t.width - gap], right: [r.top + r.height / 2 - t.height / 2, r.right + gap] }[side];
    tip.style.top = `${pos[0] + y}px`; tip.style.left = `${Math.max(4, pos[1] + x)}px`;
  };
  const show = () => { clearTimeout(timer); timer = setTimeout(() => { document.body.append(tip); place(); }, delay); };
  const hide = () => { clearTimeout(timer); tip.remove(); };
  // Stay open while the pointer is over the target or the tooltip itself (WCAG 1.4.13), with a short grace period to move between them.
  const hideSoon = () => { clearTimeout(timer); timer = setTimeout(() => { if (document.activeElement !== target) tip.remove(); }, 120); };
  tip.addEventListener('mouseenter', () => clearTimeout(timer));
  tip.addEventListener('mouseleave', hideSoon);
  target.addEventListener('mouseenter', show); target.addEventListener('mouseleave', hideSoon);
  target.addEventListener('focus', show); target.addEventListener('blur', hide);
  target.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  return hide;
}
