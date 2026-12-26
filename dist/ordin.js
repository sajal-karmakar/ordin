const Y = {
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
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  upload: '<path d="M12 16V5"/><path d="m7 10 5-5 5 5"/><path d="M5 20h14"/>',
  file: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m20.5 16-5-5-9 8.5"/>',
  chevronLeft: '<path d="m15 6-6 6 6 6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  arrowsUpDown: '<path d="m7 9 5-5 5 5M7 15l5 5 5-5"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
}, Ee = Object.keys(Y), _ = (e, r = "o-icon") => `<svg class="${r}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Y[e] || ""}</svg>`;
function k({ label: e = "Button", variant: r = "primary", startIcon: a = "", endIcon: n = "", disabled: o = !1, loading: t = !1 } = {}) {
  const s = document.createElement("button");
  s.type = "button", s.className = `o-btn o-btn--${r}${t ? " o-btn--loading" : ""}`, s.disabled = o, t && s.setAttribute("aria-busy", "true");
  const l = t ? '<span class="o-spinner" aria-hidden="true"></span>' : a ? _(a) : "";
  return s.innerHTML = `${l}<span>${e}</span>${n && !t ? _(n) : ""}`, s;
}
let z = 0;
function ke({
  label: e = "Label",
  value: r = "",
  placeholder: a = "Placeholder",
  helper: n = "",
  state: o = "default",
  required: t = !1,
  optional: s = !1,
  leadingIcon: l = "",
  prefix: d = "",
  suffix: i = "",
  type: u = "text"
} = {}) {
  const c = `o-input-${++z}`, f = document.createElement("div");
  f.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`;
  const p = o === "error" || o === "warning" ? _("alert", "o-icon o-input__status") : "", v = n ? `${c}-help` : "";
  return f.innerHTML = `
    <label class="o-field__label" for="${c}">${e}${t ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${s ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? _(l) : ""}${d ? `<span class="o-input__affix">${d}</span>` : ""}
      <input id="${c}" type="${u}" placeholder="${a}"${v ? ` aria-describedby="${v}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${t ? " required" : ""}>
      ${i ? `<span class="o-input__affix">${i}</span>` : ""}${p}
    </div>
    ${n ? `<span class="o-field__helper" id="${v}">${n}</span>` : ""}`, f.querySelector("input").value = r, f;
}
let J = 0;
function Me({
  label: e = "Bank account",
  options: r = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: a = "",
  placeholder: n = "Select an option",
  helper: o = "",
  state: t = "default",
  required: s = !1
} = {}) {
  const l = `o-select-${++J}`, d = o ? `${l}-help` : "", i = document.createElement("div");
  i.className = `o-field${t !== "default" ? ` o-field--${t}` : ""}`, i.innerHTML = `<label class="o-field__label" for="${l}">${e}${s ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${s ? " required" : ""}${t === "disabled" || t === "readonly" ? " disabled" : ""}${t === "error" ? ' aria-invalid="true"' : ""}${d ? ` aria-describedby="${d}"` : ""}>
      <option value="" disabled>${n}</option>${r.map((f) => `<option>${f}</option>`).join("")}</select>${_("chevronDown")}</div>
    ${o ? `<span class="o-field__helper" id="${d}">${o}</span>` : ""}`;
  const u = i.querySelector("select");
  u.value = a;
  const c = () => i.querySelector(".o-select").classList.toggle("o-select--empty", !u.value);
  return u.addEventListener("change", c), c(), i;
}
function F({ label: e = "Include VAT", description: r = "", checked: a = !1, state: n = "default" } = {}) {
  const o = document.createElement("label");
  o.className = `o-check${n !== "default" ? ` o-check--${n}` : ""}`, o.innerHTML = `<span class="o-check__control"><input type="checkbox"${n === "disabled" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${_("check", "o-icon o-icon--check")}${_("minus", "o-icon o-icon--minus")}</span></span>${e || r ? `<span class="o-check__content">${e ? `<span class="o-check__label">${e}</span>` : ""}${r ? `<span class="o-check__desc">${r}</span>` : ""}</span>` : ""}`;
  const t = o.querySelector("input");
  return t.checked = a === !0, t.indeterminate = a === "indeterminate", n === "readonly" && t.addEventListener("click", (s) => s.preventDefault()), e || t.setAttribute("aria-label", "Select"), o;
}
let O = 0;
function we({ label: e = "Remarks", value: r = "", placeholder: a = "Write remarks", helper: n = "", state: o = "default", required: t = !1, optional: s = !1, maxLength: l = 0, rows: d = 3 } = {}) {
  const i = `o-textarea-${++O}`, u = n ? `${i}-help` : "", c = document.createElement("div");
  c.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`, c.innerHTML = `<label class="o-field__label" for="${i}">${e}${t ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${s ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${i}" rows="${d}" placeholder="${a}"${u ? ` aria-describedby="${u}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${t ? " required" : ""}></textarea></div>
    ${n || l ? `<div class="o-field__foot">${n ? `<span class="o-field__helper" id="${u}">${n}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const f = c.querySelector("textarea");
  f.value = r;
  const p = c.querySelector(".o-field__counter"), v = () => {
    if (!p) return;
    const g = f.value.length;
    p.textContent = `${g}/${l}`, p.classList.toggle("is-over", g > l);
  };
  return f.addEventListener("input", v), v(), c;
}
let K = 0;
function Le({
  label: e = "Payment method",
  options: r = ["Cash", "Bank transfer", "Cheque"],
  value: a = "Bank transfer",
  orientation: n = "vertical",
  state: o = "default",
  helper: t = "",
  required: s = !1,
  onChange: l
} = {}) {
  const d = `o-radio-${++K}`, i = document.createElement("fieldset");
  i.className = `o-radio-group o-radio-group--${n}${o !== "default" ? ` o-radio-group--${o}` : ""}`, t && i.setAttribute("aria-describedby", `${d}-help`);
  const u = r.map((c) => typeof c == "string" ? { label: c } : c);
  return i.innerHTML = `<legend>${e}${s ? '<span class="o-field__required" aria-hidden="true"> *</span>' : ""}</legend>
    <div class="o-radio-group__options">${u.map((c) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${d}" value="${c.label}"${c.label === a ? " checked" : ""}${o === "disabled" ? " disabled" : ""}${s ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${c.label}</span>${c.description ? `<span class="o-radio__desc">${c.description}</span>` : ""}</span></label>`).join("")}</div>
    ${t ? `<span class="o-field__helper" id="${d}-help">${t}</span>` : ""}`, i.querySelectorAll("input").forEach((c) => {
    o === "readonly" && (c.setAttribute("aria-readonly", "true"), c.addEventListener("click", (f) => f.preventDefault())), o === "error" && c.setAttribute("aria-invalid", "true"), c.addEventListener("change", () => l?.(c.value));
  }), i;
}
function Ae({ label: e = "Email on approval", description: r = "", checked: a = !1, state: n = "default", labelPosition: o = "right", onChange: t } = {}) {
  const s = document.createElement("label");
  s.className = `o-switch${o === "left" ? " o-switch--left" : ""}${n !== "default" ? ` o-switch--${n}` : ""}`, s.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${a ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${e}</span>${r ? `<span class="o-switch__desc">${r}</span>` : ""}</span>`;
  const l = s.querySelector("input");
  return n === "readonly" && l.addEventListener("click", (d) => d.preventDefault()), l.addEventListener("change", () => t?.(l.checked)), s;
}
let Z = 0;
const j = (e, r) => Number.isFinite(e) ? e.toLocaleString("en-IN", { minimumFractionDigits: r, maximumFractionDigits: r }) : "", q = (e) => {
  const r = parseFloat(String(e).replace(/,/g, ""));
  return Number.isFinite(r) ? r : NaN;
};
function Se({
  label: e = "Amount",
  value: r = "",
  placeholder: a = "0.00",
  decimals: n = 2,
  currencies: o = [],
  currency: t = "BDT",
  prefix: s = "",
  suffix: l = "",
  helper: d = "",
  state: i = "default",
  required: u = !1,
  min: c,
  max: f
} = {}) {
  const p = `o-number-${++Z}`, v = d ? `${p}-help` : "", g = document.createElement("div");
  g.className = `o-field o-number${i !== "default" ? ` o-field--${i}` : ""}`;
  const m = o.length ? `<span class="o-number__prefix"><select aria-label="Currency"${i === "readonly" || i === "disabled" ? " disabled" : ""}>${o.map((h) => `<option${h === t ? " selected" : ""}>${h}</option>`).join("")}</select>${_("chevronDown")}</span>` : "";
  g.innerHTML = `<label class="o-field__label" for="${p}">${e}${u ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${m}${!m && s ? `<span class="o-input__affix">${s}</span>` : ""}<input id="${p}" type="text" inputmode="decimal" autocomplete="off" placeholder="${a}"${v ? ` aria-describedby="${v}"` : ""}${i === "error" ? ' aria-invalid="true"' : ""}${i === "readonly" ? " readonly" : ""}${i === "disabled" ? " disabled" : ""}${u ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${d ? `<span class="o-field__helper" id="${v}">${d}</span>` : ""}`;
  const b = g.querySelector("input");
  return b.value = r === "" ? "" : j(q(r), n), b.addEventListener("focus", () => {
    const h = q(b.value);
    Number.isFinite(h) && (b.value = String(h));
  }), b.addEventListener("blur", () => {
    let h = q(b.value);
    if (!Number.isFinite(h)) {
      b.value = "";
      return;
    }
    c !== void 0 && (h = Math.max(c, h)), f !== void 0 && (h = Math.min(f, h)), b.value = j(h, n);
  }), b.addEventListener("keydown", (h) => {
    if (h.key !== "ArrowUp" && h.key !== "ArrowDown") return;
    h.preventDefault();
    const y = (Number.isFinite(q(b.value)) ? q(b.value) : 0) + (h.key === "ArrowUp" ? 1 : -1);
    b.value = String(f !== void 0 ? Math.min(f, c !== void 0 ? Math.max(c, y) : y) : c !== void 0 ? Math.max(c, y) : y);
  }), g;
}
function D({ label: e = "Badge", variant: r = "subtle", tone: a = "neutral", size: n = "sm", dot: o = !1, iconName: t = "" } = {}) {
  const s = document.createElement("span");
  return s.className = `o-badge o-badge--${r} o-badge--${a}${n === "md" ? " o-badge--md" : ""}`, s.innerHTML = `${o ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${t ? _(t) : ""}<span>${e}</span>`, s;
}
function xe({
  title: e = "Monthly budget",
  description: r = "Accounts & Finance · Nov 2026",
  body: a = "",
  size: n = "default",
  clickable: o = !1,
  href: t = "#",
  actionIcon: s = "",
  actionLabel: l = "More actions",
  primaryLabel: d = "",
  secondaryLabel: i = ""
} = {}) {
  const u = document.createElement(o ? "a" : "section");
  if (u.className = `o-card${n === "sm" ? " o-card--sm" : ""}${o ? " o-card--clickable" : ""}`, o && (u.href = t), u.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${e}</h3>${r ? `<p class="o-card__desc">${r}</p>` : ""}</div></div>`, s && !o) {
    const c = k({ label: "", variant: "ghost", startIcon: s });
    c.classList.add("o-btn--icon"), c.setAttribute("aria-label", l), c.querySelector("span")?.remove(), u.firstElementChild.append(c);
  }
  if (a) {
    const c = document.createElement("div");
    c.className = "o-card__content", typeof a == "string" ? c.innerHTML = a : c.append(a), u.append(c);
  }
  if ((d || i) && !o) {
    const c = document.createElement("div");
    c.className = "o-card__footer", i && c.append(k({ label: i, variant: "outline" })), d && c.append(k({ label: d })), u.append(c);
  }
  return u;
}
function De({ value: e = "৳ 12,34,567", delta: r = "12%", trend: a = "up", good: n = !0, compare: o = "vs last month" } = {}) {
  const t = document.createElement("div");
  t.className = "o-stat", t.innerHTML = `<span class="o-stat__value">${e}</span><span class="o-stat__trend"></span>`;
  const s = t.querySelector(".o-stat__trend");
  return s.append(D({ label: `${a === "up" ? "▲" : "▼"} ${r}`, tone: n ? "success" : "error" })), s.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${o}</span>`), t;
}
function Ne({ name: e = "Sajal Ahmed", src: r = "", size: a = "md" } = {}) {
  const n = document.createElement("span");
  n.className = `o-avatar o-avatar--${a}${r ? " o-avatar--image" : ""}`;
  const o = e.split(/\s+/).filter(Boolean).map((t) => t[0]).join("").slice(0, 2).toUpperCase();
  if (r) {
    const t = document.createElement("img");
    t.alt = e, t.src = r, t.onerror = () => {
      t.remove(), n.innerHTML = _("user");
    }, n.append(t);
  } else o ? (n.textContent = o, n.setAttribute("role", "img"), n.setAttribute("aria-label", e)) : n.innerHTML = _("user");
  return n;
}
function W({ keys: e = "Ctrl K", size: r = "md" } = {}) {
  const a = document.createElement("span");
  return a.className = "o-kbd-group", a.innerHTML = e.split(" ").map((n) => `<kbd class="o-kbd${r === "sm" ? " o-kbd--sm" : ""}">${n}</kbd>`).join(""), a;
}
function Te({ shape: e = "line", width: r = "" } = {}) {
  const a = document.createElement("span");
  return a.className = `o-skeleton o-skeleton--${e}`, a.setAttribute("aria-hidden", "true"), r && (a.style.width = typeof r == "number" ? `${r}px` : r), a;
}
function qe({ size: e = "sm", tone: r = "brand", label: a = "Loading" } = {}) {
  const n = document.createElement("span");
  return n.className = `o-spin o-spin--${e} o-spin--${r}`, n.setAttribute("role", "status"), n.setAttribute("aria-label", a), n;
}
const X = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function He({ type: e = "no-data", size: r = "sm", title: a = "No vouchers yet", description: n = "Vouchers you create will appear here.", actionLabel: o = "New voucher", actionIcon: t = "plus", linkLabel: s = "" } = {}) {
  const l = document.createElement("div");
  if (l.className = `o-empty o-empty--${r}${e === "error" ? " o-empty--error" : ""}`, l.innerHTML = `<span class="o-empty__media" aria-hidden="true">${_(X[e])}</span><div><p class="o-empty__title">${a}</p>${n ? `<p class="o-empty__desc">${n}</p>` : ""}</div>`, o || s) {
    const d = document.createElement("div");
    d.className = "o-empty__actions", o && d.append(k({ label: o, variant: "outline", startIcon: t })), s && d.append(k({ label: s, variant: "link" })), l.append(d);
  }
  return l;
}
const G = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function Ce({
  items: e = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: r = 1,
  orientation: a = "horizontal",
  size: n = "md"
} = {}) {
  const o = document.createElement("dl");
  return o.className = `o-dl${a === "vertical" ? " o-dl--vertical" : ""}${n === "sm" ? " o-dl--sm" : ""}${r > 1 ? " o-dl--multi" : ""}`, o.style.setProperty("--dl-cols", r), e.forEach((t) => {
    const s = document.createElement("div");
    s.className = "o-dl__item", s.innerHTML = `<dt>${t.label}</dt><dd${t.type === "amount" ? ' class="o-dl__amount"' : ""}>${t.type === "link" ? `<a href="#">${t.value}</a>` : t.type === "badge" ? "" : t.value}</dd>`, t.type === "badge" && s.querySelector("dd").append(D({ label: t.value, tone: G[t.value] || "neutral" })), o.append(s);
  }), o;
}
let Q = 0;
function ee({ text: e = "Edit voucher", shortcut: r = "", side: a = "top" } = {}) {
  const n = document.createElement("span");
  return n.className = "o-tooltip o-tooltip--static", n.dataset.side = a, n.innerHTML = `${e}${r ? `<span class="o-tooltip__shortcut">${r}</span>` : ""}`, n;
}
function Pe(e, { text: r, shortcut: a = "", side: n = "top", delay: o = 300 } = {}) {
  const t = ee({ text: r, shortcut: a, side: n });
  t.classList.remove("o-tooltip--static"), t.id = `o-tip-${++Q}`, t.setAttribute("role", "tooltip"), e.setAttribute("aria-describedby", t.id);
  let s;
  const l = () => {
    const u = e.getBoundingClientRect(), c = t.getBoundingClientRect(), f = window.scrollX, p = window.scrollY, v = 8, g = {
      top: [u.top - c.height - v, u.left + u.width / 2 - c.width / 2],
      bottom: [u.bottom + v, u.left + u.width / 2 - c.width / 2],
      left: [u.top + u.height / 2 - c.height / 2, u.left - c.width - v],
      right: [u.top + u.height / 2 - c.height / 2, u.right + v]
    }[n];
    t.style.top = `${g[0] + p}px`, t.style.left = `${Math.max(4, g[1] + f)}px`;
  }, d = () => {
    clearTimeout(s), s = setTimeout(() => {
      document.body.append(t), l();
    }, o);
  }, i = () => {
    clearTimeout(s), t.remove();
  };
  return e.addEventListener("mouseenter", d), e.addEventListener("mouseleave", i), e.addEventListener("focus", d), e.addEventListener("blur", i), e.addEventListener("keydown", (u) => {
    u.key === "Escape" && i();
  }), i;
}
function Fe({ label: e = "Uploading voucher file", value: r = 50, state: a = "active", helper: n = "84 / 168 rows", size: o = "md" } = {}) {
  const t = document.createElement("div");
  t.className = `o-progress o-progress--${a}${o === "sm" ? " o-progress--sm" : ""}`;
  const s = Math.round(Math.min(100, Math.max(0, a === "success" ? 100 : r))), l = a === "success" ? _("checkCircle") : a === "error" ? _("alert") : a === "indeterminate" ? "" : `<span class="o-progress__value">${s}%</span>`;
  return t.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${e}</span>${l}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${e}"${a === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s}"`}><div class="o-progress__fill" style="width:${s}%"></div></div>
    ${n ? `<span class="o-progress__helper">${n}</span>` : ""}`, t;
}
const R = (e) => Number(e).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), te = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function je({ columns: e, rows: r, selectable: a = !1, compact: n = !1, actions: o = !1, footer: t = !1, caption: s = "Journal vouchers" }) {
  let l = [...r], d = { key: null, dir: "asc" };
  const i = /* @__PURE__ */ new Set(), u = document.createElement("div");
  u.className = "o-table-wrap";
  const c = () => {
    const f = document.createElement("table");
    f.className = `o-table${n ? " o-table--compact" : ""}`;
    const p = d.key ? [...l].sort((m, b) => {
      const h = m[d.key], y = b[d.key], S = typeof h == "number" ? h - y : String(h).localeCompare(String(y));
      return d.dir === "asc" ? S : -S;
    }) : l, v = e.map((m) => {
      const b = m.type === "number" ? ' class="o-num"' : "";
      if (!m.sortable) return `<th scope="col"${b}>${m.label}</th>`;
      const h = d.key === m.key, y = h ? d.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${b} aria-sort="${y}"><button type="button" class="o-sort" data-key="${m.key}" data-active="${h}">${m.label}${_(h ? d.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), g = (m, b) => {
      const h = b[m.key];
      return m.type === "number" ? `<td class="o-num">${R(h)}</td>` : m.type === "link" ? `<td><a href="#">${h}</a></td>` : m.type === "muted" ? `<td class="o-muted">${h}</td>` : m.type === "status" ? `<td data-badge="${h}"></td>` : `<td>${h}</td>`;
    };
    if (f.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${s}</caption>
      <thead><tr>${a ? '<th class="o-cell-check" data-all></th>' : ""}${v}${o ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${p.map((m, b) => `<tr data-i="${l.indexOf(m)}" aria-selected="${i.has(l.indexOf(m))}">${a ? '<td class="o-cell-check" data-check></td>' : ""}${e.map((h) => g(h, m)).join("")}${o ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${m[e[0].key]}">${_("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${m[e[0].key]}">${_("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${m[e[0].key]}">${_("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${t ? `<tfoot><tr>${a ? "<td></td>" : ""}${e.map((m, b) => m.type === "number" ? `<td class="o-num">${R(l.reduce((h, y) => h + y[m.key], 0))}</td>` : `<td>${b === 0 ? "Total" : ""}</td>`).join("")}${o ? "<td></td>" : ""}</tr></tfoot>` : ""}`, f.querySelectorAll("[data-badge]").forEach((m) => m.append(D({ label: m.dataset.badge, tone: te[m.dataset.badge] || "neutral" }))), a) {
      const m = F({ label: "", checked: i.size === 0 ? !1 : i.size === l.length ? !0 : "indeterminate" });
      m.querySelector("input").setAttribute("aria-label", "Select all rows"), m.querySelector("input").addEventListener("change", (b) => {
        l.forEach((h, y) => b.target.checked ? i.add(y) : i.delete(y)), c();
      }), f.querySelector("[data-all]").append(m), f.querySelectorAll("[data-check]").forEach((b) => {
        const h = Number(b.parentElement.dataset.i), y = F({ label: "", checked: i.has(h) });
        y.querySelector("input").setAttribute("aria-label", `Select ${l[h][e[0].key]}`), y.querySelector("input").addEventListener("change", (S) => {
          S.target.checked ? i.add(h) : i.delete(h), c();
        }), b.append(y);
      });
    }
    f.querySelectorAll(".o-sort").forEach((m) => m.addEventListener("click", () => {
      const b = m.dataset.key;
      d = { key: b, dir: d.key === b && d.dir === "asc" ? "desc" : "asc" }, c(), u.querySelector(`.o-sort[data-key="${b}"]`).focus();
    })), u.replaceChildren(f);
  };
  return c(), u;
}
let ae = 0;
function Re({ total: e = 42, page: r = 1, perPage: a = 10, perPageOptions: n = [10, 20, 50], noun: o = "bookings", onChange: t } = {}) {
  const s = document.createElement("nav");
  s.className = "o-pagination", s.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++ae}`;
  let d = { page: r, perPage: a };
  const i = () => {
    const u = Math.max(1, Math.ceil(e / d.perPage));
    d.page = Math.min(Math.max(1, d.page), u);
    const c = e ? (d.page - 1) * d.perPage + 1 : 0, f = Math.min(e, d.page * d.perPage);
    s.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${c}–${f} of ${e} ${o}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${n.map((p) => `<option${p === d.perPage ? " selected" : ""}>${p}</option>`).join("")}</select>${_("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${d.page} of ${u}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${d.page === 1 ? " disabled" : ""}>${_("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${d.page === u ? " disabled" : ""}>${_("chevronRight")}</button>
      </div>`, s.querySelector("select").addEventListener("change", (p) => {
      d = { page: 1, perPage: Number(p.target.value) }, i(), t?.(d), s.querySelector("select").focus();
    }), s.querySelectorAll("[data-dir]").forEach((p) => p.addEventListener("click", () => {
      d.page += Number(p.dataset.dir), i(), t?.(d);
      const v = s.querySelector(`[data-dir="${p.dataset.dir}"]`);
      (v.disabled ? s.querySelector("[data-dir]:not([disabled])") : v)?.focus();
    }));
  };
  return i(), s;
}
const ne = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function Be({
  tone: e = "info",
  title: r = "Bank statement imported",
  description: a = "42 entries matched, 3 need review.",
  showIcon: n = !0,
  actionLabel: o = "",
  closable: t = !0
} = {}) {
  const s = document.createElement("div");
  if (s.className = `o-alert o-alert--${e}`, s.setAttribute("role", e === "error" || e === "warning" ? "alert" : "status"), s.innerHTML = `${n ? `<span class="o-alert__icon">${_(ne[e])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${r}</p>${a ? `<p class="o-alert__desc">${a}</p>` : ""}</div>`, o) {
    const l = document.createElement("div");
    l.className = "o-alert__actions", l.append(k({ label: o, variant: "outline" })), s.querySelector(".o-alert__content").append(l);
  }
  if (t) {
    const l = k({ label: "", variant: "ghost", startIcon: "x" });
    l.classList.add("o-btn--icon", "o-alert__close"), l.setAttribute("aria-label", "Close"), l.querySelector("span:not(.o-spinner)")?.remove(), l.addEventListener("click", () => s.remove()), s.append(l);
  }
  return s;
}
const B = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function oe({ type: e = "success", title: r = "Voucher posted", description: a = "JV-0142 was posted to the general ledger.", actionLabel: n = "", onAction: o, onClose: t } = {}) {
  const s = document.createElement("div");
  s.className = `o-toast o-toast--${e}`, s.setAttribute("role", e === "error" ? "alert" : "status");
  const l = e === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : B[e] ? _(B[e]) : "";
  if (s.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${r}</p>${a ? `<p class="o-toast__desc">${a}</p>` : ""}</div>`, n) {
    const i = k({ label: n, variant: "outline" });
    i.classList.add("o-toast__action"), i.addEventListener("click", () => {
      o?.(), t?.();
    }), s.querySelector(".o-toast__content").append(i);
  }
  const d = k({ label: "", variant: "ghost", startIcon: "x" });
  return d.classList.add("o-btn--icon"), d.setAttribute("aria-label", "Close"), d.querySelector("span")?.remove(), d.addEventListener("click", () => t?.()), s.append(d), s;
}
function Ie({ duration: e = 5e3, ...r } = {}) {
  let a = document.querySelector(".o-toaster");
  a || (a = document.createElement("section"), a.className = "o-toaster", a.setAttribute("aria-label", "Notifications"), document.body.append(a));
  let n;
  const o = () => {
    clearTimeout(n), t.classList.add("is-leaving"), setTimeout(() => t.remove(), 160);
  }, t = oe({ ...r, onClose: o });
  a.append(t);
  const s = () => {
    r.type !== "loading" && e && (n = setTimeout(o, e));
  };
  return t.addEventListener("mouseenter", () => clearTimeout(n)), t.addEventListener("mouseleave", s), s(), o;
}
let re = 0;
const se = () => {
  const e = k({ label: "", variant: "ghost", startIcon: "x" });
  return e.classList.add("o-btn--icon"), e.setAttribute("aria-label", "Close"), e.querySelector("span")?.remove(), e;
};
function N(e, {
  label: r = "",
  title: a = "Dialog title",
  description: n = "",
  body: o = "",
  primaryLabel: t = "Save",
  cancelLabel: s = "Cancel",
  tertiaryLabel: l = "",
  destructive: d = !1,
  footer: i = !0,
  closable: u = !0,
  onPrimary: c,
  onClose: f,
  prefix: p = "o-dialog"
} = {}) {
  const v = `${p}-${++re}`;
  e.setAttribute("aria-labelledby", `${v}-title`), n && e.setAttribute("aria-describedby", `${v}-desc`), e.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${r ? `<p class="o-dialog__label">${r}</p>` : ""}<h2 class="o-dialog__title" id="${v}-title">${a}</h2>${n ? `<p class="o-dialog__desc" id="${v}-desc">${n}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const g = e.querySelector(".o-dialog__body");
  if (typeof o == "string" ? g.innerHTML = o : o && g.append(o), o || g.remove(), u) {
    const m = se();
    m.addEventListener("click", () => f?.()), e.querySelector("header").append(m);
  }
  if (i) {
    const m = document.createElement("footer");
    m.className = "o-dialog__footer", l && m.append(k({ label: l, variant: "ghost" }));
    const b = document.createElement("span");
    if (b.className = "o-dialog__spacer", m.append(b), s) {
      const y = k({ label: s, variant: "outline" });
      y.addEventListener("click", () => f?.()), m.append(y);
    }
    const h = k({ label: t, variant: d ? "destructive" : "primary" });
    h.addEventListener("click", () => c?.()), m.append(h), e.append(m);
  }
  return e;
}
function Ve({ size: e = "md", ...r } = {}) {
  const a = document.createElement("div");
  return a.className = `o-dialog o-dialog--${e}`, a.setAttribute("role", "dialog"), N(a, r);
}
function Ye({ size: e = "md", onPrimary: r, onClose: a, ...n } = {}) {
  const o = document.activeElement, t = document.createElement("dialog");
  t.className = `o-dialog o-dialog--${e}`;
  const s = () => {
    t.close();
  };
  return t.addEventListener("close", () => {
    t.remove(), a?.(), o?.focus?.();
  }), N(t, { ...n, onClose: s, onPrimary: () => {
    r?.(), s();
  } }), document.body.append(t), t.showModal(), s;
}
const le = { destructive: "trash", warning: "triangle", info: "info" }, U = (e, r) => (e.classList.add("o-alert-dialog", `o-alert-dialog--${r}`), e.querySelector(".o-dialog__header").insertAdjacentHTML("afterbegin", `<span class="o-alert-dialog__icon" aria-hidden="true">${_(le[r])}</span>`), e);
function Ue({ tone: e = "destructive", title: r = "Delete JV-0142?", description: a = "This removes the voucher and its 3 lines. You can't undo this.", actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  const t = document.createElement("div");
  return t.className = "o-dialog", t.setAttribute("role", "alertdialog"), N(t, { title: r, description: a, primaryLabel: n, cancelLabel: o, destructive: e === "destructive", closable: !1 }), U(t, e);
}
function ze({ tone: e = "destructive", title: r, description: a, actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  return new Promise((t) => {
    const s = document.activeElement, l = document.createElement("dialog");
    l.className = "o-dialog", l.setAttribute("role", "alertdialog");
    let d = !1;
    N(l, {
      title: r,
      description: a,
      primaryLabel: n,
      cancelLabel: o,
      destructive: e === "destructive",
      closable: !1,
      onClose: () => l.close(),
      onPrimary: () => {
        d = !0, l.close();
      }
    }), U(l, e), l.addEventListener("close", () => {
      l.remove(), s?.focus?.(), t(d);
    }), document.body.append(l), l.showModal(), l.querySelector(".o-dialog__footer .o-btn--outline")?.focus();
  });
}
function ie({ items: e = [{ label: "Edit", icon: "pencil" }, { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" }, { label: "Export PDF", icon: "download" }, { divider: !0 }, { label: "Delete", icon: "trash", destructive: !0 }], label: r = "Actions" } = {}) {
  const a = document.createElement("div");
  return a.className = "o-menu", a.setAttribute("role", "menu"), a.setAttribute("aria-label", r), e.forEach((n) => {
    if (n.divider) {
      const t = document.createElement("div");
      t.className = "o-menu__divider", t.setAttribute("role", "separator"), a.append(t);
      return;
    }
    if (n.group) {
      const t = document.createElement("div");
      t.className = "o-menu__group", t.textContent = n.group, t.setAttribute("role", "presentation"), a.append(t);
      return;
    }
    const o = document.createElement("div");
    if (o.className = `o-menu__item${n.destructive ? " o-menu__item--destructive" : ""}`, o.setAttribute("role", "menuitem"), o.tabIndex = -1, n.disabled && o.setAttribute("aria-disabled", "true"), o.innerHTML = `${n.icon ? _(n.icon) : ""}<span class="o-menu__label"><span>${n.label}</span>${n.description ? `<span class="o-menu__desc">${n.description}</span>` : ""}</span>`, n.shortcut) {
      const t = W({ keys: n.shortcut, size: "sm" });
      o.append(t);
    }
    o._onSelect = n.onSelect, a.append(o);
  }), a;
}
function Je(e, r = {}) {
  e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", "false");
  let a = null;
  const n = () => [...a.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')], o = (l = !0) => {
    a && (a.remove(), a = null, e.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", t, !0), l && e.focus());
  }, t = (l) => {
    a && !a.contains(l.target) && !e.contains(l.target) && o(!1);
  }, s = (l = !0) => {
    a = ie(r), a.classList.add("o-menu--floating"), document.body.append(a);
    const d = e.getBoundingClientRect();
    a.style.top = `${d.bottom + window.scrollY + 4}px`, a.style.left = `${Math.min(d.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - a.offsetWidth - 8)}px`, e.setAttribute("aria-expanded", "true");
    const i = n();
    (l ? i[0] : i.at(-1))?.focus(), a.addEventListener("keydown", (u) => {
      const c = n(), f = c.indexOf(document.activeElement);
      u.key === "ArrowDown" && (u.preventDefault(), c[(f + 1) % c.length].focus()), u.key === "ArrowUp" && (u.preventDefault(), c[(f - 1 + c.length) % c.length].focus()), u.key === "Home" && (u.preventDefault(), c[0].focus()), u.key === "End" && (u.preventDefault(), c.at(-1).focus()), (u.key === "Escape" || u.key === "Tab") && (u.preventDefault(), o()), (u.key === "Enter" || u.key === " ") && (u.preventDefault(), document.activeElement.click());
    }), a.addEventListener("click", (u) => {
      const c = u.target.closest(".o-menu__item");
      if (!c || c.getAttribute("aria-disabled") === "true") return;
      const f = c._onSelect;
      o(), f?.();
    }), setTimeout(() => document.addEventListener("pointerdown", t, !0));
  };
  return e.addEventListener("click", () => a ? o() : s()), e.addEventListener("keydown", (l) => {
    l.key === "ArrowDown" && (l.preventDefault(), a || s(!0)), l.key === "ArrowUp" && (l.preventDefault(), a || s(!1));
  }), { close: o };
}
let ce = 0;
function de({
  options: e = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging"],
  selection: r = "single",
  selected: a = ["Theta Dye Works"],
  addNewLabel: n = "",
  emptyText: o = "No matches",
  label: t = "Options",
  onChange: s
} = {}) {
  const l = `o-opts-${++ce}`, d = document.createElement("ul");
  d.className = "o-options", d.id = l, d.setAttribute("role", "listbox"), d.setAttribute("aria-label", t), r === "multiple" && d.setAttribute("aria-multiselectable", "true");
  let i = new Set(a);
  const u = e.map((f) => typeof f == "string" ? { label: f, value: f } : { value: f.label, ...f }), c = () => {
    if (d.innerHTML = "", u.length || (d.innerHTML = `<li class="o-options__empty" role="presentation">${o}</li>`), u.forEach((f, p) => {
      const v = document.createElement("li");
      v.className = "o-option", v.id = `${l}-${p}`, v.setAttribute("role", "option"), v.setAttribute("aria-selected", String(i.has(f.value))), f.disabled && v.setAttribute("aria-disabled", "true"), v.innerHTML = `<span class="o-menu__label">${f.label}</span>${_("check", "o-icon o-option__check")}`, v.addEventListener("mousedown", (g) => g.preventDefault()), v.addEventListener("click", () => {
        f.disabled || (r === "multiple" ? i.has(f.value) ? i.delete(f.value) : i.add(f.value) : i = /* @__PURE__ */ new Set([f.value]), c(), s?.(r === "multiple" ? [...i] : f.value));
      }), d.append(v);
    }), n) {
      const f = document.createElement("li");
      f.className = "o-option o-option--add", f.setAttribute("role", "option"), f.setAttribute("aria-selected", "false"), f.innerHTML = `${_("plus")}<span class="o-menu__label">${n}</span>`, d.append(f);
    }
  };
  return d.setOptions = (f) => {
    u.splice(0, u.length, ...f.map((p) => typeof p == "string" ? { label: p, value: p } : { value: p.label, ...p })), c();
  }, d.setSelected = (f) => {
    i = new Set(f), c();
  }, c(), d;
}
function Oe({
  steps: e = [{ label: "Approval 1 · Merchandising", helper: "Approved by Rahim · 12 Jul", state: "complete" }, { label: "Approval 2 · Accounts", helper: "Waiting for Karim", state: "current" }, { label: "Approval 3 · Management", helper: "Not started", state: "upcoming" }],
  orientation: r = "horizontal",
  label: a = "Approval progress"
} = {}) {
  const n = document.createElement("ol");
  n.className = `o-stepper${r === "vertical" ? " o-stepper--vertical" : ""}`, n.setAttribute("aria-label", a);
  const o = { complete: "Done", current: "Current step", upcoming: "Not started", error: "Rejected" };
  return e.forEach((t, s) => {
    const l = document.createElement("li");
    l.className = `o-step o-step--${t.state}`, t.state === "current" && l.setAttribute("aria-current", "step");
    const d = t.state === "complete" ? _("check") : t.state === "error" ? _("x") : t.state === "current" ? "" : String(s + 1);
    l.innerHTML = `<div class="o-step__track"><span class="o-step__dot" aria-hidden="true">${d}</span><span class="o-step__line"></span></div>
      <div class="o-step__text"><span class="o-step__label">${t.label}<span style="position:absolute;left:-9999px">, ${o[t.state]}</span></span>${t.helper ? `<span class="o-step__helper">${t.helper}</span>` : ""}</div>`, n.append(l);
  }), n;
}
const ue = { created: "plus", updated: "pencil", approved: "check", rejected: "x" };
function Ke({
  items: e = [{ type: "approved", title: "Rahim approved the booking", meta: "Approval 1 of 3 · Today, 10:42" }, { type: "updated", title: "Sajal updated the booking · Rev. 1", meta: "Finish qty 10.76 → 12.00 kg · Yesterday, 16:05" }, { type: "rejected", title: "Karim rejected the booking", meta: "Reason: quantity mismatch · Yesterday, 11:20" }, { type: "created", title: "Sajal created the booking", meta: "08 Jul 2024, 09:15" }],
  label: r = "History"
} = {}) {
  const a = document.createElement("ol");
  return a.className = "o-timeline", a.setAttribute("aria-label", r), a.innerHTML = e.map((n) => `<li class="o-tl-item o-tl-item--${n.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${_(ue[n.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${n.title}</span>${n.meta ? `<span class="o-tl-item__meta">${n.meta}</span>` : ""}</div></li>`).join(""), a;
}
function Ze({ title: e = "Bank details", description: r = "Payments are made from this account.", fields: a = [], columns: n = 1 } = {}) {
  const o = document.createElement("fieldset");
  o.className = "o-fieldset", o.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${e}</span>${r ? `<span class="o-fieldset__desc">${r}</span>` : ""}</legend><div class="o-fieldset__content"></div>`;
  const t = o.querySelector(".o-fieldset__content");
  return t.style.setProperty("--fs-cols", n), a.forEach((s) => t.append(s)), o;
}
function We({ size: e = "md", ...r } = {}) {
  const a = document.createElement("div");
  return a.className = `o-dialog o-sheet o-dialog--${e}`, a.setAttribute("role", "dialog"), N(a, { prefix: "o-sheet", ...r });
}
function Xe({ size: e = "md", onPrimary: r, onClose: a, ...n } = {}) {
  const o = document.activeElement, t = document.createElement("dialog");
  t.className = `o-dialog o-sheet o-dialog--${e}`;
  const s = () => t.close();
  return t.addEventListener("close", () => {
    t.remove(), a?.(), o?.focus?.();
  }), N(t, { prefix: "o-sheet", ...n, onClose: s, onPrimary: () => {
    r?.(), s();
  } }), document.body.append(t), t.showModal(), s;
}
function pe({ items: e = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const r = document.createElement("nav");
  return r.className = "o-breadcrumb", r.setAttribute("aria-label", "Breadcrumb"), r.innerHTML = `<ol>${e.map((a, n) => n < e.length - 1 ? `<li><a href="#">${a}</a>${_("chevronRight")}</li>` : `<li><span aria-current="page">${a}</span></li>`).join("")}</ol>`, r;
}
function me({ tabs: e = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: r = 0, onChange: a, label: n = "Sections" } = {}) {
  const o = document.createElement("div");
  o.className = "o-tabs", o.setAttribute("role", "tablist"), o.setAttribute("aria-label", n);
  const t = (s, l) => {
    o.querySelectorAll(".o-tab").forEach((d, i) => {
      d.setAttribute("aria-selected", String(s === i)), d.tabIndex = s === i ? 0 : -1, s === i && l && d.focus();
    }), a?.(s);
  };
  return e.forEach((s, l) => {
    const d = document.createElement("button");
    d.type = "button", d.className = "o-tab", d.setAttribute("role", "tab"), d.textContent = s.label, s.count !== void 0 && d.append(D({ label: String(s.count), tone: "neutral" })), d.addEventListener("click", () => t(l)), d.addEventListener("keydown", (i) => {
      const u = e.length;
      i.key === "ArrowRight" && (i.preventDefault(), t((l + 1) % u, !0)), i.key === "ArrowLeft" && (i.preventDefault(), t((l - 1 + u) % u, !0)), i.key === "Home" && (i.preventDefault(), t(0, !0)), i.key === "End" && (i.preventDefault(), t(u - 1, !0));
    }), o.append(d);
  }), o.querySelectorAll(".o-tab").forEach((s, l) => {
    s.setAttribute("aria-selected", String(l === r)), s.tabIndex = l === r ? 0 : -1;
  }), o;
}
function Ge({
  breadcrumb: e = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: r = "Journal voucher JV-0142",
  status: a = "Draft",
  statusTone: n = "warning",
  meta: o = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: t = "Save draft",
  primaryLabel: s = "Submit for approval",
  primaryIcon: l = "send",
  showMore: d = !0,
  tabs: i = !0
} = {}) {
  const u = document.createElement("header");
  u.className = `o-page-header${i ? "" : " o-page-header--no-tabs"}`, e?.length && u.append(pe({ items: e }));
  const c = document.createElement("div");
  c.className = "o-page-header__row", c.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${r}</h1></div><div class="o-page-header__actions"></div>`, a && c.firstElementChild.append(D({ label: a, tone: n, size: "md" }));
  const f = c.lastElementChild;
  if (d) {
    const p = k({ label: "", variant: "outline", startIcon: "more" });
    p.classList.add("o-btn--icon"), p.setAttribute("aria-label", "More actions"), p.querySelector("span")?.remove(), f.append(p);
  }
  if (t && f.append(k({ label: t, variant: "outline" })), s && f.append(k({ label: s, startIcon: l })), u.append(c), o) {
    const p = document.createElement("p");
    p.className = "o-page-header__meta", p.textContent = o, u.append(p);
  }
  return i && u.append(me(Array.isArray(i) ? { tabs: i } : {})), u;
}
const be = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], fe = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger" },
  { group: "Reports" }
];
function Qe({ brand: e = "Kestrel", product: r = "ERP", modules: a = be, activeModule: n = 1, title: o = "Accounts & Finance", nav: t = fe } = {}) {
  const s = document.createElement("aside");
  s.className = "o-sidebar", s.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${e[0]}</span>${e} <span>${r}</span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${a.map(([i, u], c) => `<button type="button" class="o-rail-item"${c === n ? ' aria-current="true"' : ""}>${_(i)}<span>${u}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${o}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${o}</h2></div><div data-nav></div></nav></div>`;
  const l = k({ label: "", variant: "ghost", startIcon: "panel" });
  l.classList.add("o-btn--icon"), l.setAttribute("aria-label", "Collapse sidebar"), l.querySelector("span")?.remove(), s.querySelector(".o-sidebar__head").append(l);
  const d = s.querySelector("[data-nav]");
  return t.forEach((i, u) => {
    if (i.group) {
      const p = document.createElement("p");
      p.className = "o-sidebar__group", p.textContent = i.group, d.append(p);
      return;
    }
    if (!i.items) {
      const p = document.createElement("a");
      p.href = "#", p.className = "o-side-item", p.innerHTML = `<span>${i.label}</span>`, i.current && p.setAttribute("aria-current", "page"), d.append(p);
      return;
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "o-side-item", c.setAttribute("aria-expanded", String(!!i.open)), c.setAttribute("aria-controls", `o-tree-${u}`), c.innerHTML = `<span>${i.label}</span>${_("chevronDown")}`;
    const f = document.createElement("ul");
    f.className = "o-side-tree", f.id = `o-tree-${u}`, f.hidden = !i.open, i.items.forEach((p) => {
      const v = document.createElement("li");
      v.innerHTML = `<a href="#" class="o-side-sub"${p.current ? ' aria-current="page"' : ""}><span>${p.label}</span></a>`, p.count && v.querySelector("span").append(D({ label: String(p.count), tone: "neutral" })), f.append(v);
    }), c.addEventListener("click", () => {
      const p = c.getAttribute("aria-expanded") !== "true";
      c.setAttribute("aria-expanded", String(p)), f.hidden = !p;
    }), d.append(c, f);
  }), s.querySelectorAll(".o-rail-item").forEach((i) => i.addEventListener("click", () => {
    s.querySelectorAll(".o-rail-item").forEach((u) => u.removeAttribute("aria-current")), i.setAttribute("aria-current", "true");
  })), s;
}
function et({ placeholder: e = "Search vouchers, ledgers, parties…", notifications: r = 12, name: a = "Sajal Ahmed", role: n = "Accountant" } = {}) {
  const o = document.createElement("header");
  o.className = "o-header";
  const t = a.split(" ").map((i) => i[0]).join("").slice(0, 2).toUpperCase();
  o.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${_("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${e}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${t}</span><span class="o-user__text"><span class="o-user__name">${a}</span><span class="o-user__role">${n}</span></span>${_("chevronDown")}</button></div>`;
  const s = k({ label: "", variant: "ghost", startIcon: "bell" });
  s.classList.add("o-btn--icon"), s.querySelector("span")?.remove(), s.setAttribute("aria-label", r ? `Notifications, ${r} unread` : "Notifications");
  const l = o.querySelector(".o-notify");
  if (l.append(s), r) {
    const i = document.createElement("span");
    i.className = "o-notify__badge", i.setAttribute("aria-hidden", "true"), i.textContent = r > 99 ? "99+" : r, l.append(i);
  }
  const d = o.querySelector("input");
  return document.addEventListener("keydown", (i) => {
    (i.ctrlKey || i.metaKey) && i.key.toLowerCase() === "k" && o.isConnected && (i.preventDefault(), d.focus());
  }), o;
}
let he = 0;
function tt({
  label: e = "Party",
  options: r = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging", "Mu Trims", "Nu Labels"],
  value: a = "",
  placeholder: n = "Search…",
  helper: o = "",
  state: t = "default",
  required: s = !1,
  addNewLabel: l = "",
  onChange: d,
  onAddNew: i
} = {}) {
  const u = `o-combo-${++he}`, c = document.createElement("div");
  c.className = `o-field o-combobox${t !== "default" ? ` o-field--${t}` : ""}`;
  const f = t === "disabled" || t === "readonly";
  c.innerHTML = `<label class="o-field__label" for="${u}">${e}${s ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input o-combobox__control"><input id="${u}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="${n}" value="${a}"${t === "disabled" ? " disabled" : ""}${t === "readonly" ? " readonly" : ""}${t === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-combobox__toggle" tabindex="-1" aria-label="Show options"${f ? " disabled" : ""}>${_("chevronDown")}</button></div>
    ${o ? `<span class="o-field__helper">${o}</span>` : ""}`;
  const p = c.querySelector("input"), v = c.querySelector(".o-combobox__control");
  let g = a, m = -1;
  const b = de({ options: r, selected: a ? [a] : [], label: e, addNewLabel: "", onChange: ($) => A($) });
  b.classList.add("o-options--floating", "o-combobox__list"), b.hidden = !0, p.setAttribute("aria-controls", b.id), c.append(b);
  const h = () => [...b.querySelectorAll(".o-option")], y = ($) => {
    const L = h();
    L.forEach((w) => w.classList.remove("is-active")), m = L.length ? ($ + L.length) % L.length : -1, m >= 0 && (L[m].classList.add("is-active"), p.setAttribute("aria-activedescendant", L[m].id || ""), L[m].scrollIntoView({ block: "nearest" }));
  }, S = () => {
    const $ = p.value.trim().toLowerCase(), L = r.filter((w) => w.toLowerCase().includes($));
    if (b.setOptions(L), b.setSelected(g ? [g] : []), l && $ && !r.some((w) => w.toLowerCase() === $)) {
      const w = document.createElement("li");
      w.className = "o-option o-option--add", w.id = `${b.id}-add`, w.setAttribute("role", "option"), w.setAttribute("aria-selected", "false"), w.innerHTML = `${_("plus")}<span class="o-menu__label">${l.replace("{query}", p.value.trim())}</span>`, w.addEventListener("mousedown", (T) => T.preventDefault()), w.addEventListener("click", () => {
        const T = p.value.trim();
        E(), i?.(T);
      }), b.append(w);
    }
    !L.length && !b.querySelector(".o-option--add") && (b.innerHTML = `<li class="o-options__empty" role="presentation">No matches for “${p.value.trim()}”</li>`), y(L.indexOf(g) >= 0 ? L.indexOf(g) : 0);
  }, M = () => {
    f || !b.hidden || (b.hidden = !1, p.setAttribute("aria-expanded", "true"), c.classList.add("is-open"), S());
  }, E = () => {
    b.hidden = !0, p.setAttribute("aria-expanded", "false"), p.removeAttribute("aria-activedescendant"), c.classList.remove("is-open");
  };
  function A($) {
    g = $, p.value = $, E(), d?.($);
  }
  return p.addEventListener("focus", M), p.addEventListener("click", M), p.addEventListener("input", () => {
    M(), S();
  }), p.addEventListener("blur", () => {
    E(), r.includes(p.value) || (p.value = g);
  }), p.addEventListener("keydown", ($) => {
    $.key === "ArrowDown" ? ($.preventDefault(), b.hidden ? M() : y(m + 1)) : $.key === "ArrowUp" ? ($.preventDefault(), y(m - 1)) : $.key === "Enter" && !b.hidden && m >= 0 ? ($.preventDefault(), h()[m].click()) : $.key === "Escape" && (E(), p.value = g);
  }), c.querySelector(".o-combobox__toggle").addEventListener("mousedown", ($) => {
    $.preventDefault(), b.hidden ? (p.focus(), M()) : E();
  }), v.addEventListener("mousedown", ($) => {
    $.target === v && ($.preventDefault(), p.focus());
  }), c;
}
let ve = 0;
const P = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], $e = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], x = (e, r) => e && r && e.toDateString() === r.toDateString(), I = (e) => e ? `${String(e.getDate()).padStart(2, "0")}/${String(e.getMonth() + 1).padStart(2, "0")}/${e.getFullYear()}` : "", ge = (e) => {
  const r = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());
  if (!r) return null;
  const a = new Date(+r[3], +r[2] - 1, +r[1]);
  return a.getMonth() === +r[2] - 1 ? a : null;
};
function _e({ type: e = "single", value: r = null, month: a = null, min: n = null, max: o = null, today: t = /* @__PURE__ */ new Date(), showFooter: s = !0, onChange: l } = {}) {
  const d = document.createElement("div");
  d.className = "o-calendar";
  let i = e === "range" ? r || [null, null] : r;
  const u = a || (e === "range" ? i[0] : i) || t;
  let c = new Date(u.getFullYear(), u.getMonth(), 1), f = (e === "range" ? i[0] : i) || t;
  const p = (m) => n && m < new Date(n.toDateString()) || o && m > o, v = (m) => {
    const b = c.getFullYear(), h = c.getMonth(), y = new Date(b, h, 1 - new Date(b, h, 1).getDay()), S = Array.from({ length: 42 }, (A, $) => new Date(y.getFullYear(), y.getMonth(), y.getDate() + $)), [M, E] = e === "range" ? i : [i, null];
    d.innerHTML = `<div class="o-calendar__body"><div class="o-calendar__head">
      <button type="button" class="o-btn o-btn--ghost o-btn--sm o-btn--icon" data-nav="-1" aria-label="Previous month">${_("chevronLeft")}</button>
      <span class="o-calendar__title" aria-live="polite">${P[h]} ${b}</span>
      <button type="button" class="o-btn o-btn--ghost o-btn--sm o-btn--icon" data-nav="1" aria-label="Next month">${_("chevronRight")}</button></div>
      <table class="o-calendar__grid" role="grid" aria-label="${P[h]} ${b}"><thead><tr>${$e.map((A) => `<th scope="col" abbr="${A}">${A}</th>`).join("")}</tr></thead><tbody>
      ${[0, 1, 2, 3, 4, 5].map((A) => `<tr>${S.slice(A * 7, A * 7 + 7).map(($) => {
      const L = x($, M) || x($, E), w = M && E && $ > M && $ < E, T = ["o-calendar__day", $.getMonth() !== h && "is-outside", L && "is-selected", w && "is-in-range", x($, M) && E && "is-range-start", x($, E) && "is-range-end", x($, t) && "is-today"].filter(Boolean).join(" ");
      return `<td role="gridcell" class="${w || E && (x($, M) || x($, E)) ? "o-calendar__cell--range" : ""}${x($, M) && E ? " is-start" : ""}${x($, E) ? " is-end" : ""}"><button type="button" class="${T}" data-date="${$.toISOString()}" tabindex="${x($, f) ? 0 : -1}" aria-pressed="${L}"${p($) ? " disabled" : ""} aria-label="${$.getDate()} ${P[$.getMonth()]} ${$.getFullYear()}">${$.getDate()}</button></td>`;
    }).join("")}</tr>`).join("")}</tbody></table></div>
      ${s ? '<div class="o-calendar__footer"><button type="button" class="o-btn o-btn--ghost o-btn--sm" data-act="today">Today</button><button type="button" class="o-btn o-btn--ghost o-btn--sm" data-act="clear">Clear</button></div>' : ""}`, m && d.querySelector('.o-calendar__day[tabindex="0"]')?.focus();
  }, g = (m) => {
    if (e === "range") {
      const [b, h] = i;
      i = !b || h || m < b ? [m, null] : [b, m];
    } else i = m;
    f = m, v(!0), l?.(i);
  };
  return d.addEventListener("click", (m) => {
    const b = m.target.closest("[data-nav]"), h = m.target.closest(".o-calendar__day"), y = m.target.closest("[data-act]");
    b ? (c = new Date(c.getFullYear(), c.getMonth() + +b.dataset.nav, 1), v()) : h ? g(new Date(h.dataset.date)) : y?.dataset.act === "today" ? (c = new Date(t.getFullYear(), t.getMonth(), 1), g(new Date(t.toDateString()))) : y?.dataset.act === "clear" && (i = e === "range" ? [null, null] : null, v(), l?.(i));
  }), d.addEventListener("keydown", (m) => {
    if (!m.target.classList.contains("o-calendar__day")) return;
    const b = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[m.key];
    if (!b && m.key !== "PageUp" && m.key !== "PageDown") return;
    m.preventDefault();
    const h = new Date(m.target.dataset.date);
    f = b ? new Date(h.getFullYear(), h.getMonth(), h.getDate() + b) : new Date(h.getFullYear(), h.getMonth() + (m.key === "PageUp" ? -1 : 1), h.getDate()), c = new Date(f.getFullYear(), f.getMonth(), 1), v(!0);
  }), d.setValue = (m) => {
    i = m, v();
  }, v(), d;
}
function at({ label: e = "Date", value: r = null, placeholder: a = "DD/MM/YYYY", helper: n = "", state: o = "default", required: t = !1, min: s = null, max: l = null, today: d, onChange: i } = {}) {
  const u = `o-date-${++ve}`, c = document.createElement("div");
  c.className = `o-field o-date-picker${o !== "default" ? ` o-field--${o}` : ""}`;
  const f = o === "disabled" || o === "readonly";
  c.innerHTML = `<label class="o-field__label" for="${u}">${e}${t ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input"><input id="${u}" inputmode="numeric" placeholder="${a}" value="${I(r)}"${o === "disabled" ? " disabled" : ""}${o === "readonly" ? " readonly" : ""}${o === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-date-picker__toggle" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false"${f ? " disabled" : ""}>${_("calendar")}</button></div>
    <span class="o-field__helper"${n ? "" : " hidden"}>${n}</span>`;
  const p = c.querySelector("input"), v = c.querySelector(".o-date-picker__toggle"), g = c.querySelector(".o-field__helper");
  let m = r;
  const b = document.createElement("div");
  b.className = "o-date-picker__popover", b.setAttribute("role", "dialog"), b.setAttribute("aria-label", `Choose ${e.toLowerCase()}`), b.hidden = !0;
  const h = _e({ value: m, min: s, max: l, today: d, onChange: (E) => {
    y(E), E && (M(), p.focus());
  } });
  b.append(h), c.append(b);
  const y = (E) => {
    m = E, p.value = I(E), i?.(E);
  }, S = () => {
    b.hidden = !1, v.setAttribute("aria-expanded", "true"), h.setValue(m), (h.querySelector(".o-calendar__day.is-selected") || h.querySelector('.o-calendar__day[tabindex="0"]'))?.focus();
  }, M = () => {
    b.hidden = !0, v.setAttribute("aria-expanded", "false");
  };
  return v.addEventListener("click", () => b.hidden ? S() : M()), b.addEventListener("keydown", (E) => {
    E.key === "Escape" && (M(), v.focus());
  }), document.addEventListener("mousedown", (E) => {
    !b.hidden && !c.contains(E.target) && M();
  }), p.addEventListener("blur", () => {
    if (!p.value.trim()) {
      y(null);
      return;
    }
    const E = ge(p.value), A = !E || s && E < s || l && E > l;
    c.classList.toggle("o-field--error", !!A), p.toggleAttribute("aria-invalid", !!A), g.hidden = !A && !n, g.textContent = A ? E ? "This date is outside the allowed range" : "Use DD/MM/YYYY, for example 05/11/2026" : n, A || y(E);
  }), c;
}
let ye = 0;
const C = (e) => e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
function H({ name: e = "Rahman_invoice_Nov.pdf", bytes: r = 2097152, progress: a = 50, state: n = "uploading", error: o = "Upload failed. Check your connection and try again.", onRemove: t, onRetry: s } = {}) {
  const l = document.createElement("li");
  l.className = `o-file-item o-file-item--${n}`;
  const d = n === "uploading" ? `${C(r * a / 100)} of ${C(r)} · ${a}%` : n === "error" ? o : C(r);
  return l.innerHTML = `${_(n === "error" ? "alert" : "file", "o-icon o-file-item__icon")}
    <div class="o-file-item__body"><span class="o-file-item__name">${e}</span>
      ${n === "uploading" ? `<div class="o-progress" role="progressbar" aria-label="Uploading ${e}" aria-valuenow="${a}" aria-valuemin="0" aria-valuemax="100"><div class="o-progress__track"><div class="o-progress__fill" style="width:${a}%"></div></div></div>` : ""}
      <span class="o-file-item__meta"${n === "error" ? ' role="alert"' : ""}>${d}</span></div>
    <div class="o-file-item__actions">
      ${n === "error" ? '<button type="button" class="o-btn o-btn--ghost o-btn--sm" data-act="retry">Retry</button>' : ""}
      <button type="button" class="o-btn o-btn--ghost o-btn--sm o-btn--icon" data-act="remove" aria-label="${n === "uploading" ? "Cancel upload of" : "Remove"} ${e}">${_(n === "uploading" ? "x" : "trash")}</button></div>`, l.querySelector('[data-act="remove"]').addEventListener("click", () => {
    t?.(), l.remove();
  }), l.querySelector('[data-act="retry"]')?.addEventListener("click", () => s?.()), l;
}
function nt({ label: e = "Attachments", helper: r = "PDF, JPG, PNG, XLSX up to 10 MB each", accept: a = ".pdf,.jpg,.jpeg,.png,.xlsx", maxBytes: n = 10485760, multiple: o = !0, state: t = "default", error: s = "", files: l = [], onFiles: d } = {}) {
  const i = `o-upload-${++ye}`, u = document.createElement("div");
  u.className = "o-file-upload", u.innerHTML = `${e ? `<span class="o-field__label" id="${i}-label">${e}</span>` : ""}
    <label class="o-drop-zone o-drop-zone--${t}" for="${i}">
      <input id="${i}" type="file" class="o-drop-zone__input" accept="${a}"${o ? " multiple" : ""}${t === "disabled" ? " disabled" : ""}${e ? ` aria-labelledby="${i}-label ${i}-text"` : ""} aria-describedby="${i}-help">
      ${_("upload", "o-icon o-drop-zone__icon")}
      <span class="o-drop-zone__title" id="${i}-text">Drag files here or <span class="o-drop-zone__link">browse</span></span>
      <span class="o-drop-zone__helper" id="${i}-help">${t === "error" && s ? s : r}</span>
    </label><ul class="o-file-upload__list" aria-label="Uploaded files"></ul>`;
  const c = u.querySelector(".o-drop-zone"), f = u.querySelector("input"), p = u.querySelector("ul");
  l.forEach((g) => p.append(H(g)));
  const v = (g) => {
    const m = a.split(",").map((b) => b.trim().toLowerCase());
    [...g].forEach((b) => {
      const h = `.${b.name.split(".").pop().toLowerCase()}`;
      m.includes(h) ? b.size > n ? p.append(H({ name: b.name, bytes: b.size, state: "error", error: `Larger than ${C(n)}` })) : p.append(H({ name: b.name, bytes: b.size, state: "uploaded" })) : p.append(H({ name: b.name, bytes: b.size, state: "error", error: `${h.toUpperCase().slice(1)} files aren't allowed` }));
    }), d?.([...g]);
  };
  return f.addEventListener("change", () => {
    v(f.files), f.value = "";
  }), ["dragenter", "dragover"].forEach((g) => c.addEventListener(g, (m) => {
    t !== "disabled" && (m.preventDefault(), c.classList.add("is-dragging"));
  })), ["dragleave", "drop"].forEach((g) => c.addEventListener(g, () => c.classList.remove("is-dragging"))), c.addEventListener("drop", (g) => {
    t !== "disabled" && (g.preventDefault(), v(g.dataTransfer.files));
  }), u;
}
function V({ size: e = "md", type: r = "image", src: a = "", alt: n = "Fabric swatch", count: o = 3, selected: t = !1, onClick: s } = {}) {
  const l = document.createElement(s ? "button" : "span");
  return l.className = `o-thumb o-thumb--${e} o-thumb--${r}${t ? " is-selected" : ""}`, s && (l.type = "button", l.addEventListener("click", s), l.setAttribute("aria-pressed", String(t))), r === "image" ? l.innerHTML = `<img src="${a}" alt="${n}" loading="lazy">` : r === "count" ? (l.innerHTML = `<span>+${o}</span>`, l.setAttribute("aria-label", `${o} more images`)) : (l.innerHTML = _("image"), l.setAttribute("aria-label", "No image"), s || l.setAttribute("role", "img")), l;
}
function ot({ images: e = [], max: r = 4, size: a = "md", onOpen: n } = {}) {
  const o = document.createElement("div");
  return o.className = "o-thumb-group", e.slice(0, r).forEach((t, s) => o.append(V({ size: a, src: t.src, alt: t.alt, onClick: n ? () => n(s) : void 0 }))), e.length > r && o.append(V({ size: a, type: "count", count: e.length - r, onClick: n ? () => n(r) : void 0 })), o;
}
export {
  Be as Alert,
  Ue as AlertDialog,
  Ne as Avatar,
  D as Badge,
  pe as Breadcrumb,
  k as Button,
  _e as Calendar,
  xe as Card,
  F as Checkbox,
  tt as Combobox,
  at as DatePicker,
  Ce as DescriptionList,
  Ve as Dialog,
  He as EmptyState,
  Ze as Fieldset,
  H as FileItem,
  nt as FileUpload,
  et as Header,
  V as ImageThumbnail,
  ke as Input,
  W as Kbd,
  ie as Menu,
  Se as NumberInput,
  de as OptionList,
  Ge as PageHeader,
  Re as Pagination,
  Fe as ProgressBar,
  Le as RadioGroup,
  Me as Select,
  We as Sheet,
  Qe as Sidebar,
  Te as Skeleton,
  qe as Spinner,
  De as Stat,
  Oe as Stepper,
  Ae as Switch,
  je as Table,
  me as Tabs,
  we as Textarea,
  ot as ThumbnailGroup,
  Ke as Timeline,
  oe as Toast,
  ee as Tooltip,
  Pe as addTooltip,
  Je as attachMenu,
  I as formatDate,
  _ as icon,
  Ee as iconNames,
  ze as openAlertDialog,
  Ye as openDialog,
  Xe as openSheet,
  ge as parseDate,
  Ie as showToast
};
