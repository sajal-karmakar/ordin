import { Timeline } from './timeline.js';
export default {
  title: 'Components/Content/Timeline', tags: ['!autodocs'], render: (args) => Timeline(args),
  parameters: { controls: { disable: true }, docs: { description: { component: 'A record\'s history, newest first: who did what, and when. Use Stepper to show progress through fixed steps.' } } },
};
export const Default = {};
