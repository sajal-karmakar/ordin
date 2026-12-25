import './tokens-table.css';
export default { title: 'Foundations/Typography', tags: ['!autodocs'] };
const styles = [
  ['heading/display', 'heading-display', 600], ['heading/h1', 'heading-h1', 600], ['heading/h2', 'heading-h2', 600], ['heading/h3', 'heading-h3', 500], ['heading/h4', 'heading-h4', 600],
  ['body/md', 'body-md', 400], ['body/sm', 'body-sm', 400], ['body/xs', 'body-xs', 400], ['label/md', 'label-md', 500], ['button/md', 'button-md', 500],
];
export const TypeScale = {
  name: 'Type scale',
  render: () => {
    const el = document.createElement('div');
    el.innerHTML = `<p class="tk-intro">Geist for everything. Sizes and line heights are tokens.</p><table class="tk-table"><thead><tr><th>Style</th><th>Sample</th><th>Size / line height</th></tr></thead><tbody>${styles.map(([n, v, w]) =>
      `<tr><td class="tk-name">${n}</td><td style="font-size:var(--${v}-size);line-height:var(--${v}-line-height);letter-spacing:var(--${v}-letter-spacing);font-weight:${w}">Journal voucher JV-0142</td><td class="tk-use">var(--${v}-size) / var(--${v}-line-height)</td></tr>`).join('')}</tbody></table>`;
    return el;
  },
};
