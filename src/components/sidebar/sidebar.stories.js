import { Sidebar } from './sidebar.js';
export default {
  title: 'Components/Sidebar',
  render: (args) => { const w = document.createElement('div'); w.style.height = '640px'; w.append(Sidebar(args)); return w; },
  args: { brand: 'Kestrel', product: 'ERP', title: 'Accounts & Finance', activeModule: 1 },
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Main navigation. The rail on the left switches modules; the panel lists the pages in that module, with groups and expandable sections. The current page is highlighted.' } } },
};
export const Default = {};
