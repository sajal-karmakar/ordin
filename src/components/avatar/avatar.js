import { icon } from '../icons.js';
import './avatar.css';

/**
 * Ordin Avatar — matches Figma "Avatar" Type × Size.
 * Type Image: src is given → the photo. If it fails to load, it falls back to Initials.
 * Type Initials: no photo → initials of name. Type Icon: no photo and no name → person icon.
 * Size: sm 24 | md 32 | lg 40.
 */
export function Avatar({ name = 'Sajal Ahmed', src = '', size = 'md' } = {}) {
  const el = document.createElement('span');
  const initials = name.split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const fallback = () => {
    el.innerHTML = '';
    el.className = `o-avatar o-avatar--${size}${initials ? '' : ' o-avatar--icon'}`;
    if (initials) el.textContent = initials; else el.innerHTML = icon('user');
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', name || 'User');
  };
  if (src) {
    el.className = `o-avatar o-avatar--${size} o-avatar--image`;
    const img = document.createElement('img'); img.alt = name || 'User'; img.src = src;
    img.onerror = fallback;
    el.append(img);
  } else fallback();
  return el;
}
