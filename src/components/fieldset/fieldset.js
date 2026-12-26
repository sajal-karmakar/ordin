import './fieldset.css';
/** Ordin Fieldset: groups related fields under one title, like "Bank details". fields: an array of nodes. columns: 1 to 3 */
export function Fieldset({ title = 'Bank details', description = 'Payments are made from this account.', fields = [], columns = 1 } = {}) {
  const el = document.createElement('fieldset');
  el.className = 'o-fieldset';
  el.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${title}</span>${description ? `<span class="o-fieldset__desc">${description}</span>` : ''}</legend><div class="o-fieldset__content"></div>`;
  const c = el.querySelector('.o-fieldset__content');
  c.style.setProperty('--fs-cols', columns);
  fields.forEach((f) => c.append(f));
  return el;
}
