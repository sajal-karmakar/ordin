import { Breadcrumb } from '../breadcrumb/breadcrumb.js';
import { Badge } from '../badge/badge.js';
import { Button } from '../button/button.js';
import { Tabs } from '../tabs/tabs.js';
import './page-header.css';

/** Ordin Page header: breadcrumb, title with status, actions, meta line and optional tabs. */
export function PageHeader({ breadcrumb = ['Accounts & Finance', 'Vouchers', 'Journal vouchers', 'JV-0142'], title = 'Journal voucher JV-0142',
  status = 'Draft', statusTone = 'warning', meta = 'Created by Sajal Ahmed · 21 Nov 2026 · Unit 2',
  secondaryLabel = 'Save draft', primaryLabel = 'Submit for approval', primaryIcon = 'send', showMore = true, tabs = true } = {}) {
  const el = document.createElement('header');
  el.className = `o-page-header${tabs ? '' : ' o-page-header--no-tabs'}`;
  if (breadcrumb?.length) el.append(Breadcrumb({ items: breadcrumb }));
  const row = document.createElement('div');
  row.className = 'o-page-header__row';
  row.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${title}</h1></div><div class="o-page-header__actions"></div>`;
  if (status) row.firstElementChild.append(Badge({ label: status, tone: statusTone, size: 'md' }));
  const actions = row.lastElementChild;
  if (showMore) { const m = Button({ label: '', variant: 'outline', startIcon: 'more' }); m.classList.add('o-btn--icon'); m.setAttribute('aria-label', 'More actions'); m.querySelector('span')?.remove(); actions.append(m); }
  if (secondaryLabel) actions.append(Button({ label: secondaryLabel, variant: 'outline' }));
  if (primaryLabel) actions.append(Button({ label: primaryLabel, startIcon: primaryIcon }));
  el.append(row);
  if (meta) { const p = document.createElement('p'); p.className = 'o-page-header__meta'; p.textContent = meta; el.append(p); }
  if (tabs) el.append(Tabs(Array.isArray(tabs) ? { tabs } : {}));
  return el;
}
