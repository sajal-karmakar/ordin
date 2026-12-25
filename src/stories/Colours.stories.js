import tokens from '../../dist/tokens.json';
import './tokens-table.css';

export default { title: 'Foundations/Colours', tags: ['!autodocs'], parameters: { layout: 'padded' } };

const groups = [
  ['text', 'Text', 'For words on the interface.'],
  ['icon', 'Icon', 'For icons.'],
  ['border', 'Border', 'For borders and dividers.'],
  ['background', 'Background', 'For surfaces and fills that sit behind content.'],
  ['effect', 'Effect', 'For shadows and focus rings.'],
  ['chart', 'Chart', 'For data series in charts. Use them in order, 1 to 5.'],
];
const ref = (v) => v.replace(/[{}]/g, '').replace('.', '/');
const dark = Object.fromEntries(tokens.semanticDark.map((t) => [t.name, t.value]));

export const ColourTokens = {
  name: 'Colour tokens',
  render: () => {
    const el = document.createElement('div');
    const colour = tokens.semanticLight.filter((t) => t.type === 'color');
    el.innerHTML = `<p class="tk-intro">Colour tokens name a colour by how it is used, not how it looks. Each one points to a different primitive in Light and Dark mode, so one design works in both.</p>` +
      groups.map(([g, title, intro]) => {
        const rows = colour.filter((t) => t.name.split('/')[0] === g).map((t) => `<tr>
          <td class="tk-name">${t.name}</td><td class="tk-use">${t.description}</td>
          <td data-theme="light"><div class="tk-cell"><span class="tk-sw" style="background:var(${t.css})"></span>${ref(t.value)}</div></td>
          <td data-theme="dark" class="tk-dark"><div class="tk-cell"><span class="tk-sw" style="background:var(${t.css})"></span>${ref(dark[t.name])}</div></td></tr>`).join('');
        return `<section class="tk-group"><h3>${title}</h3><p>${intro}</p><table class="tk-table"><thead><tr><th>Token</th><th>Usage</th><th>Light mode</th><th class="tk-dark" data-theme="dark">Dark mode</th></tr></thead><tbody>${rows}</tbody></table></section>`;
      }).join('');
    return el;
  },
};

export const PrimitiveColours = {
  name: 'Primitive colours',
  render: () => {
    const el = document.createElement('div');
    const fams = {};
    for (const t of tokens.primitive.filter((t) => t.type === 'color')) (fams[t.name.includes('/') ? t.name.split('/')[0] : 'Base'] ??= []).push(t);
    el.innerHTML = `<p class="tk-intro">The raw colour scales. Colour tokens point to these, so don't use them directly in designs.</p>` +
      Object.entries(fams).map(([f, list]) => `<section class="tk-group"><h3>${f}</h3><div class="tk-scale">${list.map((t) =>
        `<div class="tk-chip"><div class="tk-sw" style="background:var(${t.css})"></div><strong>${t.name.split('/').pop()}</strong><br>${t.value}</div>`).join('')}</div></section>`).join('');
    return el;
  },
};
