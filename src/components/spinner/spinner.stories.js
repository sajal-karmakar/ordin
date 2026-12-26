import { Spinner } from './spinner.js';
export default {
  title: 'Components/Feedback/Spinner',  tags: ['!autodocs'], render: (args) => Spinner(args),
  argTypes: { size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] }, tone: { control: 'inline-radio', options: ['brand', 'neutral', 'on-color'] } },
  args: { size: 'md', tone: 'brand', label: 'Loading' }, parameters: { docs: { description: { component: 'Shows that something is loading, for a short wait. For long tasks with known progress, use Progress bar.' } } },
};
export const Default = {};
export const Sizes = { parameters: { controls: { disable: true } }, render: () => { const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:16px;align-items:center'; ['xs', 'sm', 'md', 'lg'].forEach((s) => r.append(Spinner({ size: s }))); r.append(Spinner({ size: 'md', tone: 'neutral' })); return r; } };
