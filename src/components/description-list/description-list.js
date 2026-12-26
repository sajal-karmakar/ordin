import { Badge } from '../badge/badge.js';
import './description-list.css';

const tones = { Draft: 'neutral', 'In review': 'info', Approved: 'success', Posted: 'success', Pending: 'warning', Rejected: 'error' };
/**
 * Ordin Description list: label and value pairs for a record's details.
 * items: [{ label, value, type: 'text' | 'amount' | 'badge' | 'link', href }] (href for links). columns: 1 to 4. orientation: horizontal | vertical. size: md | sm
 */
export function DescriptionList({ items = [{ label: 'Voucher no.', value: 'JV-2026-01187' }, { label: 'Date', value: '22/11/2026' }, { label: 'Party', value: 'Rahim Textiles Ltd.', type: 'link' }, { label: 'Amount', value: '৳ 12,40,000.00', type: 'amount' }, { label: 'Status', value: 'Posted', type: 'badge' }],
  columns = 1, orientation = 'horizontal', size = 'md' } = {}) {
  const el = document.createElement('dl');
  el.className = `o-dl${orientation === 'vertical' ? ' o-dl--vertical' : ''}${size === 'sm' ? ' o-dl--sm' : ''}${columns > 1 ? ' o-dl--multi' : ''}`;
  el.style.setProperty('--dl-cols', columns);
  items.forEach((it) => {
    const row = document.createElement('div'); row.className = 'o-dl__item';
    row.innerHTML = `<dt>${it.label}</dt><dd${it.type === 'amount' ? ' class="o-dl__amount"' : ''}>${it.type === 'link' ? `<a href="${it.href || '#'}">${it.value}</a>` : it.type === 'badge' ? '' : it.value}</dd>`;
    if (it.type === 'badge') row.querySelector('dd').append(Badge({ label: it.value, tone: tones[it.value] || 'neutral' }));
    el.append(row);
  });
  return el;
}
