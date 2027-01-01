import { Avatar } from './avatar.js';
// Sample photo for the docs (an illustration, not a real person).
const photo = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ec5f8"/><stop offset="1" stop-color="#dbeafe"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/><circle cx="40" cy="31" r="14" fill="#c68642"/><path d="M26 27c0-10 7-15 14-15s14 5 14 15c-4-5-9-6-14-6s-10 1-14 6z" fill="#2b1d14"/><path d="M12 80c2-17 14-26 28-26s26 9 28 26z" fill="#f1f5f9"/><path d="M34 54l6 8 6-8" fill="none" stroke="#cbd5e1" stroke-width="2"/></svg>');
export default {
  title: 'Components/Content/Avatar', tags: ['!autodocs'], render: (args) => Avatar(args),
  argTypes: {
    src: { description: 'Photo URL. Shows Type Image; if it fails to load, the initials show instead.', control: 'text', table: { defaultValue: { summary: '' } } },
    name: { description: 'Person’s name: used for the initials and for screen readers. Empty with no photo shows the person icon.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'sm 24px · md 32px · lg 40px.', table: { defaultValue: { summary: 'md' } } },
  },
  args: { name: 'Sajal Ahmed', src: '', size: 'md' },
  parameters: { docs: { description: { component: 'Shows a person: their photo (Image), their initials when there is no photo (Initials), or a person icon when there is no name either (Icon).' } } },
};
export const Image = { args: { src: photo } };
export const Initials = {};
export const NoName = { name: 'Icon (no name)', args: { name: '' } };
export const BrokenImage = { name: 'Photo fails to load', tags: ['!dev'], args: { src: 'missing-photo.jpg' } };
export const Types = { tags: ['!dev'], parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:24px;align-items:center'; ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: 'Rahim Uddin', size: s }))); ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: '', size: s }))); ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: 'Rahim Uddin', src: photo, size: s }))); return r; } };
export const Sizes = { parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:12px;align-items:center'; ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: 'Rahim Uddin', size: s }))); return r; } };
export const Group = { parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.className = 'o-avatar-group'; [['Sajal Ahmed', photo], ['Rahim Uddin'], ['Mitu Haque']].forEach(([n, src]) => r.append(Avatar({ name: n, src, size: 'sm' }))); return r; } };
