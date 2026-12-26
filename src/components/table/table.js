import { infoButton } from '../input/field-info.js';
import { icon } from '../icons.js';
import { Badge } from '../badge/badge.js';
import { Checkbox } from '../checkbox/checkbox.js';
import './table.css';

const fmt = (n) => Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const tones = { Draft: 'neutral', 'In review': 'info', Approved: 'success', Pending: 'warning', Rejected: 'error' };

/**
 * Ordin Table.
 * columns: [{ key, label, type: 'text' | 'number' | 'link' | 'status' | 'muted', sortable, info }]
 * rows: array of objects. Options: selectable, compact, actions, footer (adds a total row for number columns).
 * onSelectionChange(rows) runs when the ticked rows change. onAction(action, row) runs for the row buttons: 'edit' | 'copy' | 'delete'.
 * Dates written DD/MM/YYYY sort by date.
 */
const toDate = (v) => { const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(v).trim()); return m ? new Date(+m[3], +m[2] - 1, +m[1]).getTime() : null; };

export function Table({ columns, rows, selectable = false, compact = false, actions = false, footer = false, caption = 'Journal vouchers', onSelectionChange, onAction }) {
  let data = [...rows];
  let sort = { key: null, dir: 'asc' };
  const emit = () => onSelectionChange?.([...selected].sort((a, b) => a - b).map((i) => data[i]));
  const selected = new Set();
  const wrap = document.createElement('div');
  wrap.className = 'o-table-wrap';

  const render = () => {
    const table = document.createElement('table');
    table.className = `o-table${compact ? ' o-table--compact' : ''}`;
    const sorted = sort.key ? [...data].sort((a, b) => {
      const x = a[sort.key], y = b[sort.key];
      const r = typeof x === 'number' ? x - y : toDate(x) !== null && toDate(y) !== null ? toDate(x) - toDate(y) : String(x).localeCompare(String(y), undefined, { numeric: true });
      return sort.dir === 'asc' ? r : -r;
    }) : data;

    const head = columns.map((c) => {
      const cls = c.type === 'number' ? ' class="o-num"' : '';
      const inf = c.info ? ` data-info="${columns.indexOf(c)}"` : '';
      if (!c.sortable) return `<th scope="col"${cls}${inf}>${c.label}</th>`;
      const active = sort.key === c.key;
      const aria = active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
      return `<th scope="col"${cls}${inf} aria-sort="${aria}"><button type="button" class="o-sort" data-key="${c.key}" data-active="${active}">${c.label}${icon(active ? (sort.dir === 'asc' ? 'arrowUp' : 'arrowDown') : 'arrowsUpDown')}</button></th>`;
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
      <tbody>${sorted.map((r, i) => `<tr data-i="${data.indexOf(r)}" aria-selected="${selected.has(data.indexOf(r))}">${selectable ? '<td class="o-cell-check" data-check></td>' : ''}${columns.map((c) => cell(c, r)).join('')}${actions ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" data-act="edit" aria-label="Edit ${r[columns[0].key]}">${icon('pencil')}</button><button type="button" class="o-icon-btn" data-act="copy" aria-label="Copy ${r[columns[0].key]}">${icon('copy')}</button><button type="button" class="o-icon-btn o-icon-btn--danger" data-act="delete" aria-label="Delete ${r[columns[0].key]}">${icon('trash')}</button></div></td>` : ''}</tr>`).join('')}</tbody>
      ${footer ? `<tfoot><tr>${selectable ? '<td></td>' : ''}${columns.map((c, i) => c.type === 'number' ? `<td class="o-num">${fmt(data.reduce((s, r) => s + r[c.key], 0))}</td>` : `<td>${i === 0 ? 'Total' : ''}</td>`).join('')}${actions ? '<td></td>' : ''}</tr></tfoot>` : ''}`;

    table.querySelectorAll('th[data-info]').forEach((th) => { const c = columns[Number(th.dataset.info)]; th.append(infoButton(c.info, c.label)); });
    table.querySelectorAll('[data-badge]').forEach((td) => td.append(Badge({ label: td.dataset.badge, tone: tones[td.dataset.badge] || 'neutral' })));
    if (selectable) {
      const all = Checkbox({ label: '', checked: selected.size === 0 ? false : selected.size === data.length ? true : 'indeterminate' });
      all.querySelector('input').setAttribute('aria-label', 'Select all rows');
      all.querySelector('input').addEventListener('change', (e) => { data.forEach((_, i) => (e.target.checked ? selected.add(i) : selected.delete(i))); render(); emit(); });
      table.querySelector('[data-all]').append(all);
      table.querySelectorAll('[data-check]').forEach((td) => {
        const i = Number(td.parentElement.dataset.i);
        const cb = Checkbox({ label: '', checked: selected.has(i) });
        cb.querySelector('input').setAttribute('aria-label', `Select ${data[i][columns[0].key]}`);
        cb.querySelector('input').addEventListener('change', (e) => { e.target.checked ? selected.add(i) : selected.delete(i); render(); emit(); });
        td.append(cb);
      });
    }
    table.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => onAction?.(b.dataset.act, data[Number(b.closest('tr').dataset.i)])));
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
