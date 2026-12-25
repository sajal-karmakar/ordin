import { icon } from '../icons.js';
import './badge.css';

/** Ordin Badge. Variant: solid | subtle | outline. Tone: neutral | info | success | warning | error. Size: sm | md */
export function Badge({ label = 'Badge', variant = 'subtle', tone = 'neutral', size = 'sm', dot = false, iconName = '' } = {}) {
  const el = document.createElement('span');
  el.className = `o-badge o-badge--${variant} o-badge--${tone}${size === 'md' ? ' o-badge--md' : ''}`;
  el.innerHTML = `${dot ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ''}${iconName ? icon(iconName) : ''}<span>${label}</span>`;
  return el;
}
