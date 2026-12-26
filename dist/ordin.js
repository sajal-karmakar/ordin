const ie = {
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
}, lt = Object.keys(ie), k = (e, s = "o-icon") => `<svg class="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ie[e] || ""}</svg>`;
function D({ label: e = "Button", variant: s = "primary", startIcon: t = "", endIcon: n = "", disabled: o = !1, loading: a = !1 } = {}) {
  const r = document.createElement("button");
  r.type = "button", r.className = `o-btn o-btn--${s}${a ? " o-btn--loading" : ""}`, r.disabled = o, a && r.setAttribute("aria-busy", "true");
  const l = a ? '<span class="o-spinner" aria-hidden="true"></span>' : t ? k(t) : "";
  return r.innerHTML = `${l}<span>${e}</span>${n && !a ? k(n) : ""}`, r;
}
let ve = 0;
function it({
  label: e = "Label",
  value: s = "",
  placeholder: t = "Placeholder",
  helper: n = "",
  state: o = "default",
  required: a = !1,
  optional: r = !1,
  leadingIcon: l = "",
  prefix: i = "",
  suffix: c = "",
  type: d = "text"
} = {}) {
  const u = `o-input-${++ve}`, p = document.createElement("div");
  p.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`;
  const f = o === "error" || o === "warning" ? k("alert", "o-icon o-input__status") : "", v = n ? `${u}-help` : "";
  return p.innerHTML = `
    <label class="o-field__label" for="${u}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? k(l) : ""}${i ? `<span class="o-input__affix">${i}</span>` : ""}
      <input id="${u}" type="${d}" placeholder="${t}"${v ? ` aria-describedby="${v}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}>
      ${c ? `<span class="o-input__affix">${c}</span>` : ""}${f}
    </div>
    ${n ? `<span class="o-field__helper" id="${v}">${n}</span>` : ""}`, p.querySelector("input").value = s, p;
}
let $e = 0;
function ct({
  label: e = "Bank account",
  options: s = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: t = "",
  placeholder: n = "Select an option",
  helper: o = "",
  state: a = "default",
  required: r = !1
} = {}) {
  const l = `o-select-${++$e}`, i = o ? `${l}-help` : "", c = document.createElement("div");
  if (c.className = `o-field${a !== "default" ? ` o-field--${a}` : ""}`, c.innerHTML = `<label class="o-field__label" for="${l}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${r ? " required" : ""}${a === "disabled" ? " disabled" : ""}${a === "error" ? ' aria-invalid="true"' : ""}${i ? ` aria-describedby="${i}"` : ""}>
      <option value="" disabled>${n}</option>${s.map((p) => `<option>${p}</option>`).join("")}</select>${k("chevronDown")}</div>
    ${o ? `<span class="o-field__helper" id="${i}">${o}</span>` : ""}`, a === "readonly") {
    const p = c.querySelector(".o-select");
    p.querySelector("select").replaceWith(Object.assign(document.createElement("input"), {
      id: l,
      type: "text",
      readOnly: !0,
      value: t || "",
      placeholder: n
    }));
    const f = p.querySelector("input");
    return i && f.setAttribute("aria-describedby", i), p.classList.toggle("o-select--empty", !t), c;
  }
  const d = c.querySelector("select");
  d.value = t;
  const u = () => c.querySelector(".o-select").classList.toggle("o-select--empty", !d.value);
  return d.addEventListener("change", u), u(), c;
}
function Q({ label: e = "Include VAT", description: s = "", checked: t = !1, state: n = "default" } = {}) {
  const o = document.createElement("label");
  o.className = `o-check${n !== "default" ? ` o-check--${n}` : ""}`, o.innerHTML = `<span class="o-check__control"><input type="checkbox"${n === "disabled" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${k("check", "o-icon o-icon--check")}${k("minus", "o-icon o-icon--minus")}</span></span>${e || s ? `<span class="o-check__content">${e ? `<span class="o-check__label">${e}</span>` : ""}${s ? `<span class="o-check__desc">${s}</span>` : ""}</span>` : ""}`;
  const a = o.querySelector("input");
  return a.checked = t === !0, a.indeterminate = t === "indeterminate", n === "readonly" && a.addEventListener("click", (r) => r.preventDefault()), e || a.setAttribute("aria-label", "Select"), o;
}
let _e = 0;
function dt({
  label: e = "Store category",
  options: s = ["Raw material", "Accessories", "Packaging"],
  value: t = [],
  orientation: n = "vertical",
  state: o = "default",
  helper: a = "",
  required: r = !1,
  optional: l = !1,
  onChange: i
} = {}) {
  const c = `o-checkgroup-${++_e}`, d = document.createElement("fieldset");
  d.className = `o-check-group o-check-group--${n}${o !== "default" ? ` o-check-group--${o}` : ""}`, a && d.setAttribute("aria-describedby", `${c}-help`), d.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-check-group__options"></div>${a ? `<span class="o-field__helper" id="${c}-help">${a}</span>` : ""}`;
  const u = d.querySelector(".o-check-group__options"), p = s.map((v) => typeof v == "string" ? { label: v } : v), f = new Set(t);
  return p.forEach((v) => {
    const $ = Q({ label: v.label, description: v.description || "", checked: f.has(v.label), state: o }), b = $.querySelector("input");
    b.value = v.label, b.addEventListener("change", () => {
      b.checked ? f.add(v.label) : f.delete(v.label), i?.([...f]);
    }), u.append($);
  }), r && d.setAttribute("aria-required", "true"), d;
}
let ge = 0;
function ut({ label: e = "Remarks", value: s = "", placeholder: t = "Write remarks", helper: n = "", state: o = "default", required: a = !1, optional: r = !1, maxLength: l = 0, rows: i = 3 } = {}) {
  const c = `o-textarea-${++ge}`, d = n ? `${c}-help` : "", u = document.createElement("div");
  u.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`, u.innerHTML = `<label class="o-field__label" for="${c}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${c}" rows="${i}" placeholder="${t}"${d ? ` aria-describedby="${d}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}></textarea></div>
    ${n || l ? `<div class="o-field__foot">${n ? `<span class="o-field__helper" id="${d}">${n}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const p = u.querySelector("textarea");
  p.value = s;
  const f = u.querySelector(".o-field__counter"), v = () => {
    if (!f) return;
    const $ = p.value.length;
    f.textContent = `${$}/${l}`, f.classList.toggle("is-over", $ > l);
  };
  return p.addEventListener("input", v), v(), u;
}
let ye = 0;
function pt({
  label: e = "Payment method",
  options: s = ["Cash", "Bank transfer", "Cheque"],
  value: t = "Bank transfer",
  orientation: n = "vertical",
  state: o = "default",
  helper: a = "",
  required: r = !1,
  optional: l = !1,
  onChange: i
} = {}) {
  const c = `o-radio-${++ye}`, d = document.createElement("fieldset");
  d.className = `o-radio-group o-radio-group--${n}${o !== "default" ? ` o-radio-group--${o}` : ""}`, a && d.setAttribute("aria-describedby", `${c}-help`);
  const u = s.map((p) => typeof p == "string" ? { label: p } : p);
  return d.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-radio-group__options">${u.map((p) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${c}" value="${p.label}"${p.label === t ? " checked" : ""}${o === "disabled" ? " disabled" : ""}${r ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${p.label}</span>${p.description ? `<span class="o-radio__desc">${p.description}</span>` : ""}</span></label>`).join("")}</div>
    ${a ? `<span class="o-field__helper" id="${c}-help">${a}</span>` : ""}`, d.querySelectorAll("input").forEach((p) => {
    o === "readonly" && (p.setAttribute("aria-readonly", "true"), p.addEventListener("click", (f) => f.preventDefault())), o === "error" && p.setAttribute("aria-invalid", "true"), p.addEventListener("change", () => i?.(p.value));
  }), r && d.setAttribute("aria-required", "true"), d;
}
function mt({ label: e = "Email on approval", description: s = "", checked: t = !1, state: n = "default", labelPosition: o = "right", onChange: a } = {}) {
  const r = document.createElement("label");
  r.className = `o-switch${o === "left" ? " o-switch--left" : ""}${n !== "default" ? ` o-switch--${n}` : ""}`, r.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${t ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${e}</span>${s ? `<span class="o-switch__desc">${s}</span>` : ""}</span>`;
  const l = r.querySelector("input");
  return n === "readonly" && l.addEventListener("click", (i) => i.preventDefault()), l.addEventListener("change", () => a?.(l.checked)), r;
}
let Ee = 0;
const oe = (e, s) => Number.isFinite(e) ? e.toLocaleString("en-IN", { minimumFractionDigits: s, maximumFractionDigits: s }) : "", Y = (e) => {
  const s = parseFloat(String(e).replace(/,/g, ""));
  return Number.isFinite(s) ? s : NaN;
};
function bt({
  label: e = "Amount",
  value: s = "",
  placeholder: t = "0.00",
  decimals: n = 2,
  currencies: o = [],
  currency: a = "BDT",
  prefix: r = "",
  suffix: l = "",
  helper: i = "",
  state: c = "default",
  required: d = !1,
  min: u,
  max: p
} = {}) {
  const f = `o-number-${++Ee}`, v = i ? `${f}-help` : "", $ = document.createElement("div");
  $.className = `o-field o-number${c !== "default" ? ` o-field--${c}` : ""}`;
  const b = o.length ? `<span class="o-number__prefix"><select aria-label="Currency"${c === "readonly" || c === "disabled" ? " disabled" : ""}>${o.map((E) => `<option${E === a ? " selected" : ""}>${E}</option>`).join("")}</select>${k("chevronDown")}</span>` : "";
  $.innerHTML = `<label class="o-field__label" for="${f}">${e}${d ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${b}${!b && r ? `<span class="o-input__affix">${r}</span>` : ""}<input id="${f}" type="text" inputmode="decimal" autocomplete="off" placeholder="${t}"${v ? ` aria-describedby="${v}"` : ""}${c === "error" ? ' aria-invalid="true"' : ""}${c === "readonly" ? " readonly" : ""}${c === "disabled" ? " disabled" : ""}${d ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${i ? `<span class="o-field__helper" id="${v}">${i}</span>` : ""}`;
  const m = $.querySelector("input");
  m.value = s === "" ? "" : oe(Y(s), n), m.addEventListener("focus", () => {
    const E = m.value;
    if (/^-?[\d,]*\.?\d*$/.test(E.trim())) {
      const y = Y(E);
      Number.isFinite(y) && (m.value = String(y));
    }
  });
  const h = $.className, _ = i, M = (E) => {
    $.className = E ? `${h.replace(/ o-field--\w+/, "")} o-field--error` : h, E || c === "error" ? m.setAttribute("aria-invalid", "true") : m.removeAttribute("aria-invalid");
    let y = $.querySelector(".o-field__helper");
    const x = E ? "Enter a number, like 450000" : _;
    !y && x && (y = document.createElement("span"), y.className = "o-field__helper", y.id = `${f}-help`, $.append(y), m.setAttribute("aria-describedby", y.id)), y && (y.textContent = x, y.hidden = !x);
  };
  return m.addEventListener("blur", () => {
    const E = m.value.trim();
    let y = Y(E);
    const x = E !== "" && (!Number.isFinite(y) || !/^-?[\d,]*\.?\d*$/.test(E));
    M(x), !(E === "" || x) && (u !== void 0 && (y = Math.max(u, y)), p !== void 0 && (y = Math.min(p, y)), m.value = oe(y, n));
  }), m.addEventListener("keydown", (E) => {
    if (E.key !== "ArrowUp" && E.key !== "ArrowDown") return;
    E.preventDefault();
    const y = (Number.isFinite(Y(m.value)) ? Y(m.value) : 0) + (E.key === "ArrowUp" ? 1 : -1);
    m.value = String(p !== void 0 ? Math.min(p, u !== void 0 ? Math.max(u, y) : y) : u !== void 0 ? Math.max(u, y) : y);
  }), $;
}
function B({ label: e = "Badge", variant: s = "subtle", tone: t = "neutral", size: n = "sm", dot: o = !1, iconName: a = "" } = {}) {
  const r = document.createElement("span");
  return r.className = `o-badge o-badge--${s} o-badge--${t}${n === "md" ? " o-badge--md" : ""}`, r.innerHTML = `${o ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${a ? k(a) : ""}<span>${e}</span>`, r;
}
function ht({
  title: e = "Monthly budget",
  description: s = "Accounts & Finance · Nov 2026",
  body: t = "",
  size: n = "default",
  clickable: o = !1,
  href: a = "#",
  actionIcon: r = "",
  actionLabel: l = "More actions",
  primaryLabel: i = "",
  secondaryLabel: c = ""
} = {}) {
  const d = document.createElement(o ? "a" : "section");
  if (d.className = `o-card${n === "sm" ? " o-card--sm" : ""}${o ? " o-card--clickable" : ""}`, o && (d.href = a), d.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${e}</h3>${s ? `<p class="o-card__desc">${s}</p>` : ""}</div></div>`, r && !o) {
    const u = D({ label: "", variant: "ghost", startIcon: r });
    u.classList.add("o-btn--icon"), u.setAttribute("aria-label", l), u.querySelector("span")?.remove(), d.firstElementChild.append(u);
  }
  if (t) {
    const u = document.createElement("div");
    u.className = "o-card__content", typeof t == "string" ? u.innerHTML = t : u.append(t), d.append(u);
  }
  if ((i || c) && !o) {
    const u = document.createElement("div");
    u.className = "o-card__footer", c && u.append(D({ label: c, variant: "outline" })), i && u.append(D({ label: i })), d.append(u);
  }
  return d;
}
function ft({ value: e = "৳ 12,34,567", delta: s = "12%", trend: t = "up", good: n = !0, compare: o = "vs last month" } = {}) {
  const a = document.createElement("div");
  a.className = "o-stat", a.innerHTML = `<span class="o-stat__value">${e}</span><span class="o-stat__trend"></span>`;
  const r = a.querySelector(".o-stat__trend");
  return r.append(B({ label: `${t === "up" ? "▲" : "▼"} ${s}`, tone: n ? "success" : "error" })), r.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${o}</span>`), a;
}
function vt({ name: e = "Sajal Ahmed", src: s = "", size: t = "md" } = {}) {
  const n = document.createElement("span");
  n.className = `o-avatar o-avatar--${t}${s ? " o-avatar--image" : ""}`;
  const o = e.split(/\s+/).filter(Boolean).map((a) => a[0]).join("").slice(0, 2).toUpperCase();
  if (s) {
    const a = document.createElement("img");
    a.alt = e, a.src = s, a.onerror = () => {
      a.remove(), n.innerHTML = k("user");
    }, n.append(a);
  } else o ? (n.textContent = o, n.setAttribute("role", "img"), n.setAttribute("aria-label", e)) : n.innerHTML = k("user");
  return n;
}
function ke({ keys: e = "Ctrl K", size: s = "md" } = {}) {
  const t = document.createElement("span");
  return t.className = "o-kbd-group", t.innerHTML = e.split(" ").map((n) => `<kbd class="o-kbd${s === "sm" ? " o-kbd--sm" : ""}">${n}</kbd>`).join(""), t;
}
function $t({ shape: e = "line", width: s = "" } = {}) {
  const t = document.createElement("span");
  return t.className = `o-skeleton o-skeleton--${e}`, t.setAttribute("aria-hidden", "true"), s && (t.style.width = typeof s == "number" ? `${s}px` : s), t;
}
function _t({ size: e = "sm", tone: s = "brand", label: t = "Loading" } = {}) {
  const n = document.createElement("span");
  return n.className = `o-spin o-spin--${e} o-spin--${s}`, n.setAttribute("role", "status"), n.setAttribute("aria-label", t), n;
}
const Le = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function gt({ type: e = "no-data", size: s = "sm", title: t = "No vouchers yet", description: n = "Vouchers you create will appear here.", actionLabel: o = "New voucher", actionIcon: a = "plus", linkLabel: r = "" } = {}) {
  const l = document.createElement("div");
  if (l.className = `o-empty o-empty--${s}${e === "error" ? " o-empty--error" : ""}`, l.innerHTML = `<span class="o-empty__media" aria-hidden="true">${k(Le[e])}</span><div><p class="o-empty__title">${t}</p>${n ? `<p class="o-empty__desc">${n}</p>` : ""}</div>`, o || r) {
    const i = document.createElement("div");
    i.className = "o-empty__actions", o && i.append(D({ label: o, variant: "outline", startIcon: a })), r && i.append(D({ label: r, variant: "link" })), l.append(i);
  }
  return l;
}
const xe = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function yt({
  items: e = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: s = 1,
  orientation: t = "horizontal",
  size: n = "md"
} = {}) {
  const o = document.createElement("dl");
  return o.className = `o-dl${t === "vertical" ? " o-dl--vertical" : ""}${n === "sm" ? " o-dl--sm" : ""}${s > 1 ? " o-dl--multi" : ""}`, o.style.setProperty("--dl-cols", s), e.forEach((a) => {
    const r = document.createElement("div");
    r.className = "o-dl__item", r.innerHTML = `<dt>${a.label}</dt><dd${a.type === "amount" ? ' class="o-dl__amount"' : ""}>${a.type === "link" ? `<a href="#">${a.value}</a>` : a.type === "badge" ? "" : a.value}</dd>`, a.type === "badge" && r.querySelector("dd").append(B({ label: a.value, tone: xe[a.value] || "neutral" })), o.append(r);
  }), o;
}
let Me = 0;
function Ae({ text: e = "Edit voucher", shortcut: s = "", side: t = "top" } = {}) {
  const n = document.createElement("span");
  return n.className = "o-tooltip o-tooltip--static", n.dataset.side = t, n.innerHTML = `${e}${s ? `<span class="o-tooltip__shortcut">${s}</span>` : ""}`, n;
}
function Et(e, { text: s, shortcut: t = "", side: n = "top", delay: o = 300 } = {}) {
  const a = Ae({ text: s, shortcut: t, side: n });
  a.classList.remove("o-tooltip--static"), a.id = `o-tip-${++Me}`, a.setAttribute("role", "tooltip"), e.setAttribute("aria-describedby", a.id);
  let r;
  const l = () => {
    const d = e.getBoundingClientRect(), u = a.getBoundingClientRect(), p = window.scrollX, f = window.scrollY, v = 8, $ = {
      top: [d.top - u.height - v, d.left + d.width / 2 - u.width / 2],
      bottom: [d.bottom + v, d.left + d.width / 2 - u.width / 2],
      left: [d.top + d.height / 2 - u.height / 2, d.left - u.width - v],
      right: [d.top + d.height / 2 - u.height / 2, d.right + v]
    }[n];
    a.style.top = `${$[0] + f}px`, a.style.left = `${Math.max(4, $[1] + p)}px`;
  }, i = () => {
    clearTimeout(r), r = setTimeout(() => {
      document.body.append(a), l();
    }, o);
  }, c = () => {
    clearTimeout(r), a.remove();
  };
  return e.addEventListener("mouseenter", i), e.addEventListener("mouseleave", c), e.addEventListener("focus", i), e.addEventListener("blur", c), e.addEventListener("keydown", (d) => {
    d.key === "Escape" && c();
  }), c;
}
function kt({ label: e = "Uploading voucher file", value: s = 50, state: t = "active", helper: n = "84 / 168 rows", size: o = "md" } = {}) {
  const a = document.createElement("div");
  a.className = `o-progress o-progress--${t}${o === "sm" ? " o-progress--sm" : ""}`;
  const r = Math.round(Math.min(100, Math.max(0, t === "success" ? 100 : s))), l = t === "success" ? k("checkCircle") : t === "error" ? k("alert") : t === "indeterminate" ? "" : `<span class="o-progress__value">${r}%</span>`;
  return a.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${e}</span>${l}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${e}"${t === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r}"`}><div class="o-progress__fill" style="width:${r}%"></div></div>
    ${n ? `<span class="o-progress__helper">${n}</span>` : ""}`, a;
}
const se = (e) => Number(e).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), we = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function Lt({ columns: e, rows: s, selectable: t = !1, compact: n = !1, actions: o = !1, footer: a = !1, caption: r = "Journal vouchers" }) {
  let l = [...s], i = { key: null, dir: "asc" };
  const c = /* @__PURE__ */ new Set(), d = document.createElement("div");
  d.className = "o-table-wrap";
  const u = () => {
    const p = document.createElement("table");
    p.className = `o-table${n ? " o-table--compact" : ""}`;
    const f = i.key ? [...l].sort((b, m) => {
      const h = b[i.key], _ = m[i.key], M = typeof h == "number" ? h - _ : String(h).localeCompare(String(_));
      return i.dir === "asc" ? M : -M;
    }) : l, v = e.map((b) => {
      const m = b.type === "number" ? ' class="o-num"' : "";
      if (!b.sortable) return `<th scope="col"${m}>${b.label}</th>`;
      const h = i.key === b.key, _ = h ? i.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${m} aria-sort="${_}"><button type="button" class="o-sort" data-key="${b.key}" data-active="${h}">${b.label}${k(h ? i.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), $ = (b, m) => {
      const h = m[b.key];
      return b.type === "number" ? `<td class="o-num">${se(h)}</td>` : b.type === "link" ? `<td><a href="#">${h}</a></td>` : b.type === "muted" ? `<td class="o-muted">${h}</td>` : b.type === "status" ? `<td data-badge="${h}"></td>` : `<td>${h}</td>`;
    };
    if (p.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${r}</caption>
      <thead><tr>${t ? '<th class="o-cell-check" data-all></th>' : ""}${v}${o ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${f.map((b, m) => `<tr data-i="${l.indexOf(b)}" aria-selected="${c.has(l.indexOf(b))}">${t ? '<td class="o-cell-check" data-check></td>' : ""}${e.map((h) => $(h, b)).join("")}${o ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${b[e[0].key]}">${k("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${b[e[0].key]}">${k("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${b[e[0].key]}">${k("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${a ? `<tfoot><tr>${t ? "<td></td>" : ""}${e.map((b, m) => b.type === "number" ? `<td class="o-num">${se(l.reduce((h, _) => h + _[b.key], 0))}</td>` : `<td>${m === 0 ? "Total" : ""}</td>`).join("")}${o ? "<td></td>" : ""}</tr></tfoot>` : ""}`, p.querySelectorAll("[data-badge]").forEach((b) => b.append(B({ label: b.dataset.badge, tone: we[b.dataset.badge] || "neutral" }))), t) {
      const b = Q({ label: "", checked: c.size === 0 ? !1 : c.size === l.length ? !0 : "indeterminate" });
      b.querySelector("input").setAttribute("aria-label", "Select all rows"), b.querySelector("input").addEventListener("change", (m) => {
        l.forEach((h, _) => m.target.checked ? c.add(_) : c.delete(_)), u();
      }), p.querySelector("[data-all]").append(b), p.querySelectorAll("[data-check]").forEach((m) => {
        const h = Number(m.parentElement.dataset.i), _ = Q({ label: "", checked: c.has(h) });
        _.querySelector("input").setAttribute("aria-label", `Select ${l[h][e[0].key]}`), _.querySelector("input").addEventListener("change", (M) => {
          M.target.checked ? c.add(h) : c.delete(h), u();
        }), m.append(_);
      });
    }
    p.querySelectorAll(".o-sort").forEach((b) => b.addEventListener("click", () => {
      const m = b.dataset.key;
      i = { key: m, dir: i.key === m && i.dir === "asc" ? "desc" : "asc" }, u(), d.querySelector(`.o-sort[data-key="${m}"]`).focus();
    })), d.replaceChildren(p);
  };
  return u(), d;
}
let Se = 0;
function xt({ total: e = 42, page: s = 1, perPage: t = 10, perPageOptions: n = [10, 20, 50], noun: o = "bookings", onChange: a } = {}) {
  const r = document.createElement("nav");
  r.className = "o-pagination", r.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++Se}`;
  let i = { page: s, perPage: t };
  const c = () => {
    const d = Math.max(1, Math.ceil(e / i.perPage));
    i.page = Math.min(Math.max(1, i.page), d);
    const u = e ? (i.page - 1) * i.perPage + 1 : 0, p = Math.min(e, i.page * i.perPage);
    r.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${u}–${p} of ${e} ${o}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${n.map((f) => `<option${f === i.perPage ? " selected" : ""}>${f}</option>`).join("")}</select>${k("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${i.page} of ${d}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${i.page === 1 ? " disabled" : ""}>${k("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${i.page === d ? " disabled" : ""}>${k("chevronRight")}</button>
      </div>`, r.querySelector("select").addEventListener("change", (f) => {
      i = { page: 1, perPage: Number(f.target.value) }, c(), a?.(i), r.querySelector("select").focus();
    }), r.querySelectorAll("[data-dir]").forEach((f) => f.addEventListener("click", () => {
      i.page += Number(f.dataset.dir), c(), a?.(i);
      const v = r.querySelector(`[data-dir="${f.dataset.dir}"]`);
      (v.disabled ? r.querySelector("[data-dir]:not([disabled])") : v)?.focus();
    }));
  };
  return c(), r;
}
const Ne = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function Mt({
  tone: e = "info",
  title: s = "Bank statement imported",
  description: t = "42 entries matched, 3 need review.",
  showIcon: n = !0,
  actionLabel: o = "",
  closable: a = !0
} = {}) {
  const r = document.createElement("div");
  if (r.className = `o-alert o-alert--${e}`, r.setAttribute("role", e === "error" || e === "warning" ? "alert" : "status"), r.innerHTML = `${n ? `<span class="o-alert__icon">${k(Ne[e])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${s}</p>${t ? `<p class="o-alert__desc">${t}</p>` : ""}</div>`, o) {
    const l = document.createElement("div");
    l.className = "o-alert__actions", l.append(D({ label: o, variant: "outline" })), r.querySelector(".o-alert__content").append(l);
  }
  if (a) {
    const l = D({ label: "", variant: "ghost", startIcon: "x" });
    l.classList.add("o-btn--icon", "o-alert__close"), l.setAttribute("aria-label", "Close"), l.querySelector("span:not(.o-spinner)")?.remove(), l.addEventListener("click", () => r.remove()), r.append(l);
  }
  return r;
}
const re = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function De({ type: e = "success", title: s = "Voucher posted", description: t = "JV-0142 was posted to the general ledger.", actionLabel: n = "", onAction: o, onClose: a } = {}) {
  const r = document.createElement("div");
  r.className = `o-toast o-toast--${e}`, r.setAttribute("role", e === "error" ? "alert" : "status");
  const l = e === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : re[e] ? k(re[e]) : "";
  if (r.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${s}</p>${t ? `<p class="o-toast__desc">${t}</p>` : ""}</div>`, n) {
    const c = D({ label: n, variant: "outline" });
    c.classList.add("o-toast__action"), c.addEventListener("click", () => {
      o?.(), a?.();
    }), r.querySelector(".o-toast__content").append(c);
  }
  const i = D({ label: "", variant: "ghost", startIcon: "x" });
  return i.classList.add("o-btn--icon"), i.setAttribute("aria-label", "Close"), i.querySelector("span")?.remove(), i.addEventListener("click", () => a?.()), r.append(i), r;
}
function At({ duration: e, ...s } = {}) {
  e === void 0 && (e = s.type === "error" || s.actionLabel ? 0 : 5e3);
  let t = document.querySelector(".o-toaster");
  t || (t = document.createElement("section"), t.className = "o-toaster", t.setAttribute("aria-label", "Notifications"), document.body.append(t));
  let n;
  const o = () => {
    clearTimeout(n), a.classList.add("is-leaving"), setTimeout(() => a.remove(), 160);
  }, a = De({ ...s, onClose: o });
  t.append(a);
  const r = () => {
    s.type !== "loading" && e && (n = setTimeout(o, e));
  };
  return a.addEventListener("mouseenter", () => clearTimeout(n)), a.addEventListener("mouseleave", r), r(), o;
}
let qe = 0;
const Te = () => {
  const e = D({ label: "", variant: "ghost", startIcon: "x" });
  return e.classList.add("o-btn--icon"), e.setAttribute("aria-label", "Close"), e.querySelector("span")?.remove(), e;
};
function V(e, {
  label: s = "",
  title: t = "Dialog title",
  description: n = "",
  body: o = "",
  primaryLabel: a = "Save",
  cancelLabel: r = "Cancel",
  tertiaryLabel: l = "",
  destructive: i = !1,
  footer: c = !0,
  closable: d = !0,
  onPrimary: u,
  onClose: p,
  prefix: f = "o-dialog"
} = {}) {
  const v = `${f}-${++qe}`;
  e.setAttribute("aria-labelledby", `${v}-title`), n && e.setAttribute("aria-describedby", `${v}-desc`), e.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${s ? `<p class="o-dialog__label">${s}</p>` : ""}<h2 class="o-dialog__title" id="${v}-title">${t}</h2>${n ? `<p class="o-dialog__desc" id="${v}-desc">${n}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const $ = e.querySelector(".o-dialog__body");
  if (typeof o == "string" ? $.innerHTML = o : o && $.append(o), o || $.remove(), d) {
    const b = Te();
    b.addEventListener("click", () => p?.()), e.querySelector("header").append(b);
  }
  if (c) {
    const b = document.createElement("footer");
    b.className = "o-dialog__footer", l && b.append(D({ label: l, variant: "ghost" }));
    const m = document.createElement("span");
    if (m.className = "o-dialog__spacer", b.append(m), r) {
      const _ = D({ label: r, variant: "outline" });
      _.addEventListener("click", () => p?.()), b.append(_);
    }
    const h = D({ label: a, variant: i ? "destructive" : "primary" });
    h.addEventListener("click", () => u?.()), b.append(h), e.append(b);
  }
  return e;
}
function ce(e) {
  const s = e.querySelector('.o-dialog__body :is(input, select, textarea):not([disabled]):not([readonly]):not([type="hidden"])'), t = e.querySelector(".o-dialog__footer .o-btn:last-child"), n = t?.classList.contains("o-btn--destructive") ? e.querySelector(".o-dialog__footer .o-btn--outline") : null;
  (s || n || t || e).focus();
}
function de(e, s, t) {
  return async () => {
    const n = e.querySelector(".o-dialog__footer .o-btn:last-child");
    let o;
    try {
      const a = s?.();
      a && typeof a.then == "function" && (n?.setAttribute("aria-busy", "true"), n && (n.disabled = !0)), o = await a;
    } catch (a) {
      o = !1, console.error(a);
    } finally {
      n?.removeAttribute("aria-busy"), n && (n.disabled = !1);
    }
    o !== !1 && t();
  };
}
function wt({ size: e = "md", ...s } = {}) {
  const t = document.createElement("div");
  return t.className = `o-dialog o-dialog--${e}`, t.setAttribute("role", "dialog"), V(t, s);
}
function St({ size: e = "md", onPrimary: s, onClose: t, ...n } = {}) {
  const o = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-dialog--${e}`;
  const r = () => {
    a.close();
  };
  return a.addEventListener("close", () => {
    a.remove(), t?.(), o?.focus?.();
  }), V(a, { ...n, onClose: r, onPrimary: de(a, s, r) }), document.body.append(a), a.showModal(), ce(a), r;
}
const Ce = { destructive: "trash", warning: "triangle", info: "info" }, ue = (e, s) => (e.classList.add("o-alert-dialog", `o-alert-dialog--${s}`), e.querySelector(".o-dialog__header").insertAdjacentHTML("afterbegin", `<span class="o-alert-dialog__icon" aria-hidden="true">${k(Ce[s])}</span>`), e);
function Nt({ tone: e = "destructive", title: s = "Delete JV-0142?", description: t = "This removes the voucher and its 3 lines. You can't undo this.", actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  const a = document.createElement("div");
  return a.className = "o-dialog", a.setAttribute("role", "alertdialog"), V(a, { title: s, description: t, primaryLabel: n, cancelLabel: o, destructive: e === "destructive", closable: !1 }), ue(a, e);
}
function Dt({ tone: e = "destructive", title: s, description: t, actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  return new Promise((a) => {
    const r = document.activeElement, l = document.createElement("dialog");
    l.className = "o-dialog", l.setAttribute("role", "alertdialog");
    let i = !1;
    V(l, {
      title: s,
      description: t,
      primaryLabel: n,
      cancelLabel: o,
      destructive: e === "destructive",
      closable: !1,
      onClose: () => l.close(),
      onPrimary: () => {
        i = !0, l.close();
      }
    }), ue(l, e), l.addEventListener("close", () => {
      l.remove(), r?.focus?.(), a(i);
    }), document.body.append(l), l.showModal(), l.querySelector(".o-dialog__footer .o-btn--outline")?.focus();
  });
}
function He({ items: e = [{ label: "Edit", icon: "pencil" }, { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" }, { label: "Export PDF", icon: "download" }, { divider: !0 }, { label: "Delete", icon: "trash", destructive: !0 }], label: s = "Actions" } = {}) {
  const t = document.createElement("div");
  return t.className = "o-menu", t.setAttribute("role", "menu"), t.setAttribute("aria-label", s), e.forEach((n) => {
    if (n.divider) {
      const a = document.createElement("div");
      a.className = "o-menu__divider", a.setAttribute("role", "separator"), t.append(a);
      return;
    }
    if (n.group) {
      const a = document.createElement("div");
      a.className = "o-menu__group", a.textContent = n.group, a.setAttribute("role", "presentation"), t.append(a);
      return;
    }
    const o = document.createElement("div");
    if (o.className = `o-menu__item${n.destructive ? " o-menu__item--destructive" : ""}`, o.setAttribute("role", "menuitem"), o.tabIndex = -1, n.disabled && o.setAttribute("aria-disabled", "true"), o.innerHTML = `${n.icon ? k(n.icon) : ""}<span class="o-menu__label"><span>${n.label}</span>${n.description ? `<span class="o-menu__desc">${n.description}</span>` : ""}</span>`, n.shortcut) {
      const a = ke({ keys: n.shortcut, size: "sm" });
      o.append(a);
    }
    o._onSelect = n.onSelect, t.append(o);
  }), t;
}
function qt(e, s = {}) {
  e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", "false");
  let t = null;
  const n = () => [...t.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')], o = (l = !0) => {
    t && (t.remove(), t = null, e.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", a, !0), l && e.focus());
  }, a = (l) => {
    t && !t.contains(l.target) && !e.contains(l.target) && o(!1);
  }, r = (l = !0) => {
    t = He(s), t.classList.add("o-menu--floating"), document.body.append(t);
    const i = e.getBoundingClientRect();
    t.style.top = `${i.bottom + window.scrollY + 4}px`, t.style.left = `${Math.min(i.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - t.offsetWidth - 8)}px`, e.setAttribute("aria-expanded", "true");
    const c = n();
    (l ? c[0] : c.at(-1))?.focus(), t.addEventListener("keydown", (d) => {
      const u = n(), p = u.indexOf(document.activeElement);
      d.key === "ArrowDown" && (d.preventDefault(), u[(p + 1) % u.length].focus()), d.key === "ArrowUp" && (d.preventDefault(), u[(p - 1 + u.length) % u.length].focus()), d.key === "Home" && (d.preventDefault(), u[0].focus()), d.key === "End" && (d.preventDefault(), u.at(-1).focus()), (d.key === "Escape" || d.key === "Tab") && (d.preventDefault(), o()), (d.key === "Enter" || d.key === " ") && (d.preventDefault(), document.activeElement.click());
    }), t.addEventListener("click", (d) => {
      const u = d.target.closest(".o-menu__item");
      if (!u || u.getAttribute("aria-disabled") === "true") return;
      const p = u._onSelect;
      o(), p?.();
    }), setTimeout(() => document.addEventListener("pointerdown", a, !0));
  };
  return e.addEventListener("click", () => t ? o() : r()), e.addEventListener("keydown", (l) => {
    l.key === "ArrowDown" && (l.preventDefault(), t || r(!0)), l.key === "ArrowUp" && (l.preventDefault(), t || r(!1));
  }), { close: o };
}
let Pe = 0;
function Fe({
  options: e = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging"],
  selection: s = "single",
  selected: t = ["Theta Dye Works"],
  addNewLabel: n = "",
  emptyText: o = "No matches",
  label: a = "Options",
  onChange: r
} = {}) {
  const l = `o-opts-${++Pe}`, i = document.createElement("ul");
  i.className = "o-options", i.id = l, i.setAttribute("role", "listbox"), i.setAttribute("aria-label", a), s === "multiple" && i.setAttribute("aria-multiselectable", "true");
  let c = new Set(t);
  const d = e.map((p) => typeof p == "string" ? { label: p, value: p } : { value: p.label, ...p }), u = () => {
    if (i.innerHTML = "", d.length || (i.innerHTML = `<li class="o-options__empty" role="presentation">${o}</li>`), d.forEach((p, f) => {
      const v = document.createElement("li");
      v.className = "o-option", v.id = `${l}-${f}`, v.setAttribute("role", "option"), v.setAttribute("aria-selected", String(c.has(p.value))), p.disabled && v.setAttribute("aria-disabled", "true"), v.innerHTML = `<span class="o-menu__label">${p.label}</span>${k("check", "o-icon o-option__check")}`, v.addEventListener("mousedown", ($) => $.preventDefault()), v.addEventListener("click", () => {
        p.disabled || (s === "multiple" ? c.has(p.value) ? c.delete(p.value) : c.add(p.value) : c = /* @__PURE__ */ new Set([p.value]), u(), r?.(s === "multiple" ? [...c] : p.value));
      }), i.append(v);
    }), n) {
      const p = document.createElement("li");
      p.className = "o-option o-option--add", p.setAttribute("role", "option"), p.setAttribute("aria-selected", "false"), p.innerHTML = `${k("plus")}<span class="o-menu__label">${n}</span>`, i.append(p);
    }
  };
  return i.setOptions = (p) => {
    d.splice(0, d.length, ...p.map((f) => typeof f == "string" ? { label: f, value: f } : { value: f.label, ...f })), u();
  }, i.setSelected = (p) => {
    c = new Set(p), u();
  }, u(), i;
}
function Tt({
  steps: e = [{ label: "Approval 1 · Merchandising", helper: "Approved by Rahim · 12 Jul", state: "complete" }, { label: "Approval 2 · Accounts", helper: "Waiting for Karim", state: "current" }, { label: "Approval 3 · Management", helper: "Not started", state: "upcoming" }],
  orientation: s = "horizontal",
  label: t = "Approval progress"
} = {}) {
  const n = document.createElement("ol");
  n.className = `o-stepper${s === "vertical" ? " o-stepper--vertical" : ""}`, n.setAttribute("aria-label", t);
  const o = { complete: "Done", current: "Current step", upcoming: "Not started", error: "Rejected" };
  return e.forEach((a, r) => {
    const l = document.createElement("li");
    l.className = `o-step o-step--${a.state}`, a.state === "current" && l.setAttribute("aria-current", "step");
    const i = a.state === "complete" ? k("check") : a.state === "error" ? k("x") : a.state === "current" ? "" : String(r + 1);
    l.innerHTML = `<div class="o-step__track"><span class="o-step__dot" aria-hidden="true">${i}</span><span class="o-step__line"></span></div>
      <div class="o-step__text"><span class="o-step__label">${a.label}<span style="position:absolute;left:-9999px">, ${o[a.state]}</span></span>${a.helper ? `<span class="o-step__helper">${a.helper}</span>` : ""}</div>`, n.append(l);
  }), n;
}
const Ie = { created: "plus", updated: "pencil", approved: "check", rejected: "x" };
function Ct({
  items: e = [{ type: "approved", title: "Rahim approved the booking", meta: "Approval 1 of 3 · Today, 10:42" }, { type: "updated", title: "Sajal updated the booking · Rev. 1", meta: "Finish qty 10.76 → 12.00 kg · Yesterday, 16:05" }, { type: "rejected", title: "Karim rejected the booking", meta: "Reason: quantity mismatch · Yesterday, 11:20" }, { type: "created", title: "Sajal created the booking", meta: "08 Jul 2024, 09:15" }],
  label: s = "History"
} = {}) {
  const t = document.createElement("ol");
  return t.className = "o-timeline", t.setAttribute("aria-label", s), t.innerHTML = e.map((n) => `<li class="o-tl-item o-tl-item--${n.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${k(Ie[n.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${n.title}</span>${n.meta ? `<span class="o-tl-item__meta">${n.meta}</span>` : ""}</div></li>`).join(""), t;
}
function Ht({ title: e = "Bank details", description: s = "Payments are made from this account.", fields: t = [], columns: n = 1 } = {}) {
  const o = document.createElement("fieldset");
  o.className = "o-fieldset", o.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${e}</span>${s ? `<span class="o-fieldset__desc">${s}</span>` : ""}</legend><div class="o-fieldset__content"></div>`;
  const a = o.querySelector(".o-fieldset__content");
  return a.style.setProperty("--fs-cols", n), t.forEach((r) => a.append(r)), o;
}
function Pt({ size: e = "md", ...s } = {}) {
  const t = document.createElement("div");
  return t.className = `o-dialog o-sheet o-dialog--${e}`, t.setAttribute("role", "dialog"), V(t, { prefix: "o-sheet", ...s });
}
function Ft({ size: e = "md", onPrimary: s, onClose: t, ...n } = {}) {
  const o = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-sheet o-dialog--${e}`;
  const r = () => a.close();
  return a.addEventListener("close", () => {
    a.remove(), t?.(), o?.focus?.();
  }), V(a, { prefix: "o-sheet", ...n, onClose: r, onPrimary: de(a, s, r) }), document.body.append(a), a.showModal(), ce(a), r;
}
function je({ items: e = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const s = document.createElement("nav");
  return s.className = "o-breadcrumb", s.setAttribute("aria-label", "Breadcrumb"), s.innerHTML = `<ol>${e.map((t, n) => n < e.length - 1 ? `<li><a href="#">${t}</a>${k("chevronRight")}</li>` : `<li><span aria-current="page">${t}</span></li>`).join("")}</ol>`, s;
}
function Re({ tabs: e = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: s = 0, onChange: t, label: n = "Sections" } = {}) {
  const o = document.createElement("div");
  o.className = "o-tabs", o.setAttribute("role", "tablist"), o.setAttribute("aria-label", n);
  const a = (r, l) => {
    o.querySelectorAll(".o-tab").forEach((i, c) => {
      i.setAttribute("aria-selected", String(r === c)), i.tabIndex = r === c ? 0 : -1, r === c && l && i.focus();
    }), t?.(r);
  };
  return e.forEach((r, l) => {
    const i = document.createElement("button");
    i.type = "button", i.className = "o-tab", i.setAttribute("role", "tab"), i.textContent = r.label, r.count !== void 0 && i.append(B({ label: String(r.count), tone: "neutral" })), i.addEventListener("click", () => a(l)), i.addEventListener("keydown", (c) => {
      const d = e.length;
      c.key === "ArrowRight" && (c.preventDefault(), a((l + 1) % d, !0)), c.key === "ArrowLeft" && (c.preventDefault(), a((l - 1 + d) % d, !0)), c.key === "Home" && (c.preventDefault(), a(0, !0)), c.key === "End" && (c.preventDefault(), a(d - 1, !0));
    }), o.append(i);
  }), o.querySelectorAll(".o-tab").forEach((r, l) => {
    r.setAttribute("aria-selected", String(l === s)), r.tabIndex = l === s ? 0 : -1;
  }), o;
}
function It({
  breadcrumb: e = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: s = "Journal voucher JV-0142",
  status: t = "Draft",
  statusTone: n = "warning",
  meta: o = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: a = "Save draft",
  primaryLabel: r = "Submit for approval",
  primaryIcon: l = "send",
  showMore: i = !0,
  tabs: c = !0
} = {}) {
  const d = document.createElement("header");
  d.className = `o-page-header${c ? "" : " o-page-header--no-tabs"}`, e?.length && d.append(je({ items: e }));
  const u = document.createElement("div");
  u.className = "o-page-header__row", u.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${s}</h1></div><div class="o-page-header__actions"></div>`, t && u.firstElementChild.append(B({ label: t, tone: n, size: "md" }));
  const p = u.lastElementChild;
  if (i) {
    const f = D({ label: "", variant: "outline", startIcon: "more" });
    f.classList.add("o-btn--icon"), f.setAttribute("aria-label", "More actions"), f.querySelector("span")?.remove(), p.append(f);
  }
  if (a && p.append(D({ label: a, variant: "outline" })), r && p.append(D({ label: r, startIcon: l })), d.append(u), o) {
    const f = document.createElement("p");
    f.className = "o-page-header__meta", f.textContent = o, d.append(f);
  }
  return c && d.append(Re(Array.isArray(c) ? { tabs: c } : {})), d;
}
const Be = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], Ve = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger" },
  { group: "Reports" }
];
function jt({ brand: e = "Kestrel", product: s = "ERP", modules: t = Be, activeModule: n = 1, title: o = "Accounts & Finance", nav: a = Ve, collapsed: r = !1, onToggle: l } = {}) {
  const i = document.createElement("aside");
  i.className = "o-sidebar", i.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${e[0]}</span><span class="o-sidebar__name">${e} <span>${s}</span></span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${t.map(([v, $], b) => `<button type="button" class="o-rail-item"${b === n ? ' aria-current="true"' : ""}>${k(v)}<span>${$}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${o}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${o}</h2></div><div data-nav></div></nav></div>`;
  const c = D({ label: "", variant: "ghost", startIcon: "panel" });
  c.classList.add("o-btn--icon"), c.setAttribute("aria-label", "Collapse sidebar"), c.querySelector("span")?.remove(), i.querySelector(".o-sidebar__head").append(c);
  const d = D({ label: "", variant: "ghost", startIcon: "panel" });
  d.classList.add("o-btn--icon", "o-sidebar__expand"), d.setAttribute("aria-label", "Expand sidebar"), d.querySelector("span")?.remove(), i.querySelector(".o-sidebar__rail").prepend(d);
  const u = i.querySelector(".o-sidebar__panel");
  u.id = u.id || `o-panel-${Math.random().toString(36).slice(2, 8)}`, [c, d].forEach((v) => v.setAttribute("aria-controls", u.id));
  const p = (v, $) => {
    i.classList.toggle("o-sidebar--collapsed", v), u.hidden = v, c.setAttribute("aria-expanded", String(!v)), d.setAttribute("aria-expanded", String(!v)), $ && (v ? d : c).focus(), l?.(v);
  };
  c.addEventListener("click", () => p(!0, !0)), d.addEventListener("click", () => p(!1, !0)), i.setCollapsed = (v) => p(v, !1), p(r, !1);
  const f = i.querySelector("[data-nav]");
  return a.forEach((v, $) => {
    if (v.group) {
      const h = document.createElement("p");
      h.className = "o-sidebar__group", h.textContent = v.group, f.append(h);
      return;
    }
    if (!v.items) {
      const h = document.createElement("a");
      h.href = "#", h.className = "o-side-item", h.innerHTML = `<span>${v.label}</span>`, v.current && h.setAttribute("aria-current", "page"), f.append(h);
      return;
    }
    const b = document.createElement("button");
    b.type = "button", b.className = "o-side-item", b.setAttribute("aria-expanded", String(!!v.open)), b.setAttribute("aria-controls", `o-tree-${$}`), b.innerHTML = `<span>${v.label}</span>${k("chevronDown")}`;
    const m = document.createElement("ul");
    m.className = "o-side-tree", m.id = `o-tree-${$}`, m.hidden = !v.open, v.items.forEach((h) => {
      const _ = document.createElement("li");
      _.innerHTML = `<a href="#" class="o-side-sub"${h.current ? ' aria-current="page"' : ""}><span>${h.label}</span></a>`, h.count && _.querySelector("span").append(B({ label: String(h.count), tone: "neutral" })), m.append(_);
    }), b.addEventListener("click", () => {
      const h = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(h)), m.hidden = !h;
    }), f.append(b, m);
  }), i.querySelectorAll(".o-rail-item").forEach((v) => v.addEventListener("click", () => {
    i.querySelectorAll(".o-rail-item").forEach(($) => $.removeAttribute("aria-current")), v.setAttribute("aria-current", "true");
  })), i;
}
function Rt({ placeholder: e = "Search vouchers, ledgers, parties…", notifications: s = 12, name: t = "Sajal Ahmed", role: n = "Accountant" } = {}) {
  const o = document.createElement("header");
  o.className = "o-header";
  const a = t.split(" ").map((c) => c[0]).join("").slice(0, 2).toUpperCase();
  o.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${k("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${e}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${a}</span><span class="o-user__text"><span class="o-user__name">${t}</span><span class="o-user__role">${n}</span></span>${k("chevronDown")}</button></div>`;
  const r = D({ label: "", variant: "ghost", startIcon: "bell" });
  r.classList.add("o-btn--icon"), r.querySelector("span")?.remove(), r.setAttribute("aria-label", s ? `Notifications, ${s} unread` : "Notifications");
  const l = o.querySelector(".o-notify");
  if (l.append(r), s) {
    const c = document.createElement("span");
    c.className = "o-notify__badge", c.setAttribute("aria-hidden", "true"), c.textContent = s > 99 ? "99+" : s, l.append(c);
  }
  const i = o.querySelector("input");
  return document.addEventListener("keydown", (c) => {
    (c.ctrlKey || c.metaKey) && c.key.toLowerCase() === "k" && o.isConnected && (c.preventDefault(), i.focus());
  }), o;
}
let Ue = 0;
function Bt({
  label: e = "Party",
  options: s = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging", "Mu Trims", "Nu Labels"],
  value: t = "",
  placeholder: n = "Search…",
  helper: o = "",
  state: a = "default",
  required: r = !1,
  addNewLabel: l = "",
  onChange: i,
  onAddNew: c
} = {}) {
  const d = `o-combo-${++Ue}`, u = document.createElement("div");
  u.className = `o-field o-combobox${a !== "default" ? ` o-field--${a}` : ""}`;
  const p = a === "disabled" || a === "readonly";
  u.innerHTML = `<label class="o-field__label" for="${d}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input o-combobox__control"><input id="${d}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="${n}" value="${t}"${a === "disabled" ? " disabled" : ""}${a === "readonly" ? " readonly" : ""}${a === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-combobox__toggle" tabindex="-1" aria-label="Show options"${p ? " disabled" : ""}>${k("chevronDown")}</button></div>
    ${o ? `<span class="o-field__helper">${o}</span>` : ""}`;
  const f = u.querySelector("input"), v = u.querySelector(".o-combobox__control");
  let $ = t, b = -1;
  const m = Fe({ options: s, selected: t ? [t] : [], label: e, addNewLabel: "", onChange: (g) => x(g) });
  m.classList.add("o-options--floating", "o-combobox__list"), m.hidden = !0, f.setAttribute("aria-controls", m.id), u.append(m);
  const h = () => [...m.querySelectorAll(".o-option")], _ = (g) => {
    const N = h();
    N.forEach((S) => S.classList.remove("is-active")), b = N.length ? (g + N.length) % N.length : -1, b >= 0 && (N[b].classList.add("is-active"), f.setAttribute("aria-activedescendant", N[b].id || ""), N[b].scrollIntoView({ block: "nearest" }));
  }, M = () => {
    const g = f.value.trim().toLowerCase(), N = s.filter((S) => S.toLowerCase().includes(g));
    if (m.setOptions(N), m.setSelected($ ? [$] : []), l && g && !s.some((S) => S.toLowerCase() === g)) {
      const S = document.createElement("li");
      S.className = "o-option o-option--add", S.id = `${m.id}-add`, S.setAttribute("role", "option"), S.setAttribute("aria-selected", "false"), S.innerHTML = `${k("plus")}<span class="o-menu__label">${l.replace("{query}", f.value.trim())}</span>`, S.addEventListener("mousedown", (L) => L.preventDefault()), S.addEventListener("click", () => {
        const L = f.value.trim();
        y(), c?.(L);
      }), m.append(S);
    }
    !N.length && !m.querySelector(".o-option--add") && (m.innerHTML = `<li class="o-options__empty" role="presentation">No matches for “${f.value.trim()}”</li>`), _(N.indexOf($) >= 0 ? N.indexOf($) : 0);
  }, E = () => {
    p || !m.hidden || (m.hidden = !1, f.setAttribute("aria-expanded", "true"), u.classList.add("is-open"), M());
  }, y = () => {
    m.hidden = !0, f.setAttribute("aria-expanded", "false"), f.removeAttribute("aria-activedescendant"), u.classList.remove("is-open");
  };
  function x(g) {
    $ = g, f.value = g, y(), i?.(g);
  }
  return f.addEventListener("focus", E), f.addEventListener("click", E), f.addEventListener("input", () => {
    E(), M();
  }), f.addEventListener("blur", () => {
    y(), s.includes(f.value) || (f.value = $);
  }), f.addEventListener("keydown", (g) => {
    g.key === "ArrowDown" ? (g.preventDefault(), m.hidden ? E() : _(b + 1)) : g.key === "ArrowUp" ? (g.preventDefault(), _(b - 1)) : g.key === "Enter" && !m.hidden && b >= 0 ? (g.preventDefault(), h()[b].click()) : g.key === "Escape" && (y(), f.value = $);
  }), u.querySelector(".o-combobox__toggle").addEventListener("mousedown", (g) => {
    g.preventDefault(), m.hidden ? (f.focus(), E()) : y();
  }), v.addEventListener("mousedown", (g) => {
    g.target === v && (g.preventDefault(), f.focus());
  }), u;
}
let Ye = 0;
const X = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], Oe = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], C = (e, s) => e && s && e.toDateString() === s.toDateString(), R = (e) => e ? `${String(e.getDate()).padStart(2, "0")}/${String(e.getMonth() + 1).padStart(2, "0")}/${e.getFullYear()}` : "", ze = (e) => {
  const s = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());
  if (!s) return null;
  const t = new Date(+s[3], +s[2] - 1, +s[1]);
  return t.getMonth() === +s[2] - 1 ? t : null;
};
function We({ type: e = "single", value: s = null, month: t = null, min: n = null, max: o = null, today: a = /* @__PURE__ */ new Date(), showFooter: r = !0, onChange: l } = {}) {
  const i = document.createElement("div");
  i.className = "o-calendar";
  let c = e === "range" ? s || [null, null] : s;
  const d = t || (e === "range" ? c[0] : c) || a;
  let u = new Date(d.getFullYear(), d.getMonth(), 1), p = (e === "range" ? c[0] : c) || a;
  const f = (b) => n && b < new Date(n.toDateString()) || o && b > o, v = (b) => {
    const m = u.getFullYear(), h = u.getMonth(), _ = new Date(m, h, 1 - new Date(m, h, 1).getDay()), M = Array.from({ length: 42 }, (x, g) => new Date(_.getFullYear(), _.getMonth(), _.getDate() + g)), [E, y] = e === "range" ? c : [c, null];
    i.innerHTML = `<div class="o-calendar__body"><div class="o-calendar__head">
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="-1" aria-label="Previous month">${k("chevronLeft")}</button>
      <span class="o-calendar__title" aria-live="polite">${X[h]} ${m}</span>
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="1" aria-label="Next month">${k("chevronRight")}</button></div>
      <table class="o-calendar__grid" role="grid" aria-label="${X[h]} ${m}"><thead><tr>${Oe.map((x) => `<th scope="col" abbr="${x}">${x}</th>`).join("")}</tr></thead><tbody>
      ${[0, 1, 2, 3, 4, 5].map((x) => `<tr>${M.slice(x * 7, x * 7 + 7).map((g) => {
      const N = C(g, E) || C(g, y), S = E && y && g > E && g < y, L = ["o-calendar__day", g.getMonth() !== h && "is-outside", N && "is-selected", S && "is-in-range", C(g, E) && y && "is-range-start", C(g, y) && "is-range-end", C(g, a) && "is-today"].filter(Boolean).join(" ");
      return `<td role="gridcell" class="${S || y && (C(g, E) || C(g, y)) ? "o-calendar__cell--range" : ""}${C(g, E) && y ? " is-start" : ""}${C(g, y) ? " is-end" : ""}"><button type="button" class="${L}" data-date="${g.toISOString()}" tabindex="${C(g, p) ? 0 : -1}" aria-pressed="${N}"${f(g) ? " disabled" : ""} aria-label="${g.getDate()} ${X[g.getMonth()]} ${g.getFullYear()}">${g.getDate()}</button></td>`;
    }).join("")}</tr>`).join("")}</tbody></table></div>
      ${r ? '<div class="o-calendar__footer"><button type="button" class="o-btn o-btn--ghost" data-act="today">Today</button><button type="button" class="o-btn o-btn--ghost" data-act="clear">Clear</button></div>' : ""}`, b && i.querySelector('.o-calendar__day[tabindex="0"]')?.focus();
  }, $ = (b) => {
    if (e === "range") {
      const [m, h] = c;
      c = !m || h || b < m ? [b, null] : [m, b];
    } else c = b;
    p = b, v(!0), l?.(c);
  };
  return i.addEventListener("click", (b) => {
    const m = b.target.closest("[data-nav]"), h = b.target.closest(".o-calendar__day"), _ = b.target.closest("[data-act]");
    m ? (u = new Date(u.getFullYear(), u.getMonth() + +m.dataset.nav, 1), v()) : h ? $(new Date(h.dataset.date)) : _?.dataset.act === "today" ? (u = new Date(a.getFullYear(), a.getMonth(), 1), $(new Date(a.toDateString()))) : _?.dataset.act === "clear" && (c = e === "range" ? [null, null] : null, v(), l?.(c));
  }), i.addEventListener("keydown", (b) => {
    if (!b.target.classList.contains("o-calendar__day")) return;
    const m = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[b.key];
    if (!m && b.key !== "PageUp" && b.key !== "PageDown") return;
    b.preventDefault();
    const h = new Date(b.target.dataset.date);
    p = m ? new Date(h.getFullYear(), h.getMonth(), h.getDate() + m) : new Date(h.getFullYear(), h.getMonth() + (b.key === "PageUp" ? -1 : 1), h.getDate()), u = new Date(p.getFullYear(), p.getMonth(), 1), v(!0);
  }), i.setValue = (b) => {
    c = b, v();
  }, v(), i;
}
function Vt({ label: e = "Date", value: s = null, placeholder: t = "DD/MM/YYYY", helper: n = "", state: o = "default", required: a = !1, min: r = null, max: l = null, today: i, onChange: c } = {}) {
  const d = `o-date-${++Ye}`, u = document.createElement("div");
  u.className = `o-field o-date-picker${o !== "default" ? ` o-field--${o}` : ""}`;
  const p = o === "disabled" || o === "readonly";
  u.innerHTML = `<label class="o-field__label" for="${d}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input"><input id="${d}" inputmode="numeric" placeholder="${t}" value="${R(s)}"${o === "disabled" ? " disabled" : ""}${o === "readonly" ? " readonly" : ""}${o === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-date-picker__toggle" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false"${p ? " disabled" : ""}>${k("calendar")}</button></div>
    <span class="o-field__helper"${n ? "" : " hidden"}>${n}</span>`;
  const f = u.querySelector("input"), v = u.querySelector(".o-date-picker__toggle"), $ = u.querySelector(".o-field__helper");
  let b = s;
  const m = document.createElement("div");
  m.className = "o-date-picker__popover", m.setAttribute("role", "dialog"), m.setAttribute("aria-label", `Choose ${e.toLowerCase()}`), m.hidden = !0;
  const h = We({ value: b, min: r, max: l, today: i, onChange: (x) => {
    _(x), x && (E(), f.focus());
  } });
  m.append(h), u.append(m);
  const _ = (x) => {
    b = x, f.value = R(x), c?.(x);
  }, M = () => {
    m.hidden = !1, v.setAttribute("aria-expanded", "true"), h.setValue(b), (h.querySelector(".o-calendar__day.is-selected") || h.querySelector('.o-calendar__day[tabindex="0"]'))?.focus();
  }, E = () => {
    m.hidden = !0, v.setAttribute("aria-expanded", "false");
  };
  v.addEventListener("click", () => m.hidden ? M() : E()), m.addEventListener("keydown", (x) => {
    x.key === "Escape" && (E(), v.focus());
  }), document.addEventListener("mousedown", (x) => {
    !m.hidden && !u.contains(x.target) && E();
  });
  const y = () => r && l ? `Pick a date between ${R(r)} and ${R(l)}` : r ? `Pick a date on or after ${R(r)}` : `Pick a date on or before ${R(l)}`;
  return f.addEventListener("blur", () => {
    if (!f.value.trim()) {
      _(null);
      return;
    }
    const x = ze(f.value), g = !x || r && x < r || l && x > l;
    u.classList.toggle("o-field--error", !!g), f.toggleAttribute("aria-invalid", !!g), $.hidden = !g && !n, $.textContent = g ? x ? y() : "Use DD/MM/YYYY, for example 05/11/2026" : n, g || _(x);
  }), u;
}
let Je = 0;
const J = (e) => e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
function W({ name: e = "Rahman_invoice_Nov.pdf", bytes: s = 2097152, progress: t = 50, state: n = "uploading", error: o = "Upload failed. Check your connection and try again.", retry: a = !0, onRemove: r, onRetry: l } = {}) {
  const i = document.createElement("li");
  i.className = `o-file-item o-file-item--${n}`;
  const c = n === "uploading" ? `${J(s * t / 100)} of ${J(s)} · ${t}%` : n === "error" ? o : J(s);
  return i.innerHTML = `${k(n === "error" ? "alert" : "file", "o-icon o-file-item__icon")}
    <div class="o-file-item__body"><span class="o-file-item__name">${e}</span>
      ${n === "uploading" ? `<div class="o-progress" role="progressbar" aria-label="Uploading ${e}" aria-valuenow="${t}" aria-valuemin="0" aria-valuemax="100"><div class="o-progress__track"><div class="o-progress__fill" style="width:${t}%"></div></div></div>` : ""}
      <span class="o-file-item__meta"${n === "error" ? ' role="alert"' : ""}>${c}</span></div>
    <div class="o-file-item__actions">
      ${n === "error" && a ? '<button type="button" class="o-btn o-btn--ghost" data-act="retry">Retry</button>' : ""}
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-act="remove" aria-label="${n === "uploading" ? "Cancel upload of" : "Remove"} ${e}">${k(n === "uploading" ? "x" : "trash")}</button></div>`, i.querySelector('[data-act="remove"]').addEventListener("click", () => {
    r?.(), i.remove();
  }), i.querySelector('[data-act="retry"]')?.addEventListener("click", () => l?.()), i;
}
function Ut({ label: e = "Attachments", helper: s = "PDF, JPG, PNG, XLSX up to 10 MB each", accept: t = ".pdf,.jpg,.jpeg,.png,.xlsx", maxBytes: n = 10485760, multiple: o = !0, state: a = "default", error: r = "", files: l = [], onFiles: i } = {}) {
  const c = `o-upload-${++Je}`, d = document.createElement("div");
  d.className = "o-file-upload", d.innerHTML = `${e ? `<span class="o-field__label" id="${c}-label">${e}</span>` : ""}
    <label class="o-drop-zone o-drop-zone--${a}" for="${c}">
      <input id="${c}" type="file" class="o-drop-zone__input" accept="${t}"${o ? " multiple" : ""}${a === "disabled" ? " disabled" : ""}${e ? ` aria-labelledby="${c}-label ${c}-text"` : ""} aria-describedby="${c}-help">
      ${k("upload", "o-icon o-drop-zone__icon")}
      <span class="o-drop-zone__title" id="${c}-text">Drag files here or <span class="o-drop-zone__link">browse</span></span>
      <span class="o-drop-zone__helper" id="${c}-help">${a === "error" && r ? r : s}</span>
    </label><ul class="o-file-upload__list" aria-label="Uploaded files"></ul>`;
  const u = d.querySelector(".o-drop-zone"), p = d.querySelector("input"), f = d.querySelector("ul");
  l.forEach(($) => f.append(W($)));
  const v = ($) => {
    const b = t.split(",").map((m) => m.trim().toLowerCase());
    [...$].forEach((m) => {
      const h = `.${m.name.split(".").pop().toLowerCase()}`;
      b.includes(h) ? m.size > n ? f.append(W({ name: m.name, bytes: m.size, state: "error", retry: !1, error: `Larger than ${J(n)}` })) : f.append(W({ name: m.name, bytes: m.size, state: "uploaded" })) : f.append(W({ name: m.name, bytes: m.size, state: "error", retry: !1, error: `${h.toUpperCase().slice(1)} files aren't allowed` }));
    }), i?.([...$]);
  };
  return p.addEventListener("change", () => {
    v(p.files), p.value = "";
  }), ["dragenter", "dragover"].forEach(($) => u.addEventListener($, (b) => {
    a !== "disabled" && (b.preventDefault(), u.classList.add("is-dragging"));
  })), ["dragleave", "drop"].forEach(($) => u.addEventListener($, () => u.classList.remove("is-dragging"))), u.addEventListener("drop", ($) => {
    a !== "disabled" && ($.preventDefault(), v($.dataTransfer.files));
  }), d;
}
function le({ size: e = "md", type: s = "image", src: t = "", alt: n = "Fabric swatch", count: o = 3, selected: a = !1, onClick: r } = {}) {
  const l = document.createElement(r ? "button" : "span");
  return l.className = `o-thumb o-thumb--${e} o-thumb--${s}${a ? " is-selected" : ""}`, r && (l.type = "button", l.addEventListener("click", r), l.setAttribute("aria-pressed", String(a))), s === "image" ? l.innerHTML = `<img src="${t}" alt="${n}" loading="lazy">` : s === "count" ? (l.innerHTML = `<span>+${o}</span>`, l.setAttribute("aria-label", `${o} more images`)) : (l.innerHTML = k("image"), l.setAttribute("aria-label", "No image"), r || l.setAttribute("role", "img")), l;
}
function Yt({ images: e = [], max: s = 4, size: t = "md", onOpen: n } = {}) {
  const o = document.createElement("div");
  return o.className = "o-thumb-group", e.slice(0, s).forEach((a, r) => o.append(le({ size: t, src: a.src, alt: a.alt, onClick: n ? () => n(r) : void 0 }))), e.length > s && o.append(le({ size: t, type: "count", count: e.length - s, onClick: n ? () => n(s) : void 0 })), o;
}
const Ke = "http://www.w3.org/2000/svg", j = (e) => `var(--chart-${e % 5 + 1})`, z = (e) => `৳ ${Math.round(e).toLocaleString("en-IN")}`, K = (e) => Math.abs(e) >= 1e7 ? `৳ ${+(e / 1e7).toFixed(1)}Cr` : Math.abs(e) >= 1e5 ? `৳ ${+(e / 1e5).toFixed(0)}L` : Math.abs(e) >= 1e3 ? `৳ ${+(e / 1e3).toFixed(0)}K` : `৳ ${e}`, Ze = (e) => {
  if (e <= 0) return 1;
  const s = 10 ** Math.floor(Math.log10(e)), t = e / s;
  return (t <= 1 ? 1 : t <= 2 ? 2 : t <= 2.5 ? 2.5 : t <= 5 ? 5 : 10) * s;
};
function pe({ label: e = "Income", color: s = 0, shape: t = "square" } = {}) {
  const n = document.createElement("li");
  return n.className = "o-legend__item", n.innerHTML = `<span class="o-legend__mark o-legend__mark--${t}" style="background:${j(s)}" aria-hidden="true"></span>${e}`, n;
}
function Xe({ items: e = [], shape: s = "square" } = {}) {
  const t = document.createElement("ul");
  return t.className = "o-legend", e.forEach((n, o) => t.append(pe({ label: n, color: o, shape: s }))), t;
}
function Ge({ title: e = "Nov 2026", rows: s = [{ name: "Income", value: 88e5 }, { name: "Expense", value: 64e5 }], format: t = z } = {}) {
  const n = document.createElement("div");
  return n.className = "o-chart-tooltip", n.innerHTML = `<span class="o-chart-tooltip__title">${e}</span>${s.map((o, a) => `<span class="o-chart-tooltip__row"><span class="o-chart-tooltip__dot" style="background:${j(o.color ?? a)}"></span><span class="o-chart-tooltip__name">${o.name}</span><span class="o-chart-tooltip__value">${t(o.value)}</span></span>`).join("")}`, n;
}
const T = (e, s = {}) => {
  const t = document.createElementNS(Ke, e);
  return Object.entries(s).forEach(([n, o]) => t.setAttribute(n, o)), t;
};
function ee({ kind: e, labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: l, legend: i }) {
  const d = o, u = { t: 12, r: 12, b: 28, l: 56 }, p = 600 - u.l - u.r, f = d - u.t - u.b, v = s.map((L, q) => t.reduce((A, w) => A + w.values[q], 0)), $ = Ze(Math.max(...l ? v : t.flatMap((L) => L.values))), b = (L) => u.t + f - L / $ * f, m = p / s.length, h = document.createElement("figure");
  h.className = "o-chart", n && (h.innerHTML = `<figcaption class="o-chart__title">${n}</figcaption>`);
  const _ = document.createElement("div");
  _.className = "o-chart__plot";
  const M = T("svg", { viewBox: `0 0 600 ${d}`, role: "img", "aria-label": `${n || "Chart"}: ${t.map((L) => L.name).join(", ")} by ${s[0]} to ${s[s.length - 1]}` });
  for (let L = 0; L <= 4; L++) {
    const q = $ / 4 * L, A = b(q);
    M.append(T("line", { x1: u.l, x2: 600 - u.r, y1: A, y2: A, class: L ? "o-chart__grid" : "o-chart__axis" }));
    const w = T("text", { x: u.l - 8, y: A + 4, "text-anchor": "end", class: "o-chart__label" });
    w.textContent = r(q), M.append(w);
  }
  s.forEach((L, q) => {
    const A = T("text", { x: u.l + m * q + m / 2, y: d - 8, "text-anchor": "middle", class: "o-chart__label" });
    A.textContent = L, M.append(A);
  });
  const E = (L) => u.l + m * L + m / 2;
  if (e === "bar") {
    const L = Math.min(m * 0.6, l || t.length === 1 ? 32 : 18 * t.length);
    s.forEach((q, A) => {
      let w = 0;
      t.forEach((H, F) => {
        const I = H.values[A], U = l ? L : L / t.length, me = l ? E(A) - L / 2 : E(A) - L / 2 + F * U, ne = b(l ? w + I : I), Z = b(l ? w : 0), be = !l || F === t.length - 1, he = Math.max(0, Z - ne), P = be ? Math.min(3, he) : 0, fe = l ? U : U - 2;
        M.append(T("path", { d: `M${me},${Z}V${ne + P}q0,-${P} ${P},-${P}h${fe - 2 * P}q${P},0 ${P},${P}V${Z}Z`, style: `fill:${j(F)}`, class: "o-chart__bar" })), w += I;
      });
    });
  } else {
    const L = s.map(() => 0), q = t.map((A) => A.values.map((w, H) => l ? L[H] += w : w));
    q.forEach((A, w) => {
      const H = A.map((F, I) => `${E(I)},${b(F)}`);
      if (e === "area") {
        const F = l && w ? q[w - 1].map((I, U) => `${E(U)},${b(I)}`).reverse() : [`${E(A.length - 1)},${b(0)}`, `${E(0)},${b(0)}`];
        M.append(T("polygon", { points: [...H, ...F].join(" "), style: `fill:${j(w)}`, class: "o-chart__area" }));
      }
      M.append(T("polyline", { points: H.join(" "), style: `stroke:${j(w)}`, class: "o-chart__line" }));
    });
  }
  const y = T("line", { y1: u.t, y2: u.t + f, class: "o-chart__hover", visibility: "hidden" });
  M.append(y);
  const x = t.map((L, q) => {
    const A = T("circle", { r: 4, style: `fill:${j(q)}`, class: "o-chart__dot", visibility: "hidden" });
    return M.append(A), A;
  });
  _.append(M);
  const g = document.createElement("div");
  g.className = "o-chart__tip", g.hidden = !0, _.append(g);
  const N = (L) => {
    g.replaceChildren(Ge({ title: s[L], rows: t.map((A, w) => ({ name: A.name, value: A.values[L], color: w })), format: a })), g.hidden = !1;
    const q = E(L) / 600 * _.clientWidth;
    if (g.style.left = `${Math.min(q + 12, _.clientWidth - 210)}px`, e !== "bar") {
      y.setAttribute("x1", E(L)), y.setAttribute("x2", E(L)), y.setAttribute("visibility", "visible");
      let A = 0;
      x.forEach((w, H) => {
        A += t[H].values[L], w.setAttribute("cx", E(L)), w.setAttribute("cy", b(l ? A : t[H].values[L])), w.setAttribute("visibility", "visible");
      });
    }
  }, S = () => {
    g.hidden = !0, y.setAttribute("visibility", "hidden"), x.forEach((L) => L.setAttribute("visibility", "hidden"));
  };
  return _.addEventListener("mousemove", (L) => {
    const q = M.getBoundingClientRect(), A = (L.clientX - q.left) / q.width * 600, w = Math.floor((A - u.l) / m);
    w >= 0 && w < s.length ? N(w) : S();
  }), _.addEventListener("mouseleave", S), h.append(_), t.length > 1 && h.append(Xe({ items: t.map((L) => L.name), shape: e === "line" ? "line" : "square" })), h.append(Qe(s, t, a)), h;
}
function Qe(e, s, t) {
  const n = document.createElement("table");
  return n.className = "o-chart__data", n.innerHTML = `<thead><tr><th scope="col">Period</th>${s.map((o) => `<th scope="col">${o.name}</th>`).join("")}</tr></thead><tbody>${e.map((o, a) => `<tr><th scope="row">${o}</th>${s.map((r) => `<td>${t(r.values[a])}</td>`).join("")}</tr>`).join("")}</tbody>`, n;
}
const te = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], O = { name: "Income", values: [62e5, 71e5, 66e5, 79e5, 88e5, 83e5] }, ae = { name: "Expense", values: [51e5, 54e5, 59e5, 61e5, 64e5, 6e6] };
function Ot({ type: e = "simple", labels: s = te, series: t = e === "simple" ? [O] : [O, ae], title: n = "", height: o = 240, format: a = z, axisFormat: r = K } = {}) {
  return ee({ kind: "bar", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function zt({ labels: e = te, series: s = [O, ae], title: t = "", height: n = 240, format: o = z, axisFormat: a = K } = {}) {
  return ee({ kind: "line", labels: e, series: s, title: t, height: n, format: o, axisFormat: a, stacked: !1, legend: !0 });
}
function Wt({ type: e = "simple", labels: s = te, series: t = e === "simple" ? [O] : [O, ae], title: n = "", height: o = 240, format: a = z, axisFormat: r = K } = {}) {
  return ee({ kind: "area", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Jt({
  data: e = [{ name: "Fabric", value: 42e5 }, { name: "Trims", value: 16e5 }, { name: "Wash", value: 11e5 }, { name: "Print", value: 8e5 }, { name: "Other", value: 5e5 }],
  centerLabel: s = "Total cost",
  title: t = "",
  legend: n = "right",
  format: o = z,
  centerFormat: a = K
} = {}) {
  const r = e.reduce((m, h) => m + h.value, 0), l = document.createElement("figure");
  l.className = `o-chart o-donut o-donut--${n}`, t && (l.innerHTML = `<figcaption class="o-chart__title">${t}</figcaption>`);
  const i = 70, c = 48, d = 80, u = T("svg", { viewBox: "0 0 160 160", role: "img", "aria-label": `${t || s}: ${e.map((m) => `${m.name} ${Math.round(m.value / r * 100)}%`).join(", ")}` });
  let p = -Math.PI / 2;
  e.forEach((m, h) => {
    const _ = m.value / r * Math.PI * 2, M = p + _, E = _ > Math.PI ? 1 : 0, y = (N, S) => `${d + N * Math.cos(S)},${d + N * Math.sin(S)}`, x = T("path", { d: `M${y(i, p)}A${i},${i} 0 ${E} 1 ${y(i, M)}L${y(c, M)}A${c},${c} 0 ${E} 0 ${y(c, p)}Z`, style: `fill:${j(h)}`, class: "o-donut__seg" }), g = T("title");
    g.textContent = `${m.name}: ${o(m.value)} (${Math.round(m.value / r * 100)}%)`, x.append(g), u.append(x), p = M;
  });
  const f = T("text", { x: d, y: d - 4, "text-anchor": "middle", class: "o-donut__label" });
  f.textContent = s;
  const v = T("text", { x: d, y: d + 16, "text-anchor": "middle", class: "o-donut__value" });
  v.textContent = a(r), u.append(f, v);
  const $ = document.createElement("div");
  $.className = "o-donut__body", $.append(u);
  const b = document.createElement("ul");
  return b.className = "o-legend o-legend--list", e.forEach((m, h) => {
    const _ = pe({ label: m.name, color: h });
    _.insertAdjacentHTML("beforeend", `<span class="o-legend__value">${Math.round(m.value / r * 100)}%</span>`), b.append(_);
  }), $.append(b), l.append($), l;
}
function Kt({ content: e = "", height: s = 200, width: t = "", orientation: n = "vertical", label: o = "Scrollable content" } = {}) {
  const a = document.createElement("div");
  return a.className = `o-scroll-area o-scroll-area--${n}`, a.tabIndex = 0, a.setAttribute("role", "region"), a.setAttribute("aria-label", o), s && (a.style.maxHeight = typeof s == "number" ? `${s}px` : s), t && (a.style.maxWidth = typeof t == "number" ? `${t}px` : t), typeof e == "string" ? a.innerHTML = e : a.append(e), a;
}
let et = 0;
const tt = [
  { group: "Go to", items: [{ label: "Journal vouchers", icon: "inbox", description: "Accounts › Vouchers" }, { label: "Fabric booking", icon: "box", description: "Sample booking" }, { label: "Parties", icon: "users", description: "Masters" }] },
  { group: "Actions", items: [{ label: "New journal voucher", icon: "plus", shortcut: "N" }, { label: "Export trial balance", icon: "download" }] }
];
function at({ groups: e = tt, placeholder: s = "Search pages and actions…", onSelect: t, onClose: n } = {}) {
  const o = `o-cmd-${++et}`, a = document.createElement("div");
  a.className = "o-command", a.innerHTML = `<div class="o-command__search">${k("search")}<input id="${o}" role="combobox" aria-expanded="true" aria-controls="${o}-list" aria-autocomplete="list" autocomplete="off" placeholder="${s}" aria-label="Search"><kbd class="o-kbd">Esc</kbd></div>
    <div class="o-menu__divider"></div><div class="o-command__list" id="${o}-list" role="listbox" aria-label="Results"></div>`;
  const r = a.querySelector("input"), l = a.querySelector(".o-command__list");
  let i = [], c = 0;
  const d = (p) => {
    if (i.forEach((f) => f.classList.remove("is-active")), !i.length) {
      r.removeAttribute("aria-activedescendant");
      return;
    }
    c = (p + i.length) % i.length, i[c].classList.add("is-active"), r.setAttribute("aria-activedescendant", i[c].id), i[c].scrollIntoView({ block: "nearest" });
  }, u = () => {
    const p = r.value.trim().toLowerCase();
    l.innerHTML = "", i = [];
    let f = 0;
    e.forEach((v, $) => {
      const b = v.items.filter((h) => !p || `${h.label} ${h.description || ""}`.toLowerCase().includes(p));
      if (!b.length) return;
      l.children.length && l.insertAdjacentHTML("beforeend", '<div class="o-menu__divider" role="presentation"></div>');
      const m = document.createElement("div");
      m.setAttribute("role", "group"), m.setAttribute("aria-labelledby", `${o}-g${$}`), m.innerHTML = `<div class="o-menu__group" id="${o}-g${$}">${v.group}</div>`, b.forEach((h) => {
        const _ = document.createElement("div");
        _.className = "o-option o-command__item", _.id = `${o}-${f++}`, _.setAttribute("role", "option"), _.setAttribute("aria-selected", "false"), _.innerHTML = `${h.icon ? k(h.icon) : ""}<span class="o-menu__label"><span>${h.label}</span>${h.description ? `<span class="o-menu__desc">${h.description}</span>` : ""}</span>${h.shortcut ? `<kbd class="o-kbd">${h.shortcut}</kbd>` : ""}`, _.addEventListener("mousedown", (M) => M.preventDefault()), _.addEventListener("mousemove", () => d(i.indexOf(_))), _.addEventListener("click", () => {
          h.onSelect?.(), t?.(h);
        }), m.append(_), i.push(_);
      }), l.append(m);
    }), i.length || (l.innerHTML = `<div class="o-command__empty">${k("search")}<span>No results for “${r.value.trim()}”</span><span class="o-menu__desc">Try a page name, like “vouchers”</span></div>`), d(0);
  };
  return r.addEventListener("input", u), r.addEventListener("keydown", (p) => {
    p.key === "ArrowDown" ? (p.preventDefault(), d(c + 1)) : p.key === "ArrowUp" ? (p.preventDefault(), d(c - 1)) : p.key === "Enter" && i[c] ? (p.preventDefault(), i[c].click()) : p.key === "Escape" && n?.();
  }), a.search = (p) => {
    r.value = p, u();
  }, u(), a;
}
function nt({ onSelect: e, ...s } = {}) {
  const t = document.activeElement, n = document.createElement("dialog");
  n.className = "o-command-dialog", n.setAttribute("aria-label", "Command menu");
  const o = () => n.close();
  return n.append(at({ ...s, onClose: o, onSelect: (a) => {
    o(), e?.(a);
  } })), n.addEventListener("close", () => {
    n.remove(), t?.focus?.();
  }), n.addEventListener("click", (a) => {
    a.target === n && o();
  }), document.body.append(n), n.showModal(), n.querySelector("input").focus(), o;
}
function Zt(e = {}) {
  const s = (t) => {
    (t.ctrlKey || t.metaKey) && t.key.toLowerCase() === "k" && !document.querySelector(".o-command-dialog") && (t.preventDefault(), nt(e));
  };
  return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
}
const ot = [
  { title: "Fabric booking PRMK2FB1 is waiting for your approval", description: "Approval 1 of 3", time: "2 min ago", read: !1 },
  { title: "Karim rejected JV-0142", description: "Reason: quantity mismatch", time: "1 h ago", read: !1 },
  { title: "October period was closed", description: "By Accounts", time: "Yesterday", read: !0 },
  { title: "Trial balance export is ready", description: "trial-balance-nov.xlsx", time: "2 days ago", read: !0 }
];
function st({ title: e, description: s = "", time: t = "", read: n = !1, onClick: o } = {}) {
  const a = document.createElement("li");
  return a.innerHTML = `<button type="button" class="o-notice${n ? " is-read" : ""}"><span class="o-notice__dot" aria-hidden="true"></span>
    <span class="o-notice__text"><span class="o-notice__title">${n ? "" : '<span class="o-visually-hidden">Unread: </span>'}${e}</span>${s ? `<span class="o-notice__desc">${s}</span>` : ""}</span>
    <span class="o-notice__time">${t}</span></button>`, a.querySelector("button").addEventListener("click", () => {
    a.querySelector("button").classList.add("is-read"), a.querySelector(".o-visually-hidden")?.remove(), o?.();
  }), a;
}
function Xt({ items: e = ot, onChange: s } = {}) {
  const t = document.createElement("section");
  t.className = "o-notifications", t.setAttribute("aria-label", "Notifications");
  const n = () => t.querySelectorAll(".o-notice:not(.is-read)").length;
  t.innerHTML = '<header class="o-notifications__header"><h2 class="o-notifications__title">Notifications</h2><button type="button" class="o-btn o-btn--link">Mark all as read</button></header><div class="o-menu__divider"></div>';
  const o = t.querySelector("header button");
  if (e.length) {
    const r = document.createElement("ul");
    r.className = "o-notifications__list", e.forEach((l) => r.append(st({ ...l, onClick: () => {
      l.onClick?.(), a();
    } }))), t.append(r);
  } else
    t.insertAdjacentHTML("beforeend", `<div class="o-notifications__empty">${k("bell")}<span class="o-notifications__empty-title">You're all caught up</span><span class="o-notice__desc">Approvals and updates will show here.</span></div>`);
  const a = () => {
    o.disabled = !n(), s?.(n());
  };
  return o.addEventListener("click", () => {
    t.querySelectorAll(".o-notice").forEach((r) => r.classList.add("is-read")), t.querySelectorAll(".o-notice .o-visually-hidden").forEach((r) => r.remove()), a();
  }), a(), t;
}
const G = (e, s, t) => `<button type="button" class="o-btn o-btn--outline o-btn--icon ${e}" aria-label="${t}">${k(s)}</button>`;
function rt({ images: e = [], index: s = 0, title: t = "Images", onClose: n } = {}) {
  const o = document.createElement("div");
  o.className = "o-dialog o-lightbox", o.setAttribute("role", "dialog"), o.setAttribute("aria-label", t);
  let a = s;
  const r = e.length > 1;
  o.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text"><h2 class="o-dialog__title">${t}</h2></div>${G("o-btn--ghost o-lightbox__close", "x", "Close")}</header>
    <div class="o-lightbox__content"><div class="o-lightbox__stage"><img alt="">${r ? G("o-lightbox__prev", "chevronLeft", "Previous image") + G("o-lightbox__next", "chevronRight", "Next image") : ""}</div>
    <div class="o-lightbox__info"><span class="o-lightbox__details"></span>${r ? '<span class="o-lightbox__counter" aria-live="polite"></span>' : ""}</div></div>`, o.querySelector(".o-lightbox__close").classList.remove("o-btn--outline");
  const l = o.querySelector("img"), i = (c) => {
    a = (c + e.length) % e.length;
    const d = e[a];
    l.src = d.src, l.alt = d.alt || d.name || "", o.querySelector(".o-lightbox__details").textContent = [d.name, d.details].filter(Boolean).join(" · "), r && (o.querySelector(".o-lightbox__counter").textContent = `${a + 1} of ${e.length}`);
  };
  return o.querySelector(".o-lightbox__prev")?.addEventListener("click", () => i(a - 1)), o.querySelector(".o-lightbox__next")?.addEventListener("click", () => i(a + 1)), o.querySelector(".o-lightbox__close").addEventListener("click", () => n?.()), o.addEventListener("keydown", (c) => {
    r && (c.key === "ArrowLeft" && i(a - 1), c.key === "ArrowRight" && i(a + 1));
  }), e.length && i(a), o;
}
function Gt(e = {}) {
  const s = document.activeElement, t = document.createElement("dialog");
  t.className = "o-lightbox-dialog", t.setAttribute("aria-label", e.title || "Images");
  const n = () => t.close(), o = rt({ ...e, onClose: n });
  return o.removeAttribute("role"), t.append(o), t.addEventListener("close", () => {
    t.remove(), s?.focus?.();
  }), t.addEventListener("click", (a) => {
    a.target === t && n();
  }), document.body.append(t), t.showModal(), (t.querySelector(".o-lightbox__next") || t.querySelector(".o-lightbox__close")).focus(), n;
}
export {
  Mt as Alert,
  Nt as AlertDialog,
  Wt as AreaChart,
  vt as Avatar,
  B as Badge,
  Ot as BarChart,
  je as Breadcrumb,
  D as Button,
  We as Calendar,
  ht as Card,
  Ge as ChartTooltip,
  Q as Checkbox,
  dt as CheckboxGroup,
  Bt as Combobox,
  at as Command,
  Vt as DatePicker,
  yt as DescriptionList,
  wt as Dialog,
  Jt as DonutChart,
  gt as EmptyState,
  Ht as Fieldset,
  W as FileItem,
  Ut as FileUpload,
  Rt as Header,
  le as ImageThumbnail,
  it as Input,
  ke as Kbd,
  Xe as Legend,
  pe as LegendItem,
  rt as Lightbox,
  zt as LineChart,
  He as Menu,
  st as NotificationItem,
  Xt as NotificationPanel,
  bt as NumberInput,
  Fe as OptionList,
  It as PageHeader,
  xt as Pagination,
  kt as ProgressBar,
  pt as RadioGroup,
  Kt as ScrollArea,
  ct as Select,
  Pt as Sheet,
  jt as Sidebar,
  $t as Skeleton,
  _t as Spinner,
  ft as Stat,
  Tt as Stepper,
  mt as Switch,
  Lt as Table,
  Re as Tabs,
  ut as Textarea,
  Yt as ThumbnailGroup,
  Ct as Timeline,
  De as Toast,
  Ae as Tooltip,
  Et as addTooltip,
  qt as attachMenu,
  Zt as bindCommandShortcut,
  z as formatBDT,
  R as formatDate,
  k as icon,
  lt as iconNames,
  Dt as openAlertDialog,
  nt as openCommand,
  St as openDialog,
  Gt as openLightbox,
  Ft as openSheet,
  ze as parseDate,
  K as shortBDT,
  At as showToast
};
