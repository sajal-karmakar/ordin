import { icon } from '../icons.js';
import { addTooltip } from '../tooltip/tooltip.js';
import './field-info.css';

/**
 * Ordin field "Show info": a 16px info icon after the label (after the optional mark), gap 4px.
 * Hover, focus or tap shows the text in a Tooltip. Use it for a short hint people may need, not for rules they must follow (use helper text).
 */
export function infoButton(text, name = '') {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'o-field__info';
  b.setAttribute('aria-label', name ? `About ${name}` : 'More information');
  b.innerHTML = icon('info');
  b.addEventListener('click', (e) => { e.preventDefault(); b.focus(); });
  addTooltip(b, { text, delay: 0 });
  return b;
}

/** Adds the info icon to a field (label) or group (legend). */
export function addFieldInfo(root, text) {
  if (!text) return root;
  const lab = root.querySelector('.o-field__label, legend');
  if (!lab) return root;
  const first = lab.firstChild;
  const name = (first?.textContent || '').trim();
  const b = infoButton(text, name);
  if (lab.tagName === 'LEGEND') {
    // Keep the group's name clean: name it by the label text, not the button inside the legend.
    const span = document.createElement('span'); span.id = `${root.id || 'o-grp'}-${Math.random().toString(36).slice(2, 8)}-name`;
    span.textContent = first.textContent; first.replaceWith(span);
    root.setAttribute('aria-labelledby', span.id);
    lab.append(b);
  } else {
    // A button inside <label> would become part of the field's name, so it sits next to the label.
    const row = document.createElement('div'); row.className = 'o-field__label-row';
    lab.before(row); row.append(lab, b);
  }
  return root;
}
