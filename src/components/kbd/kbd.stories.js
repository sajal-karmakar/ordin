import { Kbd } from './kbd.js';
export default {
  title: 'Components/Content/Kbd', tags: ['!autodocs'], render: (args) => Kbd(args), argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] } },
  args: { keys: 'Ctrl K', size: 'md' }, parameters: { docs: { description: { component: 'Shows a key or a keyboard shortcut, in menus, tooltips and the search box.' } } },
};
export const Shortcut = {};
export const Small = { args: { keys: 'Esc', size: 'sm' } };
