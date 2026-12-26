import { ImageThumbnail, ThumbnailGroup } from './image-thumbnail.js';
const imgs = [1, 2, 3, 4, 5, 6, 7].map((i) => ({ src: new URL(`../../stories/assets/swatch-${i}.svg`, import.meta.url).href, alt: `Fabric swatch ${i}` }));
export default {
  title: 'Components/Content/Image thumbnail', tags: ['!autodocs'], render: (args) => ImageThumbnail({ ...args, src: imgs[0].src }),
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, type: { control: 'inline-radio', options: ['image', 'count', 'empty'] } },
  args: { size: 'md', type: 'image', count: 3, selected: false },
  parameters: { docs: { description: { component: 'A small square preview of an image, like a fabric swatch in a table row. Use a +N count when more images don\'t fit, and Empty when there is no image yet.' } } },
};
export const Default = {};
export const Sizes = { render: () => { const w = document.createElement('div'); w.className = 'o-thumb-group'; w.style.alignItems = 'center'; ['sm', 'md', 'lg'].forEach((s) => w.append(ImageThumbnail({ size: s, src: imgs[1].src }))); return w; } };
export const Types = { render: () => { const w = document.createElement('div'); w.className = 'o-thumb-group'; w.append(ImageThumbnail({ src: imgs[2].src }), ImageThumbnail({ type: 'count', count: 3 }), ImageThumbnail({ type: 'empty' }), ImageThumbnail({ src: imgs[3].src, selected: true, onClick: () => {} })); return w; } };
export const Group = { render: () => ThumbnailGroup({ images: imgs, max: 4, onOpen: () => {} }) };
