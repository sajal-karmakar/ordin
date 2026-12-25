import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Ordin Design System',
    brandUrl: './',
    colorPrimary: '#155dfc',
    colorSecondary: '#155dfc',
    fontBase: '"Geist", system-ui, sans-serif',
    appBorderRadius: 8,
    inputBorderRadius: 8,
  }),
});
