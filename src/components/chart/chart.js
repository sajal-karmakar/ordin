import './chart.css';

const NS = 'http://www.w3.org/2000/svg';
const C = (i) => `var(--chart-${(i % 5) + 1})`;
/** Default value format: Bangladeshi grouping with a ৳ sign, short form on axes (৳ 88L, ৳ 1.2Cr). */
export const formatBDT = (v) => `৳ ${Math.round(v).toLocaleString('en-IN')}`;
export const shortBDT = (v) => (Math.abs(v) >= 1e7 ? `৳ ${+(v / 1e7).toFixed(1)}Cr` : Math.abs(v) >= 1e5 ? `৳ ${+(v / 1e5).toFixed(0)}L` : Math.abs(v) >= 1e3 ? `৳ ${+(v / 1e3).toFixed(0)}K` : `৳ ${v}`);
const niceMax = (m) => { if (m <= 0) return 1; const p = 10 ** Math.floor(Math.log10(m)); const f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };

/** Ordin Chart / Legend item. Shape: square | line. */
export function LegendItem({ label = 'Income', color = 0, shape = 'square' } = {}) {
  const el = document.createElement('li');
  el.className = 'o-legend__item';
  el.innerHTML = `<span class="o-legend__mark o-legend__mark--${shape}" style="background:${C(color)}" aria-hidden="true"></span>${label}`;
  return el;
}
export function Legend({ items = [], shape = 'square' } = {}) {
  const ul = document.createElement('ul'); ul.className = 'o-legend';
  items.forEach((label, i) => ul.append(LegendItem({ label, color: i, shape })));
  return ul;
}
/** Ordin Chart / Tooltip. rows: [{ name, value, color }]. */
export function ChartTooltip({ title = 'Nov 2026', rows = [{ name: 'Income', value: 8800000 }, { name: 'Expense', value: 6400000 }], format = formatBDT } = {}) {
  const el = document.createElement('div'); el.className = 'o-chart-tooltip';
  el.innerHTML = `<span class="o-chart-tooltip__title">${title}</span>${rows.map((r, i) => `<span class="o-chart-tooltip__row"><span class="o-chart-tooltip__dot" style="background:${C(r.color ?? i)}"></span><span class="o-chart-tooltip__name">${r.name}</span><span class="o-chart-tooltip__value">${format(r.value)}</span></span>`).join('')}`;
  return el;
}

const svg = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };

