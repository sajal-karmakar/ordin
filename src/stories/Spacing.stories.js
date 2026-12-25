import tokens from '../../dist/tokens.json';
import './tokens-table.css';
export default { title: 'Foundations/Spacing & radius', tags: ['!autodocs'] };
export const SpacingAndRadius = {
  name: 'Spacing & radius',
  render: () => {
    const sp = tokens.sizing.filter((t) => t.name.startsWith('spacing/') && t.value > 0 && t.value <= 96);
    const rd = tokens.semanticLight.filter((t) => t.name.startsWith('radius/'));
    const el = document.createElement('div');
    el.innerHTML = `<section class="tk-group"><h3>Spacing</h3><p>Gaps and padding.</p><table class="tk-table"><tbody>${sp.map((t) =>
      `<tr><td class="tk-name">${t.name}</td><td class="tk-use">${t.value}px</td><td><div style="height:12px;width:var(${t.css});background:var(--background-brand-default);border-radius:2px"></div></td></tr>`).join('')}</tbody></table></section>
      <section class="tk-group"><h3>Radius</h3><p>Corner radius by purpose.</p><div class="tk-scale">${rd.map((t) =>
      `<div class="tk-chip"><div class="tk-sw" style="border-radius:var(${t.css});background:var(--background-brand-subtle);border-color:var(--border-brand-default)"></div><strong>${t.name}</strong></div>`).join('')}</div></section>`;
    return el;
  },
};
