import { Sidebar } from './sidebar.js';
export default {
  title: 'Components/Navigation/Sidebar',
  render: (args) => { const w = document.createElement('div'); w.style.height = '640px'; w.append(Sidebar(args)); return w; },
  args: { brand: 'Kestrel', product: 'ERP', title: 'Accounts & Finance', activeModule: 1, search: true },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Main navigation. The rail on the left switches modules; the panel lists the pages in that module, with groups and expandable sections. The current page is highlighted.' } } },
};
export const Default = {};
export const Collapsed = { args: { collapsed: true }, parameters: { docs: { description: { story: 'The panel button hides the module navigation and leaves the rail. The same button at the bottom of the rail brings it back.' } } } };
