// Builds dist/tokens.css (CSS variables, light + dark) and dist/tokens.json from tokens/*.json.
// Run: npm run tokens
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';

const dir = new URL('../tokens/', import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, dir), 'utf8'));

// Turn a nested token tree into a flat list: { path: ['text','base','primary'], token }
function flatten(tree, path = [], out = []) {
  for (const [key, node] of Object.entries(tree)) {
    if (node && typeof node === 'object' && '$value' in node) out.push({ path: [...path, key], ...node });
    else if (node && typeof node === 'object') flatten(node, [...path, key], out);
  }
  return out;
}

// "Neutral.950" -> "--neutral-950"
const cssName = (path) => '--' + path.join('-').toLowerCase().replace(/[^a-z0-9-]+/g, '-');

const PX = /^(sizing|spacing|radius|border-width|size|layout)$|(size|line-height|letter-spacing|max-height)$/;
function cssValue(t) {
  const v = t.$value;
  if (t.$type === 'shadow') return v.map((x) => `${x.offsetX}px ${x.offsetY}px ${x.blur}px ${x.spread}px ${cssValue({ $value: x.color, path: [] })}`).join(', ');
  if (typeof v === 'string' && v.startsWith('{')) return `var(${cssName(v.slice(1, -1).split('.'))})`;
  if (t.$type === 'fontFamily') return `"${v}", system-ui, sans-serif`;
  if (t.path[0] === 'opacity') return String(v / 100);
  if (typeof v === 'number' && (PX.test(t.path[0]) || PX.test(t.path.at(-1)))) return `${v}px`;
  return String(v);
}

const groups = {
  primitive: flatten(read('01-primitive.json')),
  brand: flatten(read('02-brand.json')),
  sizing: flatten(read('07-sizing-spacing.json')),
  typescale: flatten(read('06-typescale.json')),
  semanticLight: flatten(read('03-semantic.light.json')),
  semanticDark: flatten(read('03-semantic.dark.json')),
  component: flatten(read('04-component.json')),
  effects: flatten(read('08-effects.json')),
};

const block = (list) => list.map((t) => `  ${cssName(t.path)}: ${cssValue(t)};`).join('\n');
const css = `/* Ordin design tokens. Generated from tokens/*.json by scripts/build-tokens.mjs. Do not edit by hand. */

:root {
  /* 01 Primitive */
${block(groups.primitive)}

  /* 02 Brand: point these at another scale to rebrand */
${block(groups.brand)}

  /* 07 Sizing & spacing */
${block(groups.sizing)}

  /* 06 Typescale */
${block(groups.typescale)}
}

/* 03 Semantic: Light (default) */
:root, [data-theme="light"] {
  color-scheme: light;
${block(groups.semanticLight)}
}

/* 03 Semantic: Dark */
[data-theme="dark"] {
  color-scheme: dark;
${block(groups.semanticDark)}
}

/* 04 Component: repeated on [data-theme] so a themed section inside a page resolves its own colours */
:root, [data-theme="light"], [data-theme="dark"] {
${block(groups.component)}
}

/* 08 Effects: shadows and focus rings (colours follow light / dark) */
:root, [data-theme="light"], [data-theme="dark"] {
${block(groups.effects)}
}
`;

// A plain list for docs: name, css variable, light/dark reference, description
const docs = Object.fromEntries(Object.entries(groups).map(([k, list]) => [k, list.map((t) => ({
  name: t.path.join('/'), css: cssName(t.path), value: t.$value, type: t.$type, description: t.$description || '',
}))]));

mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('../dist/tokens.css', import.meta.url), css);
writeFileSync(new URL('../dist/tokens.json', import.meta.url), JSON.stringify(docs, null, 2));
const count = Object.values(groups).reduce((n, l) => n + l.length, 0) - groups.semanticDark.length;
console.log(`Built dist/tokens.css with ${count} tokens (semantic in light + dark).`);
