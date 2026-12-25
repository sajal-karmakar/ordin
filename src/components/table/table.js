import { icon } from '../icons.js';
import { Badge } from '../badge/badge.js';
import { Checkbox } from '../checkbox/checkbox.js';
import './table.css';

const fmt = (n) => Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const tones = { Draft: 'neutral', 'In review': 'info', Approved: 'success', Pending: 'warning', Rejected: 'error' };

/**
 * Ordin Table.
 * columns: [{ key, label, type: 'text' | 'number' | 'link' | 'status' | 'muted', sortable }]
 * rows: array of objects. Options: selectable, compact, actions, footer (adds a total row for number columns).
 */
export function Table({ columns, rows, selectable = false, compact = false, actions = false, footer = false, caption = 'Journal vouchers' }) {
  let data = [...rows];
  let sort = { key: null, dir: 'asc' };
  const selected = new Set();
  const wrap = document.createElement('div');
  wrap.className = 'o-table-wrap';

  const render = () => {
    const table = document.createElement('table');
    table.className = `o-table${compact ? ' o-table--compact' : ''}`;
    const sorted = sort.key ? [...data].sort((a, b) => {
      const x = a[sort.key], y = b[sort.key];
      const r = typeof x === 'number' ? x - y : String(x).localeCompare(String(y));
      return sort.dir === 'asc' ? r : -r;
    }) : data;

    const head = columns.map((c) => {
      const cls = c.type === 'number' ? ' class="o-num"' : '';
      if (!c.sortable) return `<th scope="col"${cls}>${c.label}</th>`;
      const active = sort.key === c.key;
      const aria = active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
      return `<th scope="col"${cls} aria-sort="${aria}"><button type="button" class="o-sort" data-key="${c.key}" aria-sort-active="${active}">${c.label}${icon(active ? (sort.dir === 'asc' ? 'arrowUp' : 'arrowDown') : 'arrowsUpDown')}</button></th>`;
    }).join('');

    const cell = (c, r) => {
      const v = r[c.key];
      if (c.type === 'number') return `<td class="o-num">${fmt(v)}</td>`;
      if (c.type === 'link') return `<td><a href="#">${v}</a></td>`;
      if (c.type === 'muted') return `<td class="o-muted">${v}</td>`;
      if (c.type === 'status') return `<td data-badge="${v}"></td>`;
      return `<td>${v}</td>`;
    };

    table.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${caption}</caption>
      <thead><tr>${selectable ? '<th class="o-cell-check" data-all></th>' : ''}${head}${actions ? '<th scope="col">Actions</th>' : ''}</tr></thead>
      <tbody>${sorted.map((r, i) => `<tr data-i="${data.indexOf(r)}" aria-selected="${selected.has(data.indexOf(r))}">${selectable ? '<td class="o-cell-check" data-check></td>' : ''}${columns.map((c) => cell(c, r)).join('')}${actions ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${r[columns[0].key]}">${icon('pencil')}</button><button type="button" class="o-icon-btn" aria-label="Copy ${r[columns[0].key]}">${icon('copy')}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${r[columns[0].key]}">${icon('trash')}</button></div></td>` : ''}</tr>`).join('')}</tbody>
      ${footer ? `<tfoot><tr>${selectable ? '<td></td>' : ''}${columns.map((c, i) => c.type === 'number' ? `<td class="o-num">${fmt(data.reduce((s, r) => s + r[c.key], 0))}</td>` : `<td>${i === 0 ? 'Total' : ''}</td>`).join('')}${actions ? '<td></td>' : ''}</tr></tfoot>` : ''}`;

    table.querySelectorAll('[data-badge]').forEach((td) => td.append(Badge({ label: td.dataset.badge, tone: tones[td.dataset.badge] || 'neutral' })));
    if (selectable) {
      const all = Checkbox({ label: '', checked: selected.size === 0 ? false : selected.size === data.length ? true : 'indeterminate' });
      all.querySelector('input').setAttribute('aria-label', 'Select all rows');
      all.querySelector('input').addEventListener('change', (e) => { data.forEach((_, i) => (e.target.checked ? selected.add(i) : selected.delete(i))); render(); });
      table.querySelector('[data-all]').append(all);
      table.querySelectorAll('[data-check]').forEach((td) => {
        const i = Number(td.parentElement.dataset.i);
        const cb = Checkbox({ label: '', checked: selected.has(i) });
        cb.querySelector('input').setAttribute('aria-label', `Select ${data[i][columns[0].key]}`);
        cb.querySelector('input').addEventListener('change', (e) => { e.target.checked ? selected.add(i) : selected.delete(i); render(); });
        td.append(cb);
      });
    }
    table.querySelectorAll('.o-sort').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.key;
      sort = { key: k, dir: sort.key === k && sort.dir === 'asc' ? 'desc' : 'asc' };
      render();
      wrap.querySelector(`.o-sort[data-key="${k}"]`).focus();
    }));
    wrap.replaceChildren(table);
  };
  render();
  return wrap;
}
