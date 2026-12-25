import '../src/styles/base.css';

/** Light / dark switch in the toolbar. It sets data-theme, the same switch apps use. */
export const globalTypes = {
  theme: {
    description: 'Colour mode',
    toolbar: { title: 'Theme', icon: 'mirror', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true },
  },
};
export const initialGlobals = { theme: 'light' };

export const decorators = [
  (story, context) => {
    const theme = context.globals.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('.docs-story').forEach((el) => el.setAttribute('data-theme', theme));
    return story();
  },
];

export default {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    backgrounds: { disable: true },
    options: { storySort: { order: ['Introduction', 'Get started', 'Foundations', ['Colours', 'Typography', 'Spacing & radius'], 'Components', 'Templates'] } },
  },
  tags: ['autodocs'],
};
