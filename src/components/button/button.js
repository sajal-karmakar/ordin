import { icon } from '../icons.js';
import './button.css';

/** Ordin Button. Variant: primary | secondary | outline | ghost | destructive | destructive-subtle | link */
export function Button({ label = 'Button', variant = 'primary', startIcon = '', endIcon = '', disabled = false, loading = false } = {}) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `o-btn o-btn--${variant}${loading ? ' o-btn--loading' : ''}`;
  el.disabled = disabled;
  if (loading) el.setAttribute('aria-busy', 'true');
  const start = loading ? '<span class="o-spinner" aria-hidden="true"></span>' : startIcon ? icon(startIcon) : '';
  el.innerHTML = `${start}<span>${label}</span>${endIcon && !loading ? icon(endIcon) : ''}`;
  return el;
}
