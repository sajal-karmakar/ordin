# Ordin Design System

![The Ordin Storybook: a Journal vouchers screen built only from Ordin components](docs/storybook.jpg)

**Storybook:** [sajal-karmakar.github.io/ordin](https://sajal-karmakar.github.io/ordin/)

The design system for ERP and enterprise software, in code. Design tokens and HTML/CSS components that match the Ordin Figma library, documented in Storybook. Light and dark mode come from the same components.

## What's inside

| Folder | What it is |
| --- | --- |
| `tokens/` | The source of truth: design tokens exported from Figma, in the W3C design-token JSON format |
| `scripts/build-tokens.mjs` | Turns the tokens into CSS variables (`dist/tokens.css`) |
| `scripts/figma-export.js` | Re-exports the tokens from the Figma file |
| `src/components/` | Components: Button, Input, Textarea, Number input, Select, Combobox, Date picker, Checkbox, Radio group, Switch, File upload, Fieldset, Badge, Avatar, Kbd, Image thumbnail, Card, Stat, Description list, Table, Pagination, Alert, Toast, Tooltip, Progress bar, Spinner, Skeleton, Empty state, Dialog, Alert dialog, Sheet, Menu, Option list, Stepper, Timeline, Command, Notification panel, Lightbox, Scroll area, Chart (bar, line, area, donut), Breadcrumb, Tabs, Page header, Sidebar, Header. A full Journal vouchers screen under Templates. Each has its CSS, a JS function and its Storybook stories |
| `src/stories/` | Docs: introduction, colours, typography, spacing |
| `.github/workflows/` | Publishes Storybook to GitHub Pages on every push |

## Token tiers

1. **Primitive** (`tokens/01-primitive.json`): raw colour scales, like `--blue-600`.
2. **Brand** (`02-brand.json`): the brand scale. Point it at another scale to rebrand.
3. **Semantic** (`03-semantic.light.json`, `03-semantic.dark.json`): colours by purpose, like `--text-base-primary`.
4. **Component** (`04-component.json`): each component part, like `--button-primary-background-default`.

Plus typescale (`06`) and sizing, spacing and radius (`07`).

Names have three parts: **element / group / role**. `text/status/error` says what it colours and why.

## Run it

```bash
npm install
npm run storybook        # opens Storybook at http://localhost:6006
npm run build-storybook  # builds the static site into storybook-static/
npm run tokens           # rebuilds dist/tokens.css only
npm run build            # builds dist/ordin.js and dist/ordin.css; run it before you push
```

## Use Ordin in a project

The full guide is the **Get started** page in Storybook. In short:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sajal-karmakar/ordin@main/dist/ordin.css">
<script type="module">
  import { Button } from 'https://cdn.jsdelivr.net/gh/sajal-karmakar/ordin@main/dist/ordin.js';
</script>
```

Or `npm install github:sajal-karmakar/ordin`.

## Use only the tokens

```html
<link rel="stylesheet" href="dist/tokens.css">
<html data-theme="dark">  <!-- leave it out, or use "light", for light mode -->
```

```css
.card {
  background: var(--background-layer-surface);
  border: 1px solid var(--border-base-default);
  color: var(--text-base-primary);
}
```

## Update tokens from Figma

1. Change the variable in the Ordin Figma file.
2. In Figma, run `scripts/figma-export.js` in the plugin console, and paste the JSON it prints into the matching file in `tokens/`.
3. Commit and push. GitHub builds Storybook again and publishes it.

Figma only lets outside tools read variables automatically on its Enterprise plan. Without it, step 2 is a manual copy, or you can use the free Tokens Studio plugin to push token changes to this repo.

## Publish on GitHub Pages

Push this folder to a GitHub repository, then go to **Settings > Pages** and set **Source** to **GitHub Actions**. Every push to `main` publishes Storybook.

## Not yet in code

The Figma library has 83 components. This repo has 46 of them so far (Button, Input, Textarea, Number input, Select, Combobox, Date picker, Checkbox, Radio group, Switch, File upload, Fieldset, Badge, Avatar, Kbd, Image thumbnail, Card, Stat, Description list, Table, Pagination, Alert, Toast, Tooltip, Progress bar, Spinner, Skeleton, Empty state, Dialog, Alert dialog, Sheet, Menu, Option list, Stepper, Timeline, Command, Notification panel, Lightbox, Scroll area, Chart (bar, line, area, donut), Breadcrumb, Tabs, Page header, Sidebar, Header), with their component tokens. The rest of the 646 Figma variables (component tokens for other components) are added as each component is built.
