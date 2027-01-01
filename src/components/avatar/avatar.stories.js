import { Avatar } from './avatar.js';
import photo from '../../stories/assets/avatar-sajal.jpg';
export default {
  title: 'Components/Content/Avatar', tags: ['!autodocs'], render: (args) => Avatar(args),
  argTypes: {
    src: { description: 'Photo URL. Shows Type Image; if it fails to load, the initials show instead.', control: 'text', table: { defaultValue: { summary: '' } } },
    name: { description: 'Person’s name: used for the initials and for screen readers. Empty with no photo shows the person icon.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'sm 24px · md 32px · lg 40px.', table: { defaultValue: { summary: 'md' } } },
  },
  args: { name: 'Sajal Karmakar', src: '', size: 'md' },
  parameters: { docs: { description: { component: 'Shows a person: their photo (Image), their initials when there is no photo (Initials), or a person icon when there is no name either (Icon).' } } },
};
export const Image = { args: { src: photo } };
export const Initials = {};
export const NoName = { name: 'Icon (no name)', args: { name: '' } };
export const BrokenImage = { name: 'Photo fails to load', tags: ['!dev'], args: { src: 'missing-photo.jpg' } };
export const Types = { tags: ['!dev'], parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:24px;align-items:center'; ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: 'Rahim Uddin', size: s }))); ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: '', size: s }))); ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: 'Sajal Karmakar', src: photo, size: s }))); return r; } };
export const Sizes = { parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:12px;align-items:center'; ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: 'Rahim Uddin', size: s }))); return r; } };
export const Group = { parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.className = 'o-avatar-group'; [['Sajal Karmakar', photo], ['Rahim Uddin'], ['Mitu Haque']].forEach(([n, src]) => r.append(Avatar({ name: n, src, size: 'sm' }))); return r; } };
