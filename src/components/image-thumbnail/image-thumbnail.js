import { icon } from '../icons.js';
import './image-thumbnail.css';

/**
 * Ordin Image thumbnail. Size: sm (32) | md (48) | lg (72). Type: image | count | empty. State: default | selected.
 * Count shows "+N" for images that don't fit. Pass onClick to make it a button (e.g. to open a Lightbox).
 */
export function ImageThumbnail({ size = 'md', type = 'image', src = '', alt = 'Fabric swatch', count = 3, selected = false, onClick } = {}) {
  const el = document.createElement(onClick ? 'button' : 'span');
  el.className = `o-thumb o-thumb--${size} o-thumb--${type}${selected ? ' is-selected' : ''}`;
  if (onClick) { el.type = 'button'; el.addEventListener('click', onClick); el.setAttribute('aria-pressed', String(selected)); }
  if (type === 'image') el.innerHTML = `<img src="${src}" alt="${alt}" loading="lazy">`;
  else if (type === 'count') { el.innerHTML = `<span>+${count}</span>`; el.setAttribute('aria-label', `${count} more images`); }
  else { el.innerHTML = icon('image'); el.setAttribute('aria-label', 'No image'); if (!onClick) el.setAttribute('role', 'img'); }
  return el;
}

/** A row of thumbnails that shows max items and a +N count for the rest. */
export function ThumbnailGroup({ images = [], max = 4, size = 'md', onOpen } = {}) {
  const el = document.createElement('div');
  el.className = 'o-thumb-group';
  images.slice(0, max).forEach((img, i) => el.append(ImageThumbnail({ size, src: img.src, alt: img.alt, onClick: onOpen ? () => onOpen(i) : undefined })));
  if (images.length > max) el.append(ImageThumbnail({ size, type: 'count', count: images.length - max, onClick: onOpen ? () => onOpen(max) : undefined }));
  return el;
}
