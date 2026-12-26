import { Sidebar } from './sidebar.js';
export default {
  title: 'Components/Navigation/Sidebar',
  render: (args) => { const w = document.createElement('div'); w.style.height = '640px'; w.append(Sidebar(args)); return w; },
  tags: ['!autodocs'],
  argTypes: {
    brand: { description: 'Product name in the logo bar. Its first letter is the mark.' },
    product: { description: 'Second word in the logo, in a lighter colour.' },
    modules: { description: 'Rail items: [icon, label] pairs, one per module.', control: 'object' },
    activeModule: { description: 'Index of the current module in the rail.' },
    title: { description: 'Name of the current module, at the top of the panel.' },
    nav: { description: 'Panel items: { label }, { label, items: [{ label, count, current }], open }, or { group, open }. A group owns the items after it.', control: 'object' },
    search: { description: 'Show the “Search menu” field.' },
    collapsed: { description: 'Start with only the rail showing.' },
    onToggle: { description: 'Called with true/false when the panel is collapsed or expanded.', control: false },
  },
  args: { brand: 'Kestrel', product: 'ERP', title: 'Accounts & Finance', activeModule: 1, search: true },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Main navigation. The rail on the left switches modules; the panel lists the pages in that module, with groups and expandable sections. The current page is highlighted.' } } },
};
export const Default = {};
export const Collapsed = { args: { collapsed: true }, parameters: { docs: { description: { story: 'The panel button hides the module navigation and leaves the rail. The same button at the bottom of the rail brings it back.' } } } };
