const N = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  download: '<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  xCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  triangle: '<path d="M12 4 2.5 20h19L12 4Z"/><path d="M12 10v4M12 17h.01"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z"/>',
  bank: '<path d="M3 9 12 4l9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  box: '<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z"/><path d="m4 8 8 4 8-4M12 12v8"/>',
  cart: '<path d="M3 4h2l2.5 11h10L20 8H6.5"/><circle cx="9" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.8.8 2.8 2.6 3 5.2"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  panel: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9 4.5v15"/>',
  more: '<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
  send: '<path d="M4 12 20 4l-4 16-4-7-8-1Z"/>',
  minus: '<path d="M6 12h12"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  arrowsUpDown: '<path d="m7 9 5-5 5 5M7 15l5 5 5-5"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
}, K = Object.keys(N), v = (t, s = "o-icon") => `<svg class="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${N[t] || ""}</svg>`;
function y({ label: t = "Button", variant: s = "primary", startIcon: i = "", endIcon: c = "", disabled: n = !1, loading: o = !1 } = {}) {
  const e = document.createElement("button");
  e.type = "button", e.className = `o-btn o-btn--${s}${o ? " o-btn--loading" : ""}`, e.disabled = n, o && e.setAttribute("aria-busy", "true");
  const l = o ? '<span class="o-spinner" aria-hidden="true"></span>' : i ? v(i) : "";
  return e.innerHTML = `${l}<span>${t}</span>${c && !o ? v(c) : ""}`, e;
}
let q = 0;
function z({
  label: t = "Label",
  value: s = "",
  placeholder: i = "Placeholder",
  helper: c = "",
  state: n = "default",
  required: o = !1,
  optional: e = !1,
  leadingIcon: l = "",
  prefix: r = "",
  suffix: a = "",
  type: b = "text"
} = {}) {
  const d = `o-input-${++q}`, $ = document.createElement("div");
  $.className = `o-field${n !== "default" ? ` o-field--${n}` : ""}`;
  const u = n === "error" || n === "warning" ? v("alert", "o-icon o-input__status") : "", f = c ? `${d}-help` : "";
  return $.innerHTML = `
    <label class="o-field__label" for="${d}">${t}${o ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${e ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? v(l) : ""}${r ? `<span class="o-input__affix">${r}</span>` : ""}
      <input id="${d}" type="${b}" placeholder="${i}"${f ? ` aria-describedby="${f}"` : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? " readonly" : ""}${n === "disabled" ? " disabled" : ""}${o ? " required" : ""}>
      ${a ? `<span class="o-input__affix">${a}</span>` : ""}${u}
    </div>
    ${c ? `<span class="o-field__helper" id="${f}">${c}</span>` : ""}`, $.querySelector("input").value = s, $;
}
let C = 0;
function O({
  label: t = "Bank account",
  options: s = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: i = "",
  placeholder: c = "Select an option",
  helper: n = "",
  state: o = "default",
  required: e = !1
} = {}) {
  const l = `o-select-${++C}`, r = n ? `${l}-help` : "", a = document.createElement("div");
  a.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`, a.innerHTML = `<label class="o-field__label" for="${l}">${t}${e ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${e ? " required" : ""}${o === "disabled" || o === "readonly" ? " disabled" : ""}${o === "error" ? ' aria-invalid="true"' : ""}${r ? ` aria-describedby="${r}"` : ""}>
      <option value="" disabled>${c}</option>${s.map(($) => `<option>${$}</option>`).join("")}</select>${v("chevronDown")}</div>
    ${n ? `<span class="o-field__helper" id="${r}">${n}</span>` : ""}`;
  const b = a.querySelector("select");
  b.value = i;
  const d = () => a.querySelector(".o-select").classList.toggle("o-select--empty", !b.value);
  return b.addEventListener("change", d), d(), a;
}
function L({ label: t = "Include VAT", description: s = "", checked: i = !1, state: c = "default" } = {}) {
  const n = document.createElement("label");
  n.className = `o-check${c !== "default" ? ` o-check--${c}` : ""}`, n.innerHTML = `<span class="o-check__control"><input type="checkbox"${c === "disabled" ? " disabled" : ""}${c === "error" ? ' aria-invalid="true"' : ""}${c === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${v("check", "o-icon o-icon--check")}${v("minus", "o-icon o-icon--minus")}</span></span>${t || s ? `<span class="o-check__content">${t ? `<span class="o-check__label">${t}</span>` : ""}${s ? `<span class="o-check__desc">${s}</span>` : ""}</span>` : ""}`;
  const o = n.querySelector("input");
  return o.checked = i === !0, o.indeterminate = i === "indeterminate", c === "readonly" && o.addEventListener("click", (e) => e.preventDefault()), t || o.setAttribute("aria-label", "Select"), n;
}
let T = 0;
function G({ label: t = "Remarks", value: s = "", placeholder: i = "Write remarks", helper: c = "", state: n = "default", required: o = !1, optional: e = !1, maxLength: l = 0, rows: r = 3 } = {}) {
  const a = `o-textarea-${++T}`, b = c ? `${a}-help` : "", d = document.createElement("div");
  d.className = `o-field${n !== "default" ? ` o-field--${n}` : ""}`, d.innerHTML = `<label class="o-field__label" for="${a}">${t}${o ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${e ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${a}" rows="${r}" placeholder="${i}"${b ? ` aria-describedby="${b}"` : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? " readonly" : ""}${n === "disabled" ? " disabled" : ""}${o ? " required" : ""}></textarea></div>
    ${c || l ? `<div class="o-field__foot">${c ? `<span class="o-field__helper" id="${b}">${c}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const $ = d.querySelector("textarea");
  $.value = s;
  const u = d.querySelector(".o-field__counter"), f = () => {
    if (!u) return;
    const g = $.value.length;
    u.textContent = `${g}/${l}`, u.classList.toggle("is-over", g > l);
  };
  return $.addEventListener("input", f), f(), d;
}
let D = 0;
function W({
  label: t = "Payment method",
  options: s = ["Cash", "Bank transfer", "Cheque"],
  value: i = "Bank transfer",
  orientation: c = "vertical",
  state: n = "default",
  helper: o = "",
  required: e = !1,
  onChange: l
} = {}) {
  const r = `o-radio-${++D}`, a = document.createElement("fieldset");
  a.className = `o-radio-group o-radio-group--${c}${n !== "default" ? ` o-radio-group--${n}` : ""}`, o && a.setAttribute("aria-describedby", `${r}-help`);
  const b = s.map((d) => typeof d == "string" ? { label: d } : d);
  return a.innerHTML = `<legend>${t}${e ? '<span class="o-field__required" aria-hidden="true"> *</span>' : ""}</legend>
    <div class="o-radio-group__options">${b.map((d) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${r}" value="${d.label}"${d.label === i ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${e ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${d.label}</span>${d.description ? `<span class="o-radio__desc">${d.description}</span>` : ""}</span></label>`).join("")}</div>
    ${o ? `<span class="o-field__helper" id="${r}-help">${o}</span>` : ""}`, a.querySelectorAll("input").forEach((d) => {
    n === "readonly" && (d.setAttribute("aria-readonly", "true"), d.addEventListener("click", ($) => $.preventDefault())), n === "error" && d.setAttribute("aria-invalid", "true"), d.addEventListener("change", () => l?.(d.value));
  }), a;
}
function Q({ label: t = "Email on approval", description: s = "", checked: i = !1, state: c = "default", labelPosition: n = "right", onChange: o } = {}) {
  const e = document.createElement("label");
  e.className = `o-switch${n === "left" ? " o-switch--left" : ""}${c !== "default" ? ` o-switch--${c}` : ""}`, e.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${i ? " checked" : ""}${c === "disabled" ? " disabled" : ""}${c === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${t}</span>${s ? `<span class="o-switch__desc">${s}</span>` : ""}</span>`;
  const l = e.querySelector("input");
  return c === "readonly" && l.addEventListener("click", (r) => r.preventDefault()), l.addEventListener("change", () => o?.(l.checked)), e;
}
let H = 0;
const w = (t, s) => Number.isFinite(t) ? t.toLocaleString("en-IN", { minimumFractionDigits: s, maximumFractionDigits: s }) : "", k = (t) => {
  const s = parseFloat(String(t).replace(/,/g, ""));
  return Number.isFinite(s) ? s : NaN;
};
function X({
  label: t = "Amount",
  value: s = "",
  placeholder: i = "0.00",
  decimals: c = 2,
  currencies: n = [],
  currency: o = "BDT",
  prefix: e = "",
  suffix: l = "",
  helper: r = "",
  state: a = "default",
  required: b = !1,
  min: d,
  max: $
} = {}) {
  const u = `o-number-${++H}`, f = r ? `${u}-help` : "", g = document.createElement("div");
  g.className = `o-field o-number${a !== "default" ? ` o-field--${a}` : ""}`;
  const p = n.length ? `<span class="o-number__prefix"><select aria-label="Currency"${a === "readonly" || a === "disabled" ? " disabled" : ""}>${n.map((h) => `<option${h === o ? " selected" : ""}>${h}</option>`).join("")}</select>${v("chevronDown")}</span>` : "";
  g.innerHTML = `<label class="o-field__label" for="${u}">${t}${b ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${p}${!p && e ? `<span class="o-input__affix">${e}</span>` : ""}<input id="${u}" type="text" inputmode="decimal" autocomplete="off" placeholder="${i}"${f ? ` aria-describedby="${f}"` : ""}${a === "error" ? ' aria-invalid="true"' : ""}${a === "readonly" ? " readonly" : ""}${a === "disabled" ? " disabled" : ""}${b ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${r ? `<span class="o-field__helper" id="${f}">${r}</span>` : ""}`;
  const m = g.querySelector("input");
  return m.value = s === "" ? "" : w(k(s), c), m.addEventListener("focus", () => {
    const h = k(m.value);
    Number.isFinite(h) && (m.value = String(h));
  }), m.addEventListener("blur", () => {
    let h = k(m.value);
    if (!Number.isFinite(h)) {
      m.value = "";
      return;
    }
    d !== void 0 && (h = Math.max(d, h)), $ !== void 0 && (h = Math.min($, h)), m.value = w(h, c);
  }), m.addEventListener("keydown", (h) => {
    if (h.key !== "ArrowUp" && h.key !== "ArrowDown") return;
    h.preventDefault();
    const _ = (Number.isFinite(k(m.value)) ? k(m.value) : 0) + (h.key === "ArrowUp" ? 1 : -1);
    m.value = String($ !== void 0 ? Math.min($, d !== void 0 ? Math.max(d, _) : _) : d !== void 0 ? Math.max(d, _) : _);
  }), g;
}
function M({ label: t = "Badge", variant: s = "subtle", tone: i = "neutral", size: c = "sm", dot: n = !1, iconName: o = "" } = {}) {
  const e = document.createElement("span");
  return e.className = `o-badge o-badge--${s} o-badge--${i}${c === "md" ? " o-badge--md" : ""}`, e.innerHTML = `${n ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${o ? v(o) : ""}<span>${t}</span>`, e;
}
const A = (t) => Number(t).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), B = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function Y({ columns: t, rows: s, selectable: i = !1, compact: c = !1, actions: n = !1, footer: o = !1, caption: e = "Journal vouchers" }) {
  let l = [...s], r = { key: null, dir: "asc" };
  const a = /* @__PURE__ */ new Set(), b = document.createElement("div");
  b.className = "o-table-wrap";
  const d = () => {
    const $ = document.createElement("table");
    $.className = `o-table${c ? " o-table--compact" : ""}`;
    const u = r.key ? [...l].sort((p, m) => {
      const h = p[r.key], _ = m[r.key], E = typeof h == "number" ? h - _ : String(h).localeCompare(String(_));
      return r.dir === "asc" ? E : -E;
    }) : l, f = t.map((p) => {
      const m = p.type === "number" ? ' class="o-num"' : "";
      if (!p.sortable) return `<th scope="col"${m}>${p.label}</th>`;
      const h = r.key === p.key, _ = h ? r.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${m} aria-sort="${_}"><button type="button" class="o-sort" data-key="${p.key}" data-active="${h}">${p.label}${v(h ? r.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), g = (p, m) => {
      const h = m[p.key];
      return p.type === "number" ? `<td class="o-num">${A(h)}</td>` : p.type === "link" ? `<td><a href="#">${h}</a></td>` : p.type === "muted" ? `<td class="o-muted">${h}</td>` : p.type === "status" ? `<td data-badge="${h}"></td>` : `<td>${h}</td>`;
    };
    if ($.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${e}</caption>
      <thead><tr>${i ? '<th class="o-cell-check" data-all></th>' : ""}${f}${n ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${u.map((p, m) => `<tr data-i="${l.indexOf(p)}" aria-selected="${a.has(l.indexOf(p))}">${i ? '<td class="o-cell-check" data-check></td>' : ""}${t.map((h) => g(h, p)).join("")}${n ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${p[t[0].key]}">${v("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${p[t[0].key]}">${v("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${p[t[0].key]}">${v("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${o ? `<tfoot><tr>${i ? "<td></td>" : ""}${t.map((p, m) => p.type === "number" ? `<td class="o-num">${A(l.reduce((h, _) => h + _[p.key], 0))}</td>` : `<td>${m === 0 ? "Total" : ""}</td>`).join("")}${n ? "<td></td>" : ""}</tr></tfoot>` : ""}`, $.querySelectorAll("[data-badge]").forEach((p) => p.append(M({ label: p.dataset.badge, tone: B[p.dataset.badge] || "neutral" }))), i) {
      const p = L({ label: "", checked: a.size === 0 ? !1 : a.size === l.length ? !0 : "indeterminate" });
      p.querySelector("input").setAttribute("aria-label", "Select all rows"), p.querySelector("input").addEventListener("change", (m) => {
        l.forEach((h, _) => m.target.checked ? a.add(_) : a.delete(_)), d();
      }), $.querySelector("[data-all]").append(p), $.querySelectorAll("[data-check]").forEach((m) => {
        const h = Number(m.parentElement.dataset.i), _ = L({ label: "", checked: a.has(h) });
        _.querySelector("input").setAttribute("aria-label", `Select ${l[h][t[0].key]}`), _.querySelector("input").addEventListener("change", (E) => {
          E.target.checked ? a.add(h) : a.delete(h), d();
        }), m.append(_);
      });
    }
    $.querySelectorAll(".o-sort").forEach((p) => p.addEventListener("click", () => {
      const m = p.dataset.key;
      r = { key: m, dir: r.key === m && r.dir === "asc" ? "desc" : "asc" }, d(), b.querySelector(`.o-sort[data-key="${m}"]`).focus();
    })), b.replaceChildren($);
  };
  return d(), b;
}
let I = 0;
function ee({ total: t = 42, page: s = 1, perPage: i = 10, perPageOptions: c = [10, 20, 50], noun: n = "bookings", onChange: o } = {}) {
  const e = document.createElement("nav");
  e.className = "o-pagination", e.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++I}`;
  let r = { page: s, perPage: i };
  const a = () => {
    const b = Math.max(1, Math.ceil(t / r.perPage));
    r.page = Math.min(Math.max(1, r.page), b);
    const d = t ? (r.page - 1) * r.perPage + 1 : 0, $ = Math.min(t, r.page * r.perPage);
    e.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${d}–${$} of ${t} ${n}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${c.map((u) => `<option${u === r.perPage ? " selected" : ""}>${u}</option>`).join("")}</select>${v("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${r.page} of ${b}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${r.page === 1 ? " disabled" : ""}>${v("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${r.page === b ? " disabled" : ""}>${v("chevronRight")}</button>
      </div>`, e.querySelector("select").addEventListener("change", (u) => {
      r = { page: 1, perPage: Number(u.target.value) }, a(), o?.(r), e.querySelector("select").focus();
    }), e.querySelectorAll("[data-dir]").forEach((u) => u.addEventListener("click", () => {
      r.page += Number(u.dataset.dir), a(), o?.(r);
      const f = e.querySelector(`[data-dir="${u.dataset.dir}"]`);
      (f.disabled ? e.querySelector("[data-dir]:not([disabled])") : f)?.focus();
    }));
  };
  return a(), e;
}
const P = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function te({
  tone: t = "info",
  title: s = "Bank statement imported",
  description: i = "42 entries matched, 3 need review.",
  showIcon: c = !0,
  actionLabel: n = "",
  closable: o = !0
} = {}) {
  const e = document.createElement("div");
  if (e.className = `o-alert o-alert--${t}`, e.setAttribute("role", t === "error" || t === "warning" ? "alert" : "status"), e.innerHTML = `${c ? `<span class="o-alert__icon">${v(P[t])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${s}</p>${i ? `<p class="o-alert__desc">${i}</p>` : ""}</div>`, n) {
    const l = document.createElement("div");
    l.className = "o-alert__actions", l.append(y({ label: n, variant: "outline" })), e.querySelector(".o-alert__content").append(l);
  }
  if (o) {
    const l = y({ label: "", variant: "ghost", startIcon: "x" });
    l.classList.add("o-btn--icon", "o-alert__close"), l.setAttribute("aria-label", "Close"), l.querySelector("span:not(.o-spinner)")?.remove(), l.addEventListener("click", () => e.remove()), e.append(l);
  }
  return e;
}
const x = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function V({ type: t = "success", title: s = "Voucher posted", description: i = "JV-0142 was posted to the general ledger.", actionLabel: c = "", onAction: n, onClose: o } = {}) {
  const e = document.createElement("div");
  e.className = `o-toast o-toast--${t}`, e.setAttribute("role", t === "error" ? "alert" : "status");
  const l = t === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : x[t] ? v(x[t]) : "";
  if (e.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${s}</p>${i ? `<p class="o-toast__desc">${i}</p>` : ""}</div>`, c) {
    const a = y({ label: c, variant: "outline" });
    a.classList.add("o-toast__action"), a.addEventListener("click", () => {
      n?.(), o?.();
    }), e.querySelector(".o-toast__content").append(a);
  }
  const r = y({ label: "", variant: "ghost", startIcon: "x" });
  return r.classList.add("o-btn--icon"), r.setAttribute("aria-label", "Close"), r.querySelector("span")?.remove(), r.addEventListener("click", () => o?.()), e.append(r), e;
}
function ae({ duration: t = 5e3, ...s } = {}) {
  let i = document.querySelector(".o-toaster");
  i || (i = document.createElement("section"), i.className = "o-toaster", i.setAttribute("aria-label", "Notifications"), document.body.append(i));
  let c;
  const n = () => {
    clearTimeout(c), o.classList.add("is-leaving"), setTimeout(() => o.remove(), 160);
  }, o = V({ ...s, onClose: n });
  i.append(o);
  const e = () => {
    s.type !== "loading" && t && (c = setTimeout(n, t));
  };
  return o.addEventListener("mouseenter", () => clearTimeout(c)), o.addEventListener("mouseleave", e), e(), n;
}
let R = 0;
const j = () => {
  const t = y({ label: "", variant: "ghost", startIcon: "x" });
  return t.classList.add("o-btn--icon"), t.setAttribute("aria-label", "Close"), t.querySelector("span")?.remove(), t;
};
function S(t, {
  label: s = "",
  title: i = "Dialog title",
  description: c = "",
  body: n = "",
  primaryLabel: o = "Save",
  cancelLabel: e = "Cancel",
  tertiaryLabel: l = "",
  destructive: r = !1,
  footer: a = !0,
  closable: b = !0,
  onPrimary: d,
  onClose: $,
  prefix: u = "o-dialog"
} = {}) {
  const f = `${u}-${++R}`;
  t.setAttribute("aria-labelledby", `${f}-title`), c && t.setAttribute("aria-describedby", `${f}-desc`), t.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${s ? `<p class="o-dialog__label">${s}</p>` : ""}<h2 class="o-dialog__title" id="${f}-title">${i}</h2>${c ? `<p class="o-dialog__desc" id="${f}-desc">${c}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const g = t.querySelector(".o-dialog__body");
  if (typeof n == "string" ? g.innerHTML = n : n && g.append(n), n || g.remove(), b) {
    const p = j();
    p.addEventListener("click", () => $?.()), t.querySelector("header").append(p);
  }
  if (a) {
    const p = document.createElement("footer");
    p.className = "o-dialog__footer", l && p.append(y({ label: l, variant: "ghost" }));
    const m = document.createElement("span");
    if (m.className = "o-dialog__spacer", p.append(m), e) {
      const _ = y({ label: e, variant: "outline" });
      _.addEventListener("click", () => $?.()), p.append(_);
    }
    const h = y({ label: o, variant: r ? "destructive" : "primary" });
    h.addEventListener("click", () => d?.()), p.append(h), t.append(p);
  }
  return t;
}
function ne({ size: t = "md", ...s } = {}) {
  const i = document.createElement("div");
  return i.className = `o-dialog o-dialog--${t}`, i.setAttribute("role", "dialog"), S(i, s);
}
function oe({ size: t = "md", onPrimary: s, onClose: i, ...c } = {}) {
  const n = document.activeElement, o = document.createElement("dialog");
  o.className = `o-dialog o-dialog--${t}`;
  const e = () => {
    o.close();
  };
  return o.addEventListener("close", () => {
    o.remove(), i?.(), n?.focus?.();
  }), S(o, { ...c, onClose: e, onPrimary: () => {
    s?.(), e();
  } }), document.body.append(o), o.showModal(), e;
}
function re({ size: t = "md", ...s } = {}) {
  const i = document.createElement("div");
  return i.className = `o-dialog o-sheet o-dialog--${t}`, i.setAttribute("role", "dialog"), S(i, { prefix: "o-sheet", ...s });
}
function se({ size: t = "md", onPrimary: s, onClose: i, ...c } = {}) {
  const n = document.activeElement, o = document.createElement("dialog");
  o.className = `o-dialog o-sheet o-dialog--${t}`;
  const e = () => o.close();
  return o.addEventListener("close", () => {
    o.remove(), i?.(), n?.focus?.();
  }), S(o, { prefix: "o-sheet", ...c, onClose: e, onPrimary: () => {
    s?.(), e();
  } }), document.body.append(o), o.showModal(), e;
}
function F({ items: t = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const s = document.createElement("nav");
  return s.className = "o-breadcrumb", s.setAttribute("aria-label", "Breadcrumb"), s.innerHTML = `<ol>${t.map((i, c) => c < t.length - 1 ? `<li><a href="#">${i}</a>${v("chevronRight")}</li>` : `<li><span aria-current="page">${i}</span></li>`).join("")}</ol>`, s;
}
function J({ tabs: t = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: s = 0, onChange: i, label: c = "Sections" } = {}) {
  const n = document.createElement("div");
  n.className = "o-tabs", n.setAttribute("role", "tablist"), n.setAttribute("aria-label", c);
  const o = (e, l) => {
    n.querySelectorAll(".o-tab").forEach((r, a) => {
      r.setAttribute("aria-selected", String(e === a)), r.tabIndex = e === a ? 0 : -1, e === a && l && r.focus();
    }), i?.(e);
  };
  return t.forEach((e, l) => {
    const r = document.createElement("button");
    r.type = "button", r.className = "o-tab", r.setAttribute("role", "tab"), r.textContent = e.label, e.count !== void 0 && r.append(M({ label: String(e.count), tone: "neutral" })), r.addEventListener("click", () => o(l)), r.addEventListener("keydown", (a) => {
      const b = t.length;
      a.key === "ArrowRight" && (a.preventDefault(), o((l + 1) % b, !0)), a.key === "ArrowLeft" && (a.preventDefault(), o((l - 1 + b) % b, !0)), a.key === "Home" && (a.preventDefault(), o(0, !0)), a.key === "End" && (a.preventDefault(), o(b - 1, !0));
    }), n.append(r);
  }), n.querySelectorAll(".o-tab").forEach((e, l) => {
    e.setAttribute("aria-selected", String(l === s)), e.tabIndex = l === s ? 0 : -1;
  }), n;
}
function le({
  breadcrumb: t = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: s = "Journal voucher JV-0142",
  status: i = "Draft",
  statusTone: c = "warning",
  meta: n = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: o = "Save draft",
  primaryLabel: e = "Submit for approval",
  primaryIcon: l = "send",
  showMore: r = !0,
  tabs: a = !0
} = {}) {
  const b = document.createElement("header");
  b.className = `o-page-header${a ? "" : " o-page-header--no-tabs"}`, t?.length && b.append(F({ items: t }));
  const d = document.createElement("div");
  d.className = "o-page-header__row", d.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${s}</h1></div><div class="o-page-header__actions"></div>`, i && d.firstElementChild.append(M({ label: i, tone: c, size: "md" }));
  const $ = d.lastElementChild;
  if (r) {
    const u = y({ label: "", variant: "outline", startIcon: "more" });
    u.classList.add("o-btn--icon"), u.setAttribute("aria-label", "More actions"), u.querySelector("span")?.remove(), $.append(u);
  }
  if (o && $.append(y({ label: o, variant: "outline" })), e && $.append(y({ label: e, startIcon: l })), b.append(d), n) {
    const u = document.createElement("p");
    u.className = "o-page-header__meta", u.textContent = n, b.append(u);
  }
  return a && b.append(J(Array.isArray(a) ? { tabs: a } : {})), b;
}
const U = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], Z = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger" },
  { group: "Reports" }
];
function ie({ brand: t = "Kestrel", product: s = "ERP", modules: i = U, activeModule: c = 1, title: n = "Accounts & Finance", nav: o = Z } = {}) {
  const e = document.createElement("aside");
  e.className = "o-sidebar", e.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${t[0]}</span>${t} <span>${s}</span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${i.map(([a, b], d) => `<button type="button" class="o-rail-item"${d === c ? ' aria-current="true"' : ""}>${v(a)}<span>${b}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${n}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${n}</h2></div><div data-nav></div></nav></div>`;
  const l = y({ label: "", variant: "ghost", startIcon: "panel" });
  l.classList.add("o-btn--icon"), l.setAttribute("aria-label", "Collapse sidebar"), l.querySelector("span")?.remove(), e.querySelector(".o-sidebar__head").append(l);
  const r = e.querySelector("[data-nav]");
  return o.forEach((a, b) => {
    if (a.group) {
      const u = document.createElement("p");
      u.className = "o-sidebar__group", u.textContent = a.group, r.append(u);
      return;
    }
    if (!a.items) {
      const u = document.createElement("a");
      u.href = "#", u.className = "o-side-item", u.innerHTML = `<span>${a.label}</span>`, a.current && u.setAttribute("aria-current", "page"), r.append(u);
      return;
    }
    const d = document.createElement("button");
    d.type = "button", d.className = "o-side-item", d.setAttribute("aria-expanded", String(!!a.open)), d.setAttribute("aria-controls", `o-tree-${b}`), d.innerHTML = `<span>${a.label}</span>${v("chevronDown")}`;
    const $ = document.createElement("ul");
    $.className = "o-side-tree", $.id = `o-tree-${b}`, $.hidden = !a.open, a.items.forEach((u) => {
      const f = document.createElement("li");
      f.innerHTML = `<a href="#" class="o-side-sub"${u.current ? ' aria-current="page"' : ""}><span>${u.label}</span></a>`, u.count && f.querySelector("span").append(M({ label: String(u.count), tone: "neutral" })), $.append(f);
    }), d.addEventListener("click", () => {
      const u = d.getAttribute("aria-expanded") !== "true";
      d.setAttribute("aria-expanded", String(u)), $.hidden = !u;
    }), r.append(d, $);
  }), e.querySelectorAll(".o-rail-item").forEach((a) => a.addEventListener("click", () => {
    e.querySelectorAll(".o-rail-item").forEach((b) => b.removeAttribute("aria-current")), a.setAttribute("aria-current", "true");
  })), e;
}
function ce({ placeholder: t = "Search vouchers, ledgers, parties…", notifications: s = 12, name: i = "Sajal Ahmed", role: c = "Accountant" } = {}) {
  const n = document.createElement("header");
  n.className = "o-header";
  const o = i.split(" ").map((a) => a[0]).join("").slice(0, 2).toUpperCase();
  n.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${v("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${t}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${o}</span><span class="o-user__text"><span class="o-user__name">${i}</span><span class="o-user__role">${c}</span></span>${v("chevronDown")}</button></div>`;
  const e = y({ label: "", variant: "ghost", startIcon: "bell" });
  e.classList.add("o-btn--icon"), e.querySelector("span")?.remove(), e.setAttribute("aria-label", s ? `Notifications, ${s} unread` : "Notifications");
  const l = n.querySelector(".o-notify");
  if (l.append(e), s) {
    const a = document.createElement("span");
    a.className = "o-notify__badge", a.setAttribute("aria-hidden", "true"), a.textContent = s > 99 ? "99+" : s, l.append(a);
  }
  const r = n.querySelector("input");
  return document.addEventListener("keydown", (a) => {
    (a.ctrlKey || a.metaKey) && a.key.toLowerCase() === "k" && n.isConnected && (a.preventDefault(), r.focus());
  }), n;
}
export {
  te as Alert,
  M as Badge,
  F as Breadcrumb,
  y as Button,
  L as Checkbox,
  ne as Dialog,
  ce as Header,
  z as Input,
  X as NumberInput,
  le as PageHeader,
  ee as Pagination,
  W as RadioGroup,
  O as Select,
  re as Sheet,
  ie as Sidebar,
  Q as Switch,
  Y as Table,
  J as Tabs,
  G as Textarea,
  V as Toast,
  v as icon,
  K as iconNames,
  oe as openDialog,
  se as openSheet,
  ae as showToast
};
