import { icon } from '../icons.js';
import './avatar.css';

/** Ordin Avatar. Shows a photo when src is given, otherwise the initials of name. Size: sm | md | lg */
export function Avatar({ name = 'Sajal Ahmed', src = '', size = 'md' } = {}) {
  const el = document.createElement('span');
  el.className = `o-avatar o-avatar--${size}${src ? ' o-avatar--image' : ''}`;
  const initials = name.split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  if (src) {
    const img = document.createElement('img'); img.alt = name; img.src = src;
    img.onerror = () => { img.remove(); el.innerHTML = icon('user'); };
    el.append(img);
  } else if (initials) { el.textContent = initials; el.setAttribute('role', 'img'); el.setAttribute('aria-label', name); }
  else el.innerHTML = icon('user');
  return el;
}
