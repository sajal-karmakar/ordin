import { DescriptionList } from './description-list.js';
export default {
  title: 'Components/Content/Description list', tags: ['!autodocs'], render: (args) => DescriptionList(args),
  argTypes: { columns: { control: 'inline-radio', options: [1, 2, 3, 4] }, orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] }, size: { control: 'inline-radio', options: ['md', 'sm'] } },
  args: { columns: 1, orientation: 'horizontal', size: 'md' },
  parameters: { docs: { description: { component: 'Shows a record\'s details as label and value pairs, for preview pages and side panels. Amounts use tabular digits.' } } },
};
export const OneColumn = { name: 'One column', render: (args) => { const d = DescriptionList(args); d.style.maxWidth = '480px'; return d; } };
export const TwoColumns = { name: 'Two columns', args: { columns: 2, orientation: 'vertical' } };
