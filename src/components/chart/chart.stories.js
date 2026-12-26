import { BarChart, LineChart, AreaChart, DonutChart, Legend, ChartTooltip } from './chart.js';
export default {
  title: 'Components/Data/Chart', tags: ['!autodocs'],
  parameters: { controls: { disable: true }, docs: { description: { component: 'Bar for comparing amounts, Line for trends, Area for totals over time, Donut for parts of a whole (5 slices or fewer). Colours come from chart/1–5, which change for dark mode. Each chart has a hidden data table so screen readers get the numbers. Values show as ৳ with Bangladeshi grouping.' } } },
};
export const BarSimple = { name: 'Bar / Simple', render: () => BarChart({ title: 'Income by month' }) };
export const BarGrouped = { name: 'Bar / Grouped', render: () => BarChart({ type: 'grouped', title: 'Income and expense' }) };
export const BarStacked = { name: 'Bar / Stacked', render: () => BarChart({ type: 'stacked', title: 'Cost by month' }) };
export const Line = { name: 'Line', render: () => LineChart({ title: 'Income and expense' }) };
export const AreaSimple = { name: 'Area / Simple', render: () => AreaChart({ title: 'Income' }) };
export const AreaStacked = { name: 'Area / Stacked', render: () => AreaChart({ type: 'stacked', title: 'Income and expense' }) };
export const DonutRight = { name: 'Donut / Legend right', render: () => DonutChart({ title: 'Cost by type' }) };
export const DonutBottom = { name: 'Donut / Legend bottom', render: () => DonutChart({ title: 'Cost by type', legend: 'bottom' }) };
export const Parts = { render: () => { const w = document.createElement('div'); w.style.cssText = 'display:flex;gap:32px;align-items:flex-start;font-family:var(--font-family-sans)'; w.append(ChartTooltip(), Legend({ items: ['Income', 'Expense', 'Tax', 'Freight', 'Other'] }), Legend({ items: ['Income', 'Expense'], shape: 'line' })); return w; } };
