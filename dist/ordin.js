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
  inbox: '<path d="M4 13V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M4 13v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M4 13h4l1.5 2.5h5L16 13h4"/>',
  searchOff: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 8.5l5 5M13.5 8.5l-5 5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c.8-4 4-6 8-6s7.2 2 8 6"/>',
  minus: '<path d="M6 12h12"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  arrowsUpDown: '<path d="m7 9 5-5 5 5M7 15l5 5 5-5"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
}, ae = Object.keys(N), v = (t, r = "o-icon") => `<svg class="${r}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${N[t] || ""}</svg>`;
function y({ label: t = "Button", variant: r = "primary", startIcon: a = "", endIcon: n = "", disabled: o = !1, loading: e = !1 } = {}) {
  const s = document.createElement("button");
  s.type = "button", s.className = `o-btn o-btn--${r}${e ? " o-btn--loading" : ""}`, s.disabled = o, e && s.setAttribute("aria-busy", "true");
  const l = e ? '<span class="o-spinner" aria-hidden="true"></span>' : a ? v(a) : "";
  return s.innerHTML = `${l}<span>${t}</span>${n && !e ? v(n) : ""}`, s;
}
let D = 0;
function ne({
  label: t = "Label",
  value: r = "",
  placeholder: a = "Placeholder",
  helper: n = "",
  state: o = "default",
  required: e = !1,
  optional: s = !1,
  leadingIcon: l = "",
  prefix: c = "",
  suffix: i = "",
  type: u = "text"
} = {}) {
  const d = `o-input-${++D}`, p = document.createElement("div");
  p.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`;
  const m = o === "error" || o === "warning" ? v("alert", "o-icon o-input__status") : "", f = n ? `${d}-help` : "";
  return p.innerHTML = `
    <label class="o-field__label" for="${d}">${t}${e ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${s ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? v(l) : ""}${c ? `<span class="o-input__affix">${c}</span>` : ""}
      <input id="${d}" type="${u}" placeholder="${a}"${f ? ` aria-describedby="${f}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${e ? " required" : ""}>
      ${i ? `<span class="o-input__affix">${i}</span>` : ""}${m}
    </div>
    ${n ? `<span class="o-field__helper" id="${f}">${n}</span>` : ""}`, p.querySelector("input").value = r, p;
}
let q = 0;
function oe({
  label: t = "Bank account",
  options: r = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: a = "",
  placeholder: n = "Select an option",
  helper: o = "",
  state: e = "default",
  required: s = !1
} = {}) {
  const l = `o-select-${++q}`, c = o ? `${l}-help` : "", i = document.createElement("div");
  i.className = `o-field${e !== "default" ? ` o-field--${e}` : ""}`, i.innerHTML = `<label class="o-field__label" for="${l}">${t}${s ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${s ? " required" : ""}${e === "disabled" || e === "readonly" ? " disabled" : ""}${e === "error" ? ' aria-invalid="true"' : ""}${c ? ` aria-describedby="${c}"` : ""}>
      <option value="" disabled>${n}</option>${r.map((p) => `<option>${p}</option>`).join("")}</select>${v("chevronDown")}</div>
    ${o ? `<span class="o-field__helper" id="${c}">${o}</span>` : ""}`;
  const u = i.querySelector("select");
  u.value = a;
  const d = () => i.querySelector(".o-select").classList.toggle("o-select--empty", !u.value);
  return u.addEventListener("change", d), d(), i;
}
function w({ label: t = "Include VAT", description: r = "", checked: a = !1, state: n = "default" } = {}) {
  const o = document.createElement("label");
  o.className = `o-check${n !== "default" ? ` o-check--${n}` : ""}`, o.innerHTML = `<span class="o-check__control"><input type="checkbox"${n === "disabled" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${v("check", "o-icon o-icon--check")}${v("minus", "o-icon o-icon--minus")}</span></span>${t || r ? `<span class="o-check__content">${t ? `<span class="o-check__label">${t}</span>` : ""}${r ? `<span class="o-check__desc">${r}</span>` : ""}</span>` : ""}`;
  const e = o.querySelector("input");
  return e.checked = a === !0, e.indeterminate = a === "indeterminate", n === "readonly" && e.addEventListener("click", (s) => s.preventDefault()), t || e.setAttribute("aria-label", "Select"), o;
}
let H = 0;
function se({ label: t = "Remarks", value: r = "", placeholder: a = "Write remarks", helper: n = "", state: o = "default", required: e = !1, optional: s = !1, maxLength: l = 0, rows: c = 3 } = {}) {
  const i = `o-textarea-${++H}`, u = n ? `${i}-help` : "", d = document.createElement("div");
  d.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`, d.innerHTML = `<label class="o-field__label" for="${i}">${t}${e ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${s ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${i}" rows="${c}" placeholder="${a}"${u ? ` aria-describedby="${u}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${e ? " required" : ""}></textarea></div>
    ${n || l ? `<div class="o-field__foot">${n ? `<span class="o-field__helper" id="${u}">${n}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const p = d.querySelector("textarea");
  p.value = r;
  const m = d.querySelector(".o-field__counter"), f = () => {
    if (!m) return;
    const g = p.value.length;
    m.textContent = `${g}/${l}`, m.classList.toggle("is-over", g > l);
  };
  return p.addEventListener("input", f), f(), d;
}
let C = 0;
function re({
  label: t = "Payment method",
  options: r = ["Cash", "Bank transfer", "Cheque"],
  value: a = "Bank transfer",
  orientation: n = "vertical",
  state: o = "default",
  helper: e = "",
  required: s = !1,
  onChange: l
} = {}) {
  const c = `o-radio-${++C}`, i = document.createElement("fieldset");
  i.className = `o-radio-group o-radio-group--${n}${o !== "default" ? ` o-radio-group--${o}` : ""}`, e && i.setAttribute("aria-describedby", `${c}-help`);
  const u = r.map((d) => typeof d == "string" ? { label: d } : d);
  return i.innerHTML = `<legend>${t}${s ? '<span class="o-field__required" aria-hidden="true"> *</span>' : ""}</legend>
    <div class="o-radio-group__options">${u.map((d) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${c}" value="${d.label}"${d.label === a ? " checked" : ""}${o === "disabled" ? " disabled" : ""}${s ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${d.label}</span>${d.description ? `<span class="o-radio__desc">${d.description}</span>` : ""}</span></label>`).join("")}</div>
    ${e ? `<span class="o-field__helper" id="${c}-help">${e}</span>` : ""}`, i.querySelectorAll("input").forEach((d) => {
    o === "readonly" && (d.setAttribute("aria-readonly", "true"), d.addEventListener("click", (p) => p.preventDefault())), o === "error" && d.setAttribute("aria-invalid", "true"), d.addEventListener("change", () => l?.(d.value));
  }), i;
}
function le({ label: t = "Email on approval", description: r = "", checked: a = !1, state: n = "default", labelPosition: o = "right", onChange: e } = {}) {
  const s = document.createElement("label");
  s.className = `o-switch${o === "left" ? " o-switch--left" : ""}${n !== "default" ? ` o-switch--${n}` : ""}`, s.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${a ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${t}</span>${r ? `<span class="o-switch__desc">${r}</span>` : ""}</span>`;
  const l = s.querySelector("input");
  return n === "readonly" && l.addEventListener("click", (c) => c.preventDefault()), l.addEventListener("change", () => e?.(l.checked)), s;
}
let P = 0;
const L = (t, r) => Number.isFinite(t) ? t.toLocaleString("en-IN", { minimumFractionDigits: r, maximumFractionDigits: r }) : "", M = (t) => {
  const r = parseFloat(String(t).replace(/,/g, ""));
  return Number.isFinite(r) ? r : NaN;
};
function ie({
  label: t = "Amount",
  value: r = "",
  placeholder: a = "0.00",
  decimals: n = 2,
  currencies: o = [],
  currency: e = "BDT",
  prefix: s = "",
  suffix: l = "",
  helper: c = "",
  state: i = "default",
  required: u = !1,
  min: d,
  max: p
} = {}) {
  const m = `o-number-${++P}`, f = c ? `${m}-help` : "", g = document.createElement("div");
  g.className = `o-field o-number${i !== "default" ? ` o-field--${i}` : ""}`;
  const b = o.length ? `<span class="o-number__prefix"><select aria-label="Currency"${i === "readonly" || i === "disabled" ? " disabled" : ""}>${o.map((h) => `<option${h === e ? " selected" : ""}>${h}</option>`).join("")}</select>${v("chevronDown")}</span>` : "";
  g.innerHTML = `<label class="o-field__label" for="${m}">${t}${u ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${b}${!b && s ? `<span class="o-input__affix">${s}</span>` : ""}<input id="${m}" type="text" inputmode="decimal" autocomplete="off" placeholder="${a}"${f ? ` aria-describedby="${f}"` : ""}${i === "error" ? ' aria-invalid="true"' : ""}${i === "readonly" ? " readonly" : ""}${i === "disabled" ? " disabled" : ""}${u ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${c ? `<span class="o-field__helper" id="${f}">${c}</span>` : ""}`;
  const $ = g.querySelector("input");
  return $.value = r === "" ? "" : L(M(r), n), $.addEventListener("focus", () => {
    const h = M($.value);
    Number.isFinite(h) && ($.value = String(h));
  }), $.addEventListener("blur", () => {
    let h = M($.value);
    if (!Number.isFinite(h)) {
      $.value = "";
      return;
    }
    d !== void 0 && (h = Math.max(d, h)), p !== void 0 && (h = Math.min(p, h)), $.value = L(h, n);
  }), $.addEventListener("keydown", (h) => {
    if (h.key !== "ArrowUp" && h.key !== "ArrowDown") return;
    h.preventDefault();
    const _ = (Number.isFinite(M($.value)) ? M($.value) : 0) + (h.key === "ArrowUp" ? 1 : -1);
    $.value = String(p !== void 0 ? Math.min(p, d !== void 0 ? Math.max(d, _) : _) : d !== void 0 ? Math.max(d, _) : _);
  }), g;
}
function E({ label: t = "Badge", variant: r = "subtle", tone: a = "neutral", size: n = "sm", dot: o = !1, iconName: e = "" } = {}) {
  const s = document.createElement("span");
  return s.className = `o-badge o-badge--${r} o-badge--${a}${n === "md" ? " o-badge--md" : ""}`, s.innerHTML = `${o ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${e ? v(e) : ""}<span>${t}</span>`, s;
}
function ce({
  title: t = "Monthly budget",
  description: r = "Accounts & Finance · Nov 2026",
  body: a = "",
  size: n = "default",
  clickable: o = !1,
  href: e = "#",
  actionIcon: s = "",
  actionLabel: l = "More actions",
  primaryLabel: c = "",
  secondaryLabel: i = ""
} = {}) {
  const u = document.createElement(o ? "a" : "section");
  if (u.className = `o-card${n === "sm" ? " o-card--sm" : ""}${o ? " o-card--clickable" : ""}`, o && (u.href = e), u.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${t}</h3>${r ? `<p class="o-card__desc">${r}</p>` : ""}</div></div>`, s && !o) {
    const d = y({ label: "", variant: "ghost", startIcon: s });
    d.classList.add("o-btn--icon"), d.setAttribute("aria-label", l), d.querySelector("span")?.remove(), u.firstElementChild.append(d);
  }
  if (a) {
    const d = document.createElement("div");
    d.className = "o-card__content", typeof a == "string" ? d.innerHTML = a : d.append(a), u.append(d);
  }
  if ((c || i) && !o) {
    const d = document.createElement("div");
    d.className = "o-card__footer", i && d.append(y({ label: i, variant: "outline" })), c && d.append(y({ label: c })), u.append(d);
  }
  return u;
}
function de({ value: t = "৳ 12,34,567", delta: r = "12%", trend: a = "up", good: n = !0, compare: o = "vs last month" } = {}) {
  const e = document.createElement("div");
  e.className = "o-stat", e.innerHTML = `<span class="o-stat__value">${t}</span><span class="o-stat__trend"></span>`;
  const s = e.querySelector(".o-stat__trend");
  return s.append(E({ label: `${a === "up" ? "▲" : "▼"} ${r}`, tone: n ? "success" : "error" })), s.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${o}</span>`), e;
}
function ue({ name: t = "Sajal Ahmed", src: r = "", size: a = "md" } = {}) {
  const n = document.createElement("span");
  n.className = `o-avatar o-avatar--${a}${r ? " o-avatar--image" : ""}`;
  const o = t.split(/\s+/).filter(Boolean).map((e) => e[0]).join("").slice(0, 2).toUpperCase();
  if (r) {
    const e = document.createElement("img");
    e.alt = t, e.src = r, e.onerror = () => {
      e.remove(), n.innerHTML = v("user");
    }, n.append(e);
  } else o ? (n.textContent = o, n.setAttribute("role", "img"), n.setAttribute("aria-label", t)) : n.innerHTML = v("user");
  return n;
}
function j({ keys: t = "Ctrl K", size: r = "md" } = {}) {
  const a = document.createElement("span");
  return a.className = "o-kbd-group", a.innerHTML = t.split(" ").map((n) => `<kbd class="o-kbd${r === "sm" ? " o-kbd--sm" : ""}">${n}</kbd>`).join(""), a;
}
function pe({ shape: t = "line", width: r = "" } = {}) {
  const a = document.createElement("span");
  return a.className = `o-skeleton o-skeleton--${t}`, a.setAttribute("aria-hidden", "true"), r && (a.style.width = typeof r == "number" ? `${r}px` : r), a;
}
function me({ size: t = "sm", tone: r = "brand", label: a = "Loading" } = {}) {
  const n = document.createElement("span");
  return n.className = `o-spin o-spin--${t} o-spin--${r}`, n.setAttribute("role", "status"), n.setAttribute("aria-label", a), n;
}
const B = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function be({ type: t = "no-data", size: r = "sm", title: a = "No vouchers yet", description: n = "Vouchers you create will appear here.", actionLabel: o = "New voucher", actionIcon: e = "plus", linkLabel: s = "" } = {}) {
  const l = document.createElement("div");
  if (l.className = `o-empty o-empty--${r}${t === "error" ? " o-empty--error" : ""}`, l.innerHTML = `<span class="o-empty__media" aria-hidden="true">${v(B[t])}</span><div><p class="o-empty__title">${a}</p>${n ? `<p class="o-empty__desc">${n}</p>` : ""}</div>`, o || s) {
    const c = document.createElement("div");
    c.className = "o-empty__actions", o && c.append(y({ label: o, variant: "outline", startIcon: e })), s && c.append(y({ label: s, variant: "link" })), l.append(c);
  }
  return l;
}
const R = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function he({
  items: t = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: r = 1,
  orientation: a = "horizontal",
  size: n = "md"
} = {}) {
  const o = document.createElement("dl");
  return o.className = `o-dl${a === "vertical" ? " o-dl--vertical" : ""}${n === "sm" ? " o-dl--sm" : ""}${r > 1 ? " o-dl--multi" : ""}`, o.style.setProperty("--dl-cols", r), t.forEach((e) => {
    const s = document.createElement("div");
    s.className = "o-dl__item", s.innerHTML = `<dt>${e.label}</dt><dd${e.type === "amount" ? ' class="o-dl__amount"' : ""}>${e.type === "link" ? `<a href="#">${e.value}</a>` : e.type === "badge" ? "" : e.value}</dd>`, e.type === "badge" && s.querySelector("dd").append(E({ label: e.value, tone: R[e.value] || "neutral" })), o.append(s);
  }), o;
}
let I = 0;
function V({ text: t = "Edit voucher", shortcut: r = "", side: a = "top" } = {}) {
  const n = document.createElement("span");
  return n.className = "o-tooltip o-tooltip--static", n.dataset.side = a, n.innerHTML = `${t}${r ? `<span class="o-tooltip__shortcut">${r}</span>` : ""}`, n;
}
function fe(t, { text: r, shortcut: a = "", side: n = "top", delay: o = 300 } = {}) {
  const e = V({ text: r, shortcut: a, side: n });
  e.classList.remove("o-tooltip--static"), e.id = `o-tip-${++I}`, e.setAttribute("role", "tooltip"), t.setAttribute("aria-describedby", e.id);
  let s;
  const l = () => {
    const u = t.getBoundingClientRect(), d = e.getBoundingClientRect(), p = window.scrollX, m = window.scrollY, f = 8, g = {
      top: [u.top - d.height - f, u.left + u.width / 2 - d.width / 2],
      bottom: [u.bottom + f, u.left + u.width / 2 - d.width / 2],
      left: [u.top + u.height / 2 - d.height / 2, u.left - d.width - f],
      right: [u.top + u.height / 2 - d.height / 2, u.right + f]
    }[n];
    e.style.top = `${g[0] + m}px`, e.style.left = `${Math.max(4, g[1] + p)}px`;
  }, c = () => {
    clearTimeout(s), s = setTimeout(() => {
      document.body.append(e), l();
    }, o);
  }, i = () => {
    clearTimeout(s), e.remove();
  };
  return t.addEventListener("mouseenter", c), t.addEventListener("mouseleave", i), t.addEventListener("focus", c), t.addEventListener("blur", i), t.addEventListener("keydown", (u) => {
    u.key === "Escape" && i();
  }), i;
}
function ve({ label: t = "Uploading voucher file", value: r = 50, state: a = "active", helper: n = "84 / 168 rows", size: o = "md" } = {}) {
  const e = document.createElement("div");
  e.className = `o-progress o-progress--${a}${o === "sm" ? " o-progress--sm" : ""}`;
  const s = Math.round(Math.min(100, Math.max(0, a === "success" ? 100 : r))), l = a === "success" ? v("checkCircle") : a === "error" ? v("alert") : a === "indeterminate" ? "" : `<span class="o-progress__value">${s}%</span>`;
  return e.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${t}</span>${l}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${t}"${a === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s}"`}><div class="o-progress__fill" style="width:${s}%"></div></div>
    ${n ? `<span class="o-progress__helper">${n}</span>` : ""}`, e;
}
const S = (t) => Number(t).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), F = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function $e({ columns: t, rows: r, selectable: a = !1, compact: n = !1, actions: o = !1, footer: e = !1, caption: s = "Journal vouchers" }) {
  let l = [...r], c = { key: null, dir: "asc" };
  const i = /* @__PURE__ */ new Set(), u = document.createElement("div");
  u.className = "o-table-wrap";
  const d = () => {
    const p = document.createElement("table");
    p.className = `o-table${n ? " o-table--compact" : ""}`;
    const m = c.key ? [...l].sort((b, $) => {
      const h = b[c.key], _ = $[c.key], A = typeof h == "number" ? h - _ : String(h).localeCompare(String(_));
      return c.dir === "asc" ? A : -A;
    }) : l, f = t.map((b) => {
      const $ = b.type === "number" ? ' class="o-num"' : "";
      if (!b.sortable) return `<th scope="col"${$}>${b.label}</th>`;
      const h = c.key === b.key, _ = h ? c.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${$} aria-sort="${_}"><button type="button" class="o-sort" data-key="${b.key}" data-active="${h}">${b.label}${v(h ? c.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), g = (b, $) => {
      const h = $[b.key];
      return b.type === "number" ? `<td class="o-num">${S(h)}</td>` : b.type === "link" ? `<td><a href="#">${h}</a></td>` : b.type === "muted" ? `<td class="o-muted">${h}</td>` : b.type === "status" ? `<td data-badge="${h}"></td>` : `<td>${h}</td>`;
    };
    if (p.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${s}</caption>
      <thead><tr>${a ? '<th class="o-cell-check" data-all></th>' : ""}${f}${o ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${m.map((b, $) => `<tr data-i="${l.indexOf(b)}" aria-selected="${i.has(l.indexOf(b))}">${a ? '<td class="o-cell-check" data-check></td>' : ""}${t.map((h) => g(h, b)).join("")}${o ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${b[t[0].key]}">${v("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${b[t[0].key]}">${v("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${b[t[0].key]}">${v("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${e ? `<tfoot><tr>${a ? "<td></td>" : ""}${t.map((b, $) => b.type === "number" ? `<td class="o-num">${S(l.reduce((h, _) => h + _[b.key], 0))}</td>` : `<td>${$ === 0 ? "Total" : ""}</td>`).join("")}${o ? "<td></td>" : ""}</tr></tfoot>` : ""}`, p.querySelectorAll("[data-badge]").forEach((b) => b.append(E({ label: b.dataset.badge, tone: F[b.dataset.badge] || "neutral" }))), a) {
      const b = w({ label: "", checked: i.size === 0 ? !1 : i.size === l.length ? !0 : "indeterminate" });
      b.querySelector("input").setAttribute("aria-label", "Select all rows"), b.querySelector("input").addEventListener("change", ($) => {
        l.forEach((h, _) => $.target.checked ? i.add(_) : i.delete(_)), d();
      }), p.querySelector("[data-all]").append(b), p.querySelectorAll("[data-check]").forEach(($) => {
        const h = Number($.parentElement.dataset.i), _ = w({ label: "", checked: i.has(h) });
        _.querySelector("input").setAttribute("aria-label", `Select ${l[h][t[0].key]}`), _.querySelector("input").addEventListener("change", (A) => {
          A.target.checked ? i.add(h) : i.delete(h), d();
        }), $.append(_);
      });
    }
    p.querySelectorAll(".o-sort").forEach((b) => b.addEventListener("click", () => {
      const $ = b.dataset.key;
      c = { key: $, dir: c.key === $ && c.dir === "asc" ? "desc" : "asc" }, d(), u.querySelector(`.o-sort[data-key="${$}"]`).focus();
    })), u.replaceChildren(p);
  };
  return d(), u;
}
let J = 0;
function _e({ total: t = 42, page: r = 1, perPage: a = 10, perPageOptions: n = [10, 20, 50], noun: o = "bookings", onChange: e } = {}) {
  const s = document.createElement("nav");
  s.className = "o-pagination", s.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++J}`;
  let c = { page: r, perPage: a };
  const i = () => {
    const u = Math.max(1, Math.ceil(t / c.perPage));
    c.page = Math.min(Math.max(1, c.page), u);
    const d = t ? (c.page - 1) * c.perPage + 1 : 0, p = Math.min(t, c.page * c.perPage);
    s.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${d}–${p} of ${t} ${o}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${n.map((m) => `<option${m === c.perPage ? " selected" : ""}>${m}</option>`).join("")}</select>${v("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${c.page} of ${u}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${c.page === 1 ? " disabled" : ""}>${v("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${c.page === u ? " disabled" : ""}>${v("chevronRight")}</button>
      </div>`, s.querySelector("select").addEventListener("change", (m) => {
      c = { page: 1, perPage: Number(m.target.value) }, i(), e?.(c), s.querySelector("select").focus();
    }), s.querySelectorAll("[data-dir]").forEach((m) => m.addEventListener("click", () => {
      c.page += Number(m.dataset.dir), i(), e?.(c);
      const f = s.querySelector(`[data-dir="${m.dataset.dir}"]`);
      (f.disabled ? s.querySelector("[data-dir]:not([disabled])") : f)?.focus();
    }));
  };
  return i(), s;
}
const U = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function ge({
  tone: t = "info",
  title: r = "Bank statement imported",
  description: a = "42 entries matched, 3 need review.",
  showIcon: n = !0,
  actionLabel: o = "",
  closable: e = !0
} = {}) {
  const s = document.createElement("div");
  if (s.className = `o-alert o-alert--${t}`, s.setAttribute("role", t === "error" || t === "warning" ? "alert" : "status"), s.innerHTML = `${n ? `<span class="o-alert__icon">${v(U[t])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${r}</p>${a ? `<p class="o-alert__desc">${a}</p>` : ""}</div>`, o) {
    const l = document.createElement("div");
    l.className = "o-alert__actions", l.append(y({ label: o, variant: "outline" })), s.querySelector(".o-alert__content").append(l);
  }
  if (e) {
    const l = y({ label: "", variant: "ghost", startIcon: "x" });
    l.classList.add("o-btn--icon", "o-alert__close"), l.setAttribute("aria-label", "Close"), l.querySelector("span:not(.o-spinner)")?.remove(), l.addEventListener("click", () => s.remove()), s.append(l);
  }
  return s;
}
const x = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function K({ type: t = "success", title: r = "Voucher posted", description: a = "JV-0142 was posted to the general ledger.", actionLabel: n = "", onAction: o, onClose: e } = {}) {
  const s = document.createElement("div");
  s.className = `o-toast o-toast--${t}`, s.setAttribute("role", t === "error" ? "alert" : "status");
  const l = t === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : x[t] ? v(x[t]) : "";
  if (s.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${r}</p>${a ? `<p class="o-toast__desc">${a}</p>` : ""}</div>`, n) {
    const i = y({ label: n, variant: "outline" });
    i.classList.add("o-toast__action"), i.addEventListener("click", () => {
      o?.(), e?.();
    }), s.querySelector(".o-toast__content").append(i);
  }
  const c = y({ label: "", variant: "ghost", startIcon: "x" });
  return c.classList.add("o-btn--icon"), c.setAttribute("aria-label", "Close"), c.querySelector("span")?.remove(), c.addEventListener("click", () => e?.()), s.append(c), s;
}
function ye({ duration: t = 5e3, ...r } = {}) {
  let a = document.querySelector(".o-toaster");
  a || (a = document.createElement("section"), a.className = "o-toaster", a.setAttribute("aria-label", "Notifications"), document.body.append(a));
  let n;
  const o = () => {
    clearTimeout(n), e.classList.add("is-leaving"), setTimeout(() => e.remove(), 160);
  }, e = K({ ...r, onClose: o });
  a.append(e);
  const s = () => {
    r.type !== "loading" && t && (n = setTimeout(o, t));
  };
  return e.addEventListener("mouseenter", () => clearTimeout(n)), e.addEventListener("mouseleave", s), s(), o;
}
let O = 0;
const Z = () => {
  const t = y({ label: "", variant: "ghost", startIcon: "x" });
  return t.classList.add("o-btn--icon"), t.setAttribute("aria-label", "Close"), t.querySelector("span")?.remove(), t;
};
function k(t, {
  label: r = "",
  title: a = "Dialog title",
  description: n = "",
  body: o = "",
  primaryLabel: e = "Save",
  cancelLabel: s = "Cancel",
  tertiaryLabel: l = "",
  destructive: c = !1,
  footer: i = !0,
  closable: u = !0,
  onPrimary: d,
  onClose: p,
  prefix: m = "o-dialog"
} = {}) {
  const f = `${m}-${++O}`;
  t.setAttribute("aria-labelledby", `${f}-title`), n && t.setAttribute("aria-describedby", `${f}-desc`), t.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${r ? `<p class="o-dialog__label">${r}</p>` : ""}<h2 class="o-dialog__title" id="${f}-title">${a}</h2>${n ? `<p class="o-dialog__desc" id="${f}-desc">${n}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const g = t.querySelector(".o-dialog__body");
  if (typeof o == "string" ? g.innerHTML = o : o && g.append(o), o || g.remove(), u) {
    const b = Z();
    b.addEventListener("click", () => p?.()), t.querySelector("header").append(b);
  }
  if (i) {
    const b = document.createElement("footer");
    b.className = "o-dialog__footer", l && b.append(y({ label: l, variant: "ghost" }));
    const $ = document.createElement("span");
    if ($.className = "o-dialog__spacer", b.append($), s) {
      const _ = y({ label: s, variant: "outline" });
      _.addEventListener("click", () => p?.()), b.append(_);
    }
    const h = y({ label: e, variant: c ? "destructive" : "primary" });
    h.addEventListener("click", () => d?.()), b.append(h), t.append(b);
  }
  return t;
}
function Ee({ size: t = "md", ...r } = {}) {
  const a = document.createElement("div");
  return a.className = `o-dialog o-dialog--${t}`, a.setAttribute("role", "dialog"), k(a, r);
}
function ke({ size: t = "md", onPrimary: r, onClose: a, ...n } = {}) {
  const o = document.activeElement, e = document.createElement("dialog");
  e.className = `o-dialog o-dialog--${t}`;
  const s = () => {
    e.close();
  };
  return e.addEventListener("close", () => {
    e.remove(), a?.(), o?.focus?.();
  }), k(e, { ...n, onClose: s, onPrimary: () => {
    r?.(), s();
  } }), document.body.append(e), e.showModal(), s;
}
const z = { destructive: "trash", warning: "triangle", info: "info" }, T = (t, r) => (t.classList.add("o-alert-dialog", `o-alert-dialog--${r}`), t.querySelector(".o-dialog__header").insertAdjacentHTML("afterbegin", `<span class="o-alert-dialog__icon" aria-hidden="true">${v(z[r])}</span>`), t);
function Me({ tone: t = "destructive", title: r = "Delete JV-0142?", description: a = "This removes the voucher and its 3 lines. You can't undo this.", actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  const e = document.createElement("div");
  return e.className = "o-dialog", e.setAttribute("role", "alertdialog"), k(e, { title: r, description: a, primaryLabel: n, cancelLabel: o, destructive: t === "destructive", closable: !1 }), T(e, t);
}
function Ae({ tone: t = "destructive", title: r, description: a, actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  return new Promise((e) => {
    const s = document.activeElement, l = document.createElement("dialog");
    l.className = "o-dialog", l.setAttribute("role", "alertdialog");
    let c = !1;
    k(l, {
      title: r,
      description: a,
      primaryLabel: n,
      cancelLabel: o,
      destructive: t === "destructive",
      closable: !1,
      onClose: () => l.close(),
      onPrimary: () => {
        c = !0, l.close();
      }
    }), T(l, t), l.addEventListener("close", () => {
      l.remove(), s?.focus?.(), e(c);
    }), document.body.append(l), l.showModal(), l.querySelector(".o-dialog__footer .o-btn--outline")?.focus();
  });
}
function W({ items: t = [{ label: "Edit", icon: "pencil" }, { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" }, { label: "Export PDF", icon: "download" }, { divider: !0 }, { label: "Delete", icon: "trash", destructive: !0 }], label: r = "Actions" } = {}) {
  const a = document.createElement("div");
  return a.className = "o-menu", a.setAttribute("role", "menu"), a.setAttribute("aria-label", r), t.forEach((n) => {
    if (n.divider) {
      const e = document.createElement("div");
      e.className = "o-menu__divider", e.setAttribute("role", "separator"), a.append(e);
      return;
    }
    if (n.group) {
      const e = document.createElement("div");
      e.className = "o-menu__group", e.textContent = n.group, e.setAttribute("role", "presentation"), a.append(e);
      return;
    }
    const o = document.createElement("div");
    if (o.className = `o-menu__item${n.destructive ? " o-menu__item--destructive" : ""}`, o.setAttribute("role", "menuitem"), o.tabIndex = -1, n.disabled && o.setAttribute("aria-disabled", "true"), o.innerHTML = `${n.icon ? v(n.icon) : ""}<span class="o-menu__label"><span>${n.label}</span>${n.description ? `<span class="o-menu__desc">${n.description}</span>` : ""}</span>`, n.shortcut) {
      const e = j({ keys: n.shortcut, size: "sm" });
      o.append(e);
    }
    o._onSelect = n.onSelect, a.append(o);
  }), a;
}
function we(t, r = {}) {
  t.setAttribute("aria-haspopup", "menu"), t.setAttribute("aria-expanded", "false");
  let a = null;
  const n = () => [...a.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')], o = (l = !0) => {
    a && (a.remove(), a = null, t.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", e, !0), l && t.focus());
  }, e = (l) => {
    a && !a.contains(l.target) && !t.contains(l.target) && o(!1);
  }, s = (l = !0) => {
    a = W(r), a.classList.add("o-menu--floating"), document.body.append(a);
    const c = t.getBoundingClientRect();
    a.style.top = `${c.bottom + window.scrollY + 4}px`, a.style.left = `${Math.min(c.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - a.offsetWidth - 8)}px`, t.setAttribute("aria-expanded", "true");
    const i = n();
    (l ? i[0] : i.at(-1))?.focus(), a.addEventListener("keydown", (u) => {
      const d = n(), p = d.indexOf(document.activeElement);
      u.key === "ArrowDown" && (u.preventDefault(), d[(p + 1) % d.length].focus()), u.key === "ArrowUp" && (u.preventDefault(), d[(p - 1 + d.length) % d.length].focus()), u.key === "Home" && (u.preventDefault(), d[0].focus()), u.key === "End" && (u.preventDefault(), d.at(-1).focus()), (u.key === "Escape" || u.key === "Tab") && (u.preventDefault(), o()), (u.key === "Enter" || u.key === " ") && (u.preventDefault(), document.activeElement.click());
    }), a.addEventListener("click", (u) => {
      const d = u.target.closest(".o-menu__item");
      if (!d || d.getAttribute("aria-disabled") === "true") return;
      const p = d._onSelect;
      o(), p?.();
    }), setTimeout(() => document.addEventListener("pointerdown", e, !0));
  };
  return t.addEventListener("click", () => a ? o() : s()), t.addEventListener("keydown", (l) => {
    l.key === "ArrowDown" && (l.preventDefault(), a || s(!0)), l.key === "ArrowUp" && (l.preventDefault(), a || s(!1));
  }), { close: o };
}
let Y = 0;
function Le({
  options: t = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging"],
  selection: r = "single",
  selected: a = ["Theta Dye Works"],
  addNewLabel: n = "",
  emptyText: o = "No matches",
  label: e = "Options",
  onChange: s
} = {}) {
  const l = `o-opts-${++Y}`, c = document.createElement("ul");
  c.className = "o-options", c.id = l, c.setAttribute("role", "listbox"), c.setAttribute("aria-label", e), r === "multiple" && c.setAttribute("aria-multiselectable", "true");
  let i = new Set(a);
  const u = t.map((p) => typeof p == "string" ? { label: p, value: p } : { value: p.label, ...p }), d = () => {
    if (c.innerHTML = "", u.length || (c.innerHTML = `<li class="o-options__empty" role="presentation">${o}</li>`), u.forEach((p, m) => {
      const f = document.createElement("li");
      f.className = "o-option", f.id = `${l}-${m}`, f.setAttribute("role", "option"), f.setAttribute("aria-selected", String(i.has(p.value))), p.disabled && f.setAttribute("aria-disabled", "true"), f.innerHTML = `<span class="o-menu__label">${p.label}</span>${v("check", "o-icon o-option__check")}`, f.addEventListener("mousedown", (g) => g.preventDefault()), f.addEventListener("click", () => {
        p.disabled || (r === "multiple" ? i.has(p.value) ? i.delete(p.value) : i.add(p.value) : i = /* @__PURE__ */ new Set([p.value]), d(), s?.(r === "multiple" ? [...i] : p.value));
      }), c.append(f);
    }), n) {
      const p = document.createElement("li");
      p.className = "o-option o-option--add", p.setAttribute("role", "option"), p.setAttribute("aria-selected", "false"), p.innerHTML = `${v("plus")}<span class="o-menu__label">${n}</span>`, c.append(p);
    }
  };
  return c.setOptions = (p) => {
    u.splice(0, u.length, ...p.map((m) => typeof m == "string" ? { label: m, value: m } : { value: m.label, ...m })), d();
  }, c.setSelected = (p) => {
    i = new Set(p), d();
  }, d(), c;
}
function Se({
  steps: t = [{ label: "Approval 1 · Merchandising", helper: "Approved by Rahim · 12 Jul", state: "complete" }, { label: "Approval 2 · Accounts", helper: "Waiting for Karim", state: "current" }, { label: "Approval 3 · Management", helper: "Not started", state: "upcoming" }],
  orientation: r = "horizontal",
  label: a = "Approval progress"
} = {}) {
  const n = document.createElement("ol");
  n.className = `o-stepper${r === "vertical" ? " o-stepper--vertical" : ""}`, n.setAttribute("aria-label", a);
  const o = { complete: "Done", current: "Current step", upcoming: "Not started", error: "Rejected" };
  return t.forEach((e, s) => {
    const l = document.createElement("li");
    l.className = `o-step o-step--${e.state}`, e.state === "current" && l.setAttribute("aria-current", "step");
    const c = e.state === "complete" ? v("check") : e.state === "error" ? v("x") : e.state === "current" ? "" : String(s + 1);
    l.innerHTML = `<div class="o-step__track"><span class="o-step__dot" aria-hidden="true">${c}</span><span class="o-step__line"></span></div>
      <div class="o-step__text"><span class="o-step__label">${e.label}<span style="position:absolute;left:-9999px">, ${o[e.state]}</span></span>${e.helper ? `<span class="o-step__helper">${e.helper}</span>` : ""}</div>`, n.append(l);
  }), n;
}
const X = { created: "plus", updated: "pencil", approved: "check", rejected: "x" };
function xe({
  items: t = [{ type: "approved", title: "Rahim approved the booking", meta: "Approval 1 of 3 · Today, 10:42" }, { type: "updated", title: "Sajal updated the booking · Rev. 1", meta: "Finish qty 10.76 → 12.00 kg · Yesterday, 16:05" }, { type: "rejected", title: "Karim rejected the booking", meta: "Reason: quantity mismatch · Yesterday, 11:20" }, { type: "created", title: "Sajal created the booking", meta: "08 Jul 2024, 09:15" }],
  label: r = "History"
} = {}) {
  const a = document.createElement("ol");
  return a.className = "o-timeline", a.setAttribute("aria-label", r), a.innerHTML = t.map((n) => `<li class="o-tl-item o-tl-item--${n.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${v(X[n.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${n.title}</span>${n.meta ? `<span class="o-tl-item__meta">${n.meta}</span>` : ""}</div></li>`).join(""), a;
}
function Ne({ title: t = "Bank details", description: r = "Payments are made from this account.", fields: a = [], columns: n = 1 } = {}) {
  const o = document.createElement("fieldset");
  o.className = "o-fieldset", o.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${t}</span>${r ? `<span class="o-fieldset__desc">${r}</span>` : ""}</legend><div class="o-fieldset__content"></div>`;
  const e = o.querySelector(".o-fieldset__content");
  return e.style.setProperty("--fs-cols", n), a.forEach((s) => e.append(s)), o;
}
function Te({ size: t = "md", ...r } = {}) {
  const a = document.createElement("div");
  return a.className = `o-dialog o-sheet o-dialog--${t}`, a.setAttribute("role", "dialog"), k(a, { prefix: "o-sheet", ...r });
}
function De({ size: t = "md", onPrimary: r, onClose: a, ...n } = {}) {
  const o = document.activeElement, e = document.createElement("dialog");
  e.className = `o-dialog o-sheet o-dialog--${t}`;
  const s = () => e.close();
  return e.addEventListener("close", () => {
    e.remove(), a?.(), o?.focus?.();
  }), k(e, { prefix: "o-sheet", ...n, onClose: s, onPrimary: () => {
    r?.(), s();
  } }), document.body.append(e), e.showModal(), s;
}
function G({ items: t = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const r = document.createElement("nav");
  return r.className = "o-breadcrumb", r.setAttribute("aria-label", "Breadcrumb"), r.innerHTML = `<ol>${t.map((a, n) => n < t.length - 1 ? `<li><a href="#">${a}</a>${v("chevronRight")}</li>` : `<li><span aria-current="page">${a}</span></li>`).join("")}</ol>`, r;
}
function Q({ tabs: t = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: r = 0, onChange: a, label: n = "Sections" } = {}) {
  const o = document.createElement("div");
  o.className = "o-tabs", o.setAttribute("role", "tablist"), o.setAttribute("aria-label", n);
  const e = (s, l) => {
    o.querySelectorAll(".o-tab").forEach((c, i) => {
      c.setAttribute("aria-selected", String(s === i)), c.tabIndex = s === i ? 0 : -1, s === i && l && c.focus();
    }), a?.(s);
  };
  return t.forEach((s, l) => {
    const c = document.createElement("button");
    c.type = "button", c.className = "o-tab", c.setAttribute("role", "tab"), c.textContent = s.label, s.count !== void 0 && c.append(E({ label: String(s.count), tone: "neutral" })), c.addEventListener("click", () => e(l)), c.addEventListener("keydown", (i) => {
      const u = t.length;
      i.key === "ArrowRight" && (i.preventDefault(), e((l + 1) % u, !0)), i.key === "ArrowLeft" && (i.preventDefault(), e((l - 1 + u) % u, !0)), i.key === "Home" && (i.preventDefault(), e(0, !0)), i.key === "End" && (i.preventDefault(), e(u - 1, !0));
    }), o.append(c);
  }), o.querySelectorAll(".o-tab").forEach((s, l) => {
    s.setAttribute("aria-selected", String(l === r)), s.tabIndex = l === r ? 0 : -1;
  }), o;
}
function qe({
  breadcrumb: t = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: r = "Journal voucher JV-0142",
  status: a = "Draft",
  statusTone: n = "warning",
  meta: o = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: e = "Save draft",
  primaryLabel: s = "Submit for approval",
  primaryIcon: l = "send",
  showMore: c = !0,
  tabs: i = !0
} = {}) {
  const u = document.createElement("header");
  u.className = `o-page-header${i ? "" : " o-page-header--no-tabs"}`, t?.length && u.append(G({ items: t }));
  const d = document.createElement("div");
  d.className = "o-page-header__row", d.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${r}</h1></div><div class="o-page-header__actions"></div>`, a && d.firstElementChild.append(E({ label: a, tone: n, size: "md" }));
  const p = d.lastElementChild;
  if (c) {
    const m = y({ label: "", variant: "outline", startIcon: "more" });
    m.classList.add("o-btn--icon"), m.setAttribute("aria-label", "More actions"), m.querySelector("span")?.remove(), p.append(m);
  }
  if (e && p.append(y({ label: e, variant: "outline" })), s && p.append(y({ label: s, startIcon: l })), u.append(d), o) {
    const m = document.createElement("p");
    m.className = "o-page-header__meta", m.textContent = o, u.append(m);
  }
  return i && u.append(Q(Array.isArray(i) ? { tabs: i } : {})), u;
}
const ee = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], te = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger" },
  { group: "Reports" }
];
function He({ brand: t = "Kestrel", product: r = "ERP", modules: a = ee, activeModule: n = 1, title: o = "Accounts & Finance", nav: e = te } = {}) {
  const s = document.createElement("aside");
  s.className = "o-sidebar", s.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${t[0]}</span>${t} <span>${r}</span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${a.map(([i, u], d) => `<button type="button" class="o-rail-item"${d === n ? ' aria-current="true"' : ""}>${v(i)}<span>${u}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${o}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${o}</h2></div><div data-nav></div></nav></div>`;
  const l = y({ label: "", variant: "ghost", startIcon: "panel" });
  l.classList.add("o-btn--icon"), l.setAttribute("aria-label", "Collapse sidebar"), l.querySelector("span")?.remove(), s.querySelector(".o-sidebar__head").append(l);
  const c = s.querySelector("[data-nav]");
  return e.forEach((i, u) => {
    if (i.group) {
      const m = document.createElement("p");
      m.className = "o-sidebar__group", m.textContent = i.group, c.append(m);
      return;
    }
    if (!i.items) {
      const m = document.createElement("a");
      m.href = "#", m.className = "o-side-item", m.innerHTML = `<span>${i.label}</span>`, i.current && m.setAttribute("aria-current", "page"), c.append(m);
      return;
    }
    const d = document.createElement("button");
    d.type = "button", d.className = "o-side-item", d.setAttribute("aria-expanded", String(!!i.open)), d.setAttribute("aria-controls", `o-tree-${u}`), d.innerHTML = `<span>${i.label}</span>${v("chevronDown")}`;
    const p = document.createElement("ul");
    p.className = "o-side-tree", p.id = `o-tree-${u}`, p.hidden = !i.open, i.items.forEach((m) => {
      const f = document.createElement("li");
      f.innerHTML = `<a href="#" class="o-side-sub"${m.current ? ' aria-current="page"' : ""}><span>${m.label}</span></a>`, m.count && f.querySelector("span").append(E({ label: String(m.count), tone: "neutral" })), p.append(f);
    }), d.addEventListener("click", () => {
      const m = d.getAttribute("aria-expanded") !== "true";
      d.setAttribute("aria-expanded", String(m)), p.hidden = !m;
    }), c.append(d, p);
  }), s.querySelectorAll(".o-rail-item").forEach((i) => i.addEventListener("click", () => {
    s.querySelectorAll(".o-rail-item").forEach((u) => u.removeAttribute("aria-current")), i.setAttribute("aria-current", "true");
  })), s;
}
function Ce({ placeholder: t = "Search vouchers, ledgers, parties…", notifications: r = 12, name: a = "Sajal Ahmed", role: n = "Accountant" } = {}) {
  const o = document.createElement("header");
  o.className = "o-header";
  const e = a.split(" ").map((i) => i[0]).join("").slice(0, 2).toUpperCase();
  o.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${v("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${t}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${e}</span><span class="o-user__text"><span class="o-user__name">${a}</span><span class="o-user__role">${n}</span></span>${v("chevronDown")}</button></div>`;
  const s = y({ label: "", variant: "ghost", startIcon: "bell" });
  s.classList.add("o-btn--icon"), s.querySelector("span")?.remove(), s.setAttribute("aria-label", r ? `Notifications, ${r} unread` : "Notifications");
  const l = o.querySelector(".o-notify");
  if (l.append(s), r) {
    const i = document.createElement("span");
    i.className = "o-notify__badge", i.setAttribute("aria-hidden", "true"), i.textContent = r > 99 ? "99+" : r, l.append(i);
  }
  const c = o.querySelector("input");
  return document.addEventListener("keydown", (i) => {
    (i.ctrlKey || i.metaKey) && i.key.toLowerCase() === "k" && o.isConnected && (i.preventDefault(), c.focus());
  }), o;
}
export {
  ge as Alert,
  Me as AlertDialog,
  ue as Avatar,
  E as Badge,
  G as Breadcrumb,
  y as Button,
  ce as Card,
  w as Checkbox,
  he as DescriptionList,
  Ee as Dialog,
  be as EmptyState,
  Ne as Fieldset,
  Ce as Header,
  ne as Input,
  j as Kbd,
  W as Menu,
  ie as NumberInput,
  Le as OptionList,
  qe as PageHeader,
  _e as Pagination,
  ve as ProgressBar,
  re as RadioGroup,
  oe as Select,
  Te as Sheet,
  He as Sidebar,
  pe as Skeleton,
  me as Spinner,
  de as Stat,
  Se as Stepper,
  le as Switch,
  $e as Table,
  Q as Tabs,
  se as Textarea,
  xe as Timeline,
  K as Toast,
  V as Tooltip,
  fe as addTooltip,
  we as attachMenu,
  v as icon,
  ae as iconNames,
  Ae as openAlertDialog,
  ke as openDialog,
  De as openSheet,
  ye as showToast
};
