import { Command, openCommand } from './command.js';
import { Button } from '../button/button.js';
import { showToast } from '../toast/toast.js';
export default {
  title: 'Components/Surfaces/Command',  tags: ['!autodocs'], parameters: { controls: { disable: true }, docs: { description: { component: 'A search box that jumps to any page or runs an action. Opens with Ctrl K (⌘ K on Mac). Arrow keys move, Enter runs, Esc closes. Use the description line to show where a page lives.' } } },
};
export const Default = { render: () => Command() };
export const Results = { render: () => { const c = Command(); c.search('vou'); return c; } };
export const NoResults = { name: 'No results', render: () => { const c = Command(); c.search('payroll'); return c; } };
export const Try = { name: 'Try it', render: () => { const b = Button({ label: 'Search  Ctrl K', variant: 'outline', startIcon: 'search' }); b.onclick = () => openCommand({ onSelect: (it) => showToast({ type: 'info', title: it.label, description: '' }) }); return b; } };
