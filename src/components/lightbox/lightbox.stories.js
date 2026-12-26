import { Lightbox, openLightbox } from './lightbox.js';
import { ThumbnailGroup } from '../image-thumbnail/image-thumbnail.js';
const imgs = [['Front', 'front-view.svg', '1.2 MB'], ['Back', 'back-view.svg', '1.1 MB'], ['Detail', 'collar-detail.svg', '840 KB']].map(([n, f, s], i) => ({ src: new URL(`../../stories/assets/swatch-${i + 1}.svg`, import.meta.url).href, alt: `${n} view of the sample`, name: n, details: `${f} · ${s}` }));
export default {
  title: 'Components/Surfaces/Lightbox',  tags: ['!autodocs'], parameters: { controls: { disable: true }, docs: { description: { component: 'Shows images at full size, like fabric swatches or sample photos. With more than one image it becomes a gallery: arrows and the ← → keys move between them, and the counter shows where you are. Esc closes.' } } },
};
export const Single = { render: () => Lightbox({ images: imgs.slice(0, 1), title: 'Fabric swatch' }) };
export const Gallery = { render: () => Lightbox({ images: imgs, title: 'Sample photos' }) };
export const Try = { name: 'Try it', render: () => ThumbnailGroup({ images: imgs, onOpen: (i) => openLightbox({ images: imgs, index: i, title: 'Sample photos' }) }) };
