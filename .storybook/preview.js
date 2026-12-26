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
    // Story view: the whole page follows the theme.
    if (context.viewMode !== 'docs') {
      document.documentElement.setAttribute('data-theme', theme);
      return story();
    }
    // Docs view: the docs text stays light so it is always readable;
    // only each example canvas switches to the chosen theme.
    document.documentElement.setAttribute('data-theme', 'light');
    const out = story();
    const wrap = document.createElement('div');
    wrap.setAttribute('data-theme', theme);
    wrap.style.color = 'var(--text-base-primary)';
    if (out instanceof Node) wrap.append(out); else wrap.innerHTML = out;
    requestAnimationFrame(() => {
      const canvas = wrap.closest('.docs-story');
      if (!canvas) return;
      canvas.setAttribute('data-theme', theme);
      canvas.style.background = theme === 'dark' ? 'var(--background-layer-page)' : '';
    });
    return wrap;
  },
];

export default {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    backgrounds: { disable: true },
    options: { storySort: { order: ['Introduction', 'Get started', 'Foundations', ['Tokens', 'Colours', 'Typography', 'Spacing & radius'], 'Components', ['Inputs', ['Button', 'Checkbox', 'Checkbox group', 'Combobox', 'Fieldset', 'Input', 'Number input', 'Radio group', 'Switch', 'Textarea'], 'Pickers', ['File upload', 'Menu', 'Option list', 'Select'], 'Date & time', ['Date picker'], 'Navigation', ['Breadcrumb', 'Header', 'Pagination', 'Sidebar', 'Stepper', 'Tabs'], 'Content', ['Avatar', 'Badge', 'Card', 'Description list', 'Empty state', 'Image thumbnail', 'Kbd', 'Timeline'], 'Data', ['Chart', 'Table'], 'Surfaces', ['Alert dialog', 'Command', 'Dialog', 'Lightbox', 'Notification panel', 'Sheet', 'Tooltip'], 'Feedback', ['Alert', 'Progress bar', 'Skeleton', 'Spinner', 'Toast'], 'Layout', ['Page header'], 'Utilities', ['Scroll area']], 'Templates'] } },
  },
  tags: ['autodocs'],
};
