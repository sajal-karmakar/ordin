import { Avatar } from './avatar.js';
export default {
  title: 'Components/Content/Avatar', tags: ['!autodocs'], render: (args) => Avatar(args),
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  args: { name: 'Sajal Ahmed', src: '', size: 'md' },
  parameters: { docs: { description: { component: 'Shows a person: their photo, or their initials when there is no photo.' } } },
};
export const Initials = {};
export const NoName = { name: 'No name', args: { name: '' } };
export const Sizes = { parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:12px;align-items:center'; ['sm', 'md', 'lg'].forEach((s) => r.append(Avatar({ name: 'Rahim Uddin', size: s }))); return r; } };
export const Group = { parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.className = 'o-avatar-group'; ['Sajal Ahmed', 'Rahim Uddin', 'Mitu Haque'].forEach((n) => r.append(Avatar({ name: n, size: 'sm' }))); return r; } };