/** The shared frame of Bar, Line and Area charts: grid, axes, legend, tooltip and an accessible data table. */
function cartesian({ kind, labels, series, title, height, format, axisFormat, stacked, legend }) {
  const W = 600; const H = height; const pad = { t: 12, r: 12, b: 28, l: 56 };
  const iw = W - pad.l - pad.r; const ih = H - pad.t - pad.b;
  const totals = labels.map((_, i) => series.reduce((s, x) => s + x.values[i], 0));
  const max = niceMax(stacked ? Math.max(...totals) : Math.max(...series.flatMap((s) => s.values)));
  const y = (v) => pad.t + ih - (v / max) * ih;
  const step = iw / labels.length;
  const fig = document.createElement('figure'); fig.className = 'o-chart';
  if (title) fig.innerHTML = `<figcaption class="o-chart__title">${title}</figcaption>`;
  const box = document.createElement('div'); box.className = 'o-chart__plot';
  const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${title || 'Chart'}: ${series.map((x) => x.name).join(', ')} by ${labels[0]} to ${labels[labels.length - 1]}` });
  for (let k = 0; k <= 4; k++) {
    const v = (max / 4) * k; const yy = y(v);
    s.append(svg('line', { x1: pad.l, x2: W - pad.r, y1: yy, y2: yy, class: k ? 'o-chart__grid' : 'o-chart__axis' }));
    const t = svg('text', { x: pad.l - 8, y: yy + 4, 'text-anchor': 'end', class: 'o-chart__label' }); t.textContent = axisFormat(v); s.append(t);
  }
  labels.forEach((l, i) => { const t = svg('text', { x: pad.l + step * i + step / 2, y: H - 8, 'text-anchor': 'middle', class: 'o-chart__label' }); t.textContent = l; s.append(t); });
  const cx = (i) => pad.l + step * i + step / 2;
  if (kind === 'bar') {
    const groupW = Math.min(step * 0.6, stacked || series.length === 1 ? 32 : 18 * series.length);
    labels.forEach((_, i) => {
      let base = 0;
      series.forEach((ser, j) => {
        const v = ser.values[i]; const bw = stacked ? groupW : groupW / series.length;
        const x = stacked ? cx(i) - groupW / 2 : cx(i) - groupW / 2 + j * bw;
        const top = y(stacked ? base + v : v); const bottom = y(stacked ? base : 0);
        const last = !stacked || j === series.length - 1;
        const h = Math.max(0, bottom - top); const r = last ? Math.min(3, h) : 0; const w = stacked ? bw : bw - 2;
        s.append(svg('path', { d: `M${x},${bottom}V${top + r}q0,-${r} ${r},-${r}h${w - 2 * r}q${r},0 ${r},${r}V${bottom}Z`, style: `fill:${C(j)}`, class: 'o-chart__bar' }));
        base += v;
      });
    });
  } else {
    const cum = labels.map(() => 0);
    const layers = series.map((ser) => ser.values.map((v, i) => (stacked ? (cum[i] += v) : v)));
    layers.forEach((vals, j) => {
      const pts = vals.map((v, i) => `${cx(i)},${y(v)}`);
      if (kind === 'area') {
        const below = stacked && j ? layers[j - 1].map((v, i) => `${cx(i)},${y(v)}`).reverse() : [`${cx(vals.length - 1)},${y(0)}`, `${cx(0)},${y(0)}`];
        s.append(svg('polygon', { points: [...pts, ...below].join(' '), style: `fill:${C(j)}`, class: 'o-chart__area' }));
      }
      s.append(svg('polyline', { points: pts.join(' '), style: `stroke:${C(j)}`, class: 'o-chart__line' }));
    });
  }
  const hover = svg('line', { y1: pad.t, y2: pad.t + ih, class: 'o-chart__hover', visibility: 'hidden' }); s.append(hover);
  const dots = series.map((_, j) => { const c = svg('circle', { r: 4, style: `fill:${C(j)}`, class: 'o-chart__dot', visibility: 'hidden' }); s.append(c); return c; });
  box.append(s);
  const tip = document.createElement('div'); tip.className = 'o-chart__tip'; tip.hidden = true; box.append(tip);
  const show = (i) => {
    tip.replaceChildren(ChartTooltip({ title: labels[i], rows: series.map((x, j) => ({ name: x.name, value: x.values[i], color: j })), format }));
    tip.hidden = false;
    const px = (cx(i) / W) * box.clientWidth; tip.style.left = `${Math.min(px + 12, box.clientWidth - 210)}px`;
    if (kind !== 'bar') { hover.setAttribute('x1', cx(i)); hover.setAttribute('x2', cx(i)); hover.setAttribute('visibility', 'visible'); let c = 0; dots.forEach((d, j) => { c += series[j].values[i]; d.setAttribute('cx', cx(i)); d.setAttribute('cy', y(stacked ? c : series[j].values[i])); d.setAttribute('visibility', 'visible'); }); }
  };
  const hide = () => { tip.hidden = true; hover.setAttribute('visibility', 'hidden'); dots.forEach((d) => d.setAttribute('visibility', 'hidden')); };
  box.addEventListener('mousemove', (e) => { const r = s.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * W; const i = Math.floor((x - pad.l) / step); if (i >= 0 && i < labels.length) show(i); else hide(); });
  box.addEventListener('mouseleave', hide);
  fig.append(box);
  if (legend && series.length > 1) fig.append(Legend({ items: series.map((x) => x.name), shape: kind === 'line' ? 'line' : 'square' }));
  fig.append(dataTable(labels, series, format));
  return fig;
}
function dataTable(labels, series, format) {
  const t = document.createElement('table'); t.className = 'o-chart__data';
  t.innerHTML = `<thead><tr><th scope="col">Period</th>${series.map((s) => `<th scope="col">${s.name}</th>`).join('')}</tr></thead><tbody>${labels.map((l, i) => `<tr><th scope="row">${l}</th>${series.map((s) => `<td>${format(s.values[i])}</td>`).join('')}</tr>`).join('')}</tbody>`;
  return t;
}

const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const INCOME = { name: 'Income', values: [6200000, 7100000, 6600000, 7900000, 8800000, 8300000] };
const EXPENSE = { name: 'Expense', values: [5100000, 5400000, 5900000, 6100000, 6400000, 6000000] };

/** Ordin Bar chart. Type: simple | grouped | stacked. series: [{ name, values }]. */
export function BarChart({ type = 'simple', labels = MONTHS, series = type === 'simple' ? [INCOME] : [INCOME, EXPENSE], title = '', height = 240, format = formatBDT, axisFormat = shortBDT } = {}) {
  return cartesian({ kind: 'bar', labels, series, title, height, format, axisFormat, stacked: type === 'stacked', legend: true });
}
/** Ordin Line chart. Use for trends over time. */
export function LineChart({ labels = MONTHS, series = [INCOME, EXPENSE], title = '', height = 240, format = formatBDT, axisFormat = shortBDT } = {}) {
  return cartesian({ kind: 'line', labels, series, title, height, format, axisFormat, stacked: false, legend: true });
}
/** Ordin Area chart. Type: simple | stacked. Stacked shows parts of a total over time. */
export function AreaChart({ type = 'simple', labels = MONTHS, series = type === 'simple' ? [INCOME] : [INCOME, EXPENSE], title = '', height = 240, format = formatBDT, axisFormat = shortBDT } = {}) {
  return cartesian({ kind: 'area', labels, series, title, height, format, axisFormat, stacked: type === 'stacked', legend: true });
}

/** Ordin Donut chart. Legend: right | bottom. Keep to 5 slices or fewer; group the rest as "Other". */
export function DonutChart({ data = [{ name: 'Fabric', value: 4200000 }, { name: 'Trims', value: 1600000 }, { name: 'Wash', value: 1100000 }, { name: 'Print', value: 800000 }, { name: 'Other', value: 500000 }],
  centerLabel = 'Total cost', title = '', legend = 'right', format = formatBDT, centerFormat = shortBDT } = {}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const fig = document.createElement('figure'); fig.className = `o-chart o-donut o-donut--${legend}`;
  if (title) fig.innerHTML = `<figcaption class="o-chart__title">${title}</figcaption>`;
  const R = 70; const r = 48; const c = 80;
  const s = svg('svg', { viewBox: '0 0 160 160', role: 'img', 'aria-label': `${title || centerLabel}: ${data.map((d) => `${d.name} ${Math.round((d.value / total) * 100)}%`).join(', ')}` });
  let a = -Math.PI / 2;
  data.forEach((d, i) => {
    const sweep = (d.value / total) * Math.PI * 2; const b = a + sweep; const large = sweep > Math.PI ? 1 : 0;
    const p = (rad, ang) => `${c + rad * Math.cos(ang)},${c + rad * Math.sin(ang)}`;
    const seg = svg('path', { d: `M${p(R, a)}A${R},${R} 0 ${large} 1 ${p(R, b)}L${p(r, b)}A${r},${r} 0 ${large} 0 ${p(r, a)}Z`, style: `fill:${C(i)}`, class: 'o-donut__seg' });
    const tt = svg('title'); tt.textContent = `${d.name}: ${format(d.value)} (${Math.round((d.value / total) * 100)}%)`; seg.append(tt); s.append(seg);
    a = b;
  });
  const t1 = svg('text', { x: c, y: c - 4, 'text-anchor': 'middle', class: 'o-donut__label' }); t1.textContent = centerLabel;
  const t2 = svg('text', { x: c, y: c + 16, 'text-anchor': 'middle', class: 'o-donut__value' }); t2.textContent = centerFormat(total);
  s.append(t1, t2);
  const body = document.createElement('div'); body.className = 'o-donut__body'; body.append(s);
  const ul = document.createElement('ul'); ul.className = 'o-legend o-legend--list';
  data.forEach((d, i) => { const li = LegendItem({ label: d.name, color: i }); li.insertAdjacentHTML('beforeend', `<span class="o-legend__value">${Math.round((d.value / total) * 100)}%</span>`); ul.append(li); });
  body.append(ul); fig.append(body);
  return fig;
}
