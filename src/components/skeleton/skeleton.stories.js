import { Skeleton } from './skeleton.js';
export default {
  title: 'Components/Feedback/Skeleton',  tags: ['!autodocs'], render: (args) => Skeleton(args), argTypes: { shape: { control: 'inline-radio', options: ['line', 'title', 'circle', 'block'] } },
  args: { shape: 'line', width: '240px' }, parameters: { docs: { description: { component: 'A grey placeholder shaped like the content that is loading. Use it when you know the layout; use Spinner when you don\'t.' } } },
};
export const Line = {};
export const LoadingCard = { name: 'Loading card', parameters: { controls: { disable: true } }, render: () => {
  const c = document.createElement('div'); c.style.cssText = 'display:grid;gap:10px;width:360px;padding:24px;border:1px solid var(--border-base-default);border-radius:var(--radius-overlay);background:var(--background-layer-surface)';
  const top = document.createElement('div'); top.style.cssText = 'display:flex;gap:12px;align-items:center'; top.append(Skeleton({ shape: 'circle' }), Skeleton({ shape: 'title', width: '50%' }));
  c.append(top, Skeleton({ width: '100%' }), Skeleton({ width: '90%' }), Skeleton({ shape: 'block', width: '100%' })); return c; } };
