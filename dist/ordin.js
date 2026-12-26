const de = {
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
}, ut = Object.keys(de), A = (e, o = "o-icon") => `<svg class="${o}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${de[e] || ""}</svg>`;
function D({ label: e = "Button", variant: o = "primary", startIcon: t = "", endIcon: n = "", disabled: s = !1, loading: a = !1 } = {}) {
  const r = document.createElement("button");
  r.type = "button", r.className = `o-btn o-btn--${o}${a ? " o-btn--loading" : ""}`, r.disabled = s, a && r.setAttribute("aria-busy", "true");
  const l = a ? '<span class="o-spinner" aria-hidden="true"></span>' : t ? A(t) : "";
  return r.innerHTML = `${l}<span>${e}</span>${n && !a ? A(n) : ""}`, r;
}
let ge = 0;
function ye({
  label: e = "Label",
  value: o = "",
  placeholder: t = "Placeholder",
  helper: n = "",
  state: s = "default",
  required: a = !1,
  optional: r = !1,
  leadingIcon: l = "",
  prefix: c = "",
  suffix: i = "",
  type: p = "text"
} = {}) {
  const d = `o-input-${++ge}`, u = document.createElement("div");
  u.className = `o-field${s !== "default" ? ` o-field--${s}` : ""}`;
  const b = s === "error" || s === "warning" ? A("alert", "o-icon o-input__status") : "", g = n ? `${d}-help` : "";
  return u.innerHTML = `
    <label class="o-field__label" for="${d}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? A(l) : ""}${c ? `<span class="o-input__affix">${c}</span>` : ""}
      <input id="${d}" type="${p}" placeholder="${t}"${g ? ` aria-describedby="${g}"` : ""}${s === "error" ? ' aria-invalid="true"' : ""}${s === "readonly" ? " readonly" : ""}${s === "disabled" ? " disabled" : ""}${a ? " required" : ""}>
      ${i ? `<span class="o-input__affix">${i}</span>` : ""}${b}
    </div>
    ${n ? `<span class="o-field__helper" id="${g}">${n}</span>` : ""}`, u.querySelector("input").value = o, u;
}
let Ee = 0;
function pt({
  label: e = "Bank account",
  options: o = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: t = "",
  placeholder: n = "Select an option",
  helper: s = "",
  state: a = "default",
  required: r = !1
} = {}) {
  const l = `o-select-${++Ee}`, c = s ? `${l}-help` : "", i = document.createElement("div");
  if (i.className = `o-field${a !== "default" ? ` o-field--${a}` : ""}`, i.innerHTML = `<label class="o-field__label" for="${l}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${r ? " required" : ""}${a === "disabled" ? " disabled" : ""}${a === "error" ? ' aria-invalid="true"' : ""}${c ? ` aria-describedby="${c}"` : ""}>
      <option value="" disabled>${n}</option>${o.map((u) => `<option>${u}</option>`).join("")}</select>${A("chevronDown")}</div>
    ${s ? `<span class="o-field__helper" id="${c}">${s}</span>` : ""}`, a === "readonly") {
    const u = i.querySelector(".o-select");
    u.querySelector("select").replaceWith(Object.assign(document.createElement("input"), {
      id: l,
      type: "text",
      readOnly: !0,
      value: t || "",
      placeholder: n
    }));
    const b = u.querySelector("input");
    return c && b.setAttribute("aria-describedby", c), u.classList.toggle("o-select--empty", !t), i;
  }
  const p = i.querySelector("select");
  p.value = t;
  const d = () => i.querySelector(".o-select").classList.toggle("o-select--empty", !p.value);
  return p.addEventListener("change", d), d(), i;
}
function te({ label: e = "Include VAT", description: o = "", checked: t = !1, state: n = "default" } = {}) {
  const s = document.createElement("label");
  s.className = `o-check${n !== "default" ? ` o-check--${n}` : ""}`, s.innerHTML = `<span class="o-check__control"><input type="checkbox"${n === "disabled" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${A("check", "o-icon o-icon--check")}${A("minus", "o-icon o-icon--minus")}</span></span>${e || o ? `<span class="o-check__content">${e ? `<span class="o-check__label">${e}</span>` : ""}${o ? `<span class="o-check__desc">${o}</span>` : ""}</span>` : ""}`;
  const a = s.querySelector("input");
  return a.checked = t === !0, a.indeterminate = t === "indeterminate", n === "readonly" && a.addEventListener("click", (r) => r.preventDefault()), e || a.setAttribute("aria-label", "Select"), s;
}
let Le = 0;
function mt({
  label: e = "Store category",
  options: o = ["Raw material", "Accessories", "Packaging"],
  value: t = [],
  orientation: n = "vertical",
  state: s = "default",
  helper: a = "",
  required: r = !1,
  optional: l = !1,
  onChange: c
} = {}) {
  const i = `o-checkgroup-${++Le}`, p = document.createElement("fieldset");
  p.className = `o-check-group o-check-group--${n}${s !== "default" ? ` o-check-group--${s}` : ""}`, a && p.setAttribute("aria-describedby", `${i}-help`), p.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-check-group__options"></div>${a ? `<span class="o-field__helper" id="${i}-help">${a}</span>` : ""}`;
  const d = p.querySelector(".o-check-group__options"), u = o.map((g) => typeof g == "string" ? { label: g } : g), b = new Set(t);
  return u.forEach((g) => {
    const _ = te({ label: g.label, description: g.description || "", checked: b.has(g.label), state: s }), $ = _.querySelector("input");
    $.value = g.label, $.addEventListener("change", () => {
      $.checked ? b.add(g.label) : b.delete(g.label), c?.([...b]);
    }), d.append(_);
  }), r && p.setAttribute("aria-required", "true"), p;
}
let ke = 0;
function bt({ label: e = "Remarks", value: o = "", placeholder: t = "Write remarks", helper: n = "", state: s = "default", required: a = !1, optional: r = !1, maxLength: l = 0, rows: c = 3 } = {}) {
  const i = `o-textarea-${++ke}`, p = n ? `${i}-help` : "", d = document.createElement("div");
  d.className = `o-field${s !== "default" ? ` o-field--${s}` : ""}`, d.innerHTML = `<label class="o-field__label" for="${i}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${i}" rows="${c}" placeholder="${t}"${p ? ` aria-describedby="${p}"` : ""}${s === "error" ? ' aria-invalid="true"' : ""}${s === "readonly" ? " readonly" : ""}${s === "disabled" ? " disabled" : ""}${a ? " required" : ""}></textarea></div>
    ${n || l ? `<div class="o-field__foot">${n ? `<span class="o-field__helper" id="${p}">${n}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const u = d.querySelector("textarea");
  u.value = o;
  const b = d.querySelector(".o-field__counter"), g = () => {
    if (!b) return;
    const _ = u.value.length;
    b.textContent = `${_}/${l}`, b.classList.toggle("is-over", _ > l);
  };
  return u.addEventListener("input", g), g(), d;
}
let xe = 0;
function ht({
  label: e = "Payment method",
  options: o = ["Cash", "Bank transfer", "Cheque"],
  value: t = "Bank transfer",
  orientation: n = "vertical",
  state: s = "default",
  helper: a = "",
  required: r = !1,
  optional: l = !1,
  onChange: c
} = {}) {
  const i = `o-radio-${++xe}`, p = document.createElement("fieldset");
  p.className = `o-radio-group o-radio-group--${n}${s !== "default" ? ` o-radio-group--${s}` : ""}`, a && p.setAttribute("aria-describedby", `${i}-help`);
  const d = o.map((u) => typeof u == "string" ? { label: u } : u);
  return p.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-radio-group__options">${d.map((u) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${i}" value="${u.label}"${u.label === t ? " checked" : ""}${s === "disabled" ? " disabled" : ""}${r ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${u.label}</span>${u.description ? `<span class="o-radio__desc">${u.description}</span>` : ""}</span></label>`).join("")}</div>
    ${a ? `<span class="o-field__helper" id="${i}-help">${a}</span>` : ""}`, p.querySelectorAll("input").forEach((u) => {
    s === "readonly" && (u.setAttribute("aria-readonly", "true"), u.addEventListener("click", (b) => b.preventDefault())), s === "error" && u.setAttribute("aria-invalid", "true"), u.addEventListener("change", () => c?.(u.value));
  }), r && p.setAttribute("aria-required", "true"), p;
}
function ft({ label: e = "Email on approval", description: o = "", checked: t = !1, state: n = "default", labelPosition: s = "right", onChange: a } = {}) {
  const r = document.createElement("label");
  r.className = `o-switch${s === "left" ? " o-switch--left" : ""}${n !== "default" ? ` o-switch--${n}` : ""}`, r.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${t ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${e}</span>${o ? `<span class="o-switch__desc">${o}</span>` : ""}</span>`;
  const l = r.querySelector("input");
  return n === "readonly" && l.addEventListener("click", (c) => c.preventDefault()), l.addEventListener("change", () => a?.(l.checked)), r;
}
let Ae = 0;
const re = (e, o) => Number.isFinite(e) ? e.toLocaleString("en-IN", { minimumFractionDigits: o, maximumFractionDigits: o }) : "", Y = (e) => {
  const o = parseFloat(String(e).replace(/,/g, ""));
  return Number.isFinite(o) ? o : NaN;
};
function vt({
  label: e = "Amount",
  value: o = "",
  placeholder: t = "0.00",
  decimals: n = 2,
  currencies: s = [],
  currency: a = "BDT",
  prefix: r = "",
  suffix: l = "",
  helper: c = "",
  state: i = "default",
  required: p = !1,
  min: d,
  max: u
} = {}) {
  const b = `o-number-${++Ae}`, g = c ? `${b}-help` : "", _ = document.createElement("div");
  _.className = `o-field o-number${i !== "default" ? ` o-field--${i}` : ""}`;
  const $ = s.length ? `<span class="o-number__prefix"><select aria-label="Currency"${i === "readonly" || i === "disabled" ? " disabled" : ""}>${s.map((f) => `<option${f === a ? " selected" : ""}>${f}</option>`).join("")}</select>${A("chevronDown")}</span>` : "";
  _.innerHTML = `<label class="o-field__label" for="${b}">${e}${p ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${$}${!$ && r ? `<span class="o-input__affix">${r}</span>` : ""}<input id="${b}" type="text" inputmode="decimal" autocomplete="off" placeholder="${t}"${g ? ` aria-describedby="${g}"` : ""}${i === "error" ? ' aria-invalid="true"' : ""}${i === "readonly" ? " readonly" : ""}${i === "disabled" ? " disabled" : ""}${p ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${c ? `<span class="o-field__helper" id="${g}">${c}</span>` : ""}`;
  const m = _.querySelector("input");
  m.value = o === "" ? "" : re(Y(o), n), m.addEventListener("focus", () => {
    const f = m.value;
    if (/^-?[\d,]*\.?\d*$/.test(f.trim())) {
      const v = Y(f);
      Number.isFinite(v) && (m.value = String(v));
    }
  });
  const y = _.className, h = c, k = (f) => {
    _.className = f ? `${y.replace(/ o-field--\w+/, "")} o-field--error` : y, f || i === "error" ? m.setAttribute("aria-invalid", "true") : m.removeAttribute("aria-invalid");
    let v = _.querySelector(".o-field__helper");
    const x = f ? "Enter a number, like 450000" : h;
    !v && x && (v = document.createElement("span"), v.className = "o-field__helper", v.id = `${b}-help`, _.append(v), m.setAttribute("aria-describedby", v.id)), v && (v.textContent = x, v.hidden = !x);
  };
  return m.addEventListener("blur", () => {
    const f = m.value.trim();
    let v = Y(f);
    const x = f !== "" && (!Number.isFinite(v) || !/^-?[\d,]*\.?\d*$/.test(f));
    k(x), !(f === "" || x) && (d !== void 0 && (v = Math.max(d, v)), u !== void 0 && (v = Math.min(u, v)), m.value = re(v, n));
  }), m.addEventListener("keydown", (f) => {
    if (f.key !== "ArrowUp" && f.key !== "ArrowDown") return;
    f.preventDefault();
    const v = (Number.isFinite(Y(m.value)) ? Y(m.value) : 0) + (f.key === "ArrowUp" ? 1 : -1);
    m.value = String(u !== void 0 ? Math.min(u, d !== void 0 ? Math.max(d, v) : v) : d !== void 0 ? Math.max(d, v) : v);
  }), _;
}
function R({ label: e = "Badge", variant: o = "subtle", tone: t = "neutral", size: n = "sm", dot: s = !1, iconName: a = "" } = {}) {
  const r = document.createElement("span");
  return r.className = `o-badge o-badge--${o} o-badge--${t}${n === "md" ? " o-badge--md" : ""}`, r.innerHTML = `${s ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${a ? A(a) : ""}<span>${e}</span>`, r;
}
function $t({
  title: e = "Monthly budget",
  description: o = "Accounts & Finance · Nov 2026",
  body: t = "",
  size: n = "default",
  clickable: s = !1,
  href: a = "#",
  actionIcon: r = "",
  actionLabel: l = "More actions",
  primaryLabel: c = "",
  secondaryLabel: i = ""
} = {}) {
  const p = document.createElement(s ? "a" : "section");
  if (p.className = `o-card${n === "sm" ? " o-card--sm" : ""}${s ? " o-card--clickable" : ""}`, s && (p.href = a), p.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${e}</h3>${o ? `<p class="o-card__desc">${o}</p>` : ""}</div></div>`, r && !s) {
    const d = D({ label: "", variant: "ghost", startIcon: r });
    d.classList.add("o-btn--icon"), d.setAttribute("aria-label", l), d.querySelector("span")?.remove(), p.firstElementChild.append(d);
  }
  if (t) {
    const d = document.createElement("div");
    d.className = "o-card__content", typeof t == "string" ? d.innerHTML = t : d.append(t), p.append(d);
  }
  if ((c || i) && !s) {
    const d = document.createElement("div");
    d.className = "o-card__footer", i && d.append(D({ label: i, variant: "outline" })), c && d.append(D({ label: c })), p.append(d);
  }
  return p;
}
function _t({ value: e = "৳ 12,34,567", delta: o = "12%", trend: t = "up", good: n = !0, compare: s = "vs last month" } = {}) {
  const a = document.createElement("div");
  a.className = "o-stat", a.innerHTML = `<span class="o-stat__value">${e}</span><span class="o-stat__trend"></span>`;
  const r = a.querySelector(".o-stat__trend");
  return r.append(R({ label: `${t === "up" ? "▲" : "▼"} ${o}`, tone: n ? "success" : "error" })), r.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${s}</span>`), a;
}
function gt({ name: e = "Sajal Ahmed", src: o = "", size: t = "md" } = {}) {
  const n = document.createElement("span");
  n.className = `o-avatar o-avatar--${t}${o ? " o-avatar--image" : ""}`;
  const s = e.split(/\s+/).filter(Boolean).map((a) => a[0]).join("").slice(0, 2).toUpperCase();
  if (o) {
    const a = document.createElement("img");
    a.alt = e, a.src = o, a.onerror = () => {
      a.remove(), n.innerHTML = A("user");
    }, n.append(a);
  } else s ? (n.textContent = s, n.setAttribute("role", "img"), n.setAttribute("aria-label", e)) : n.innerHTML = A("user");
  return n;
}
function Me({ keys: e = "Ctrl K", size: o = "md" } = {}) {
  const t = document.createElement("span");
  return t.className = "o-kbd-group", t.innerHTML = e.split(" ").map((n) => `<kbd class="o-kbd${o === "sm" ? " o-kbd--sm" : ""}">${n}</kbd>`).join(""), t;
}
function yt({ shape: e = "line", width: o = "" } = {}) {
  const t = document.createElement("span");
  return t.className = `o-skeleton o-skeleton--${e}`, t.setAttribute("aria-hidden", "true"), o && (t.style.width = typeof o == "number" ? `${o}px` : o), t;
}
function Et({ size: e = "sm", tone: o = "brand", label: t = "Loading" } = {}) {
  const n = document.createElement("span");
  return n.className = `o-spin o-spin--${e} o-spin--${o}`, n.setAttribute("role", "status"), n.setAttribute("aria-label", t), n;
}
const we = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function Lt({ type: e = "no-data", size: o = "sm", title: t = "No vouchers yet", description: n = "Vouchers you create will appear here.", actionLabel: s = "New voucher", actionIcon: a = "plus", linkLabel: r = "" } = {}) {
  const l = document.createElement("div");
  if (l.className = `o-empty o-empty--${o}${e === "error" ? " o-empty--error" : ""}`, l.innerHTML = `<span class="o-empty__media" aria-hidden="true">${A(we[e])}</span><div><p class="o-empty__title">${t}</p>${n ? `<p class="o-empty__desc">${n}</p>` : ""}</div>`, s || r) {
    const c = document.createElement("div");
    c.className = "o-empty__actions", s && c.append(D({ label: s, variant: "outline", startIcon: a })), r && c.append(D({ label: r, variant: "link" })), l.append(c);
  }
  return l;
}
const Se = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function kt({
  items: e = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: o = 1,
  orientation: t = "horizontal",
  size: n = "md"
} = {}) {
  const s = document.createElement("dl");
  return s.className = `o-dl${t === "vertical" ? " o-dl--vertical" : ""}${n === "sm" ? " o-dl--sm" : ""}${o > 1 ? " o-dl--multi" : ""}`, s.style.setProperty("--dl-cols", o), e.forEach((a) => {
    const r = document.createElement("div");
    r.className = "o-dl__item", r.innerHTML = `<dt>${a.label}</dt><dd${a.type === "amount" ? ' class="o-dl__amount"' : ""}>${a.type === "link" ? `<a href="${a.href || "#"}">${a.value}</a>` : a.type === "badge" ? "" : a.value}</dd>`, a.type === "badge" && r.querySelector("dd").append(R({ label: a.value, tone: Se[a.value] || "neutral" })), s.append(r);
  }), s;
}
let Ne = 0;
function qe({ text: e = "Edit voucher", shortcut: o = "", side: t = "top" } = {}) {
  const n = document.createElement("span");
  return n.className = "o-tooltip o-tooltip--static", n.dataset.side = t, n.innerHTML = `${e}${o ? `<span class="o-tooltip__shortcut">${o}</span>` : ""}`, n;
}
function xt(e, { text: o, shortcut: t = "", side: n = "top", delay: s = 300 } = {}) {
  const a = qe({ text: o, shortcut: t, side: n });
  a.classList.remove("o-tooltip--static"), a.id = `o-tip-${++Ne}`, a.setAttribute("role", "tooltip"), (e.getAttribute("aria-label") || "").trim().toLowerCase() !== String(o).trim().toLowerCase() && e.setAttribute("aria-describedby", a.id);
  let r;
  const l = () => {
    const d = e.getBoundingClientRect(), u = a.getBoundingClientRect(), b = window.scrollX, g = window.scrollY, _ = 8, $ = {
      top: [d.top - u.height - _, d.left + d.width / 2 - u.width / 2],
      bottom: [d.bottom + _, d.left + d.width / 2 - u.width / 2],
      left: [d.top + d.height / 2 - u.height / 2, d.left - u.width - _],
      right: [d.top + d.height / 2 - u.height / 2, d.right + _]
    }[n];
    a.style.top = `${$[0] + g}px`, a.style.left = `${Math.max(4, $[1] + b)}px`;
  }, c = () => {
    clearTimeout(r), r = setTimeout(() => {
      document.body.append(a), l();
    }, s);
  }, i = () => {
    clearTimeout(r), a.remove();
  }, p = () => {
    clearTimeout(r), r = setTimeout(() => {
      document.activeElement !== e && a.remove();
    }, 120);
  };
  return a.addEventListener("mouseenter", () => clearTimeout(r)), a.addEventListener("mouseleave", p), e.addEventListener("mouseenter", c), e.addEventListener("mouseleave", p), e.addEventListener("focus", c), e.addEventListener("blur", i), e.addEventListener("keydown", (d) => {
    d.key === "Escape" && i();
  }), i;
}
function At({ label: e = "Uploading voucher file", value: o = 50, state: t = "active", helper: n = "84 / 168 rows", size: s = "md" } = {}) {
  const a = document.createElement("div");
  a.className = `o-progress o-progress--${t}${s === "sm" ? " o-progress--sm" : ""}`;
  const r = Math.round(Math.min(100, Math.max(0, t === "success" ? 100 : o))), l = t === "success" ? A("checkCircle") : t === "error" ? A("alert") : t === "indeterminate" ? "" : `<span class="o-progress__value">${r}%</span>`;
  return a.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${e}</span>${l}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${e}"${t === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r}"`}><div class="o-progress__fill" style="width:${r}%"></div></div>
    ${n ? `<span class="o-progress__helper">${n}</span>` : ""}`, a;
}
const le = (e) => Number(e).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), De = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" }, W = (e) => {
  const o = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(e).trim());
  return o ? new Date(+o[3], +o[2] - 1, +o[1]).getTime() : null;
};
function Mt({ columns: e, rows: o, selectable: t = !1, compact: n = !1, actions: s = !1, footer: a = !1, caption: r = "Journal vouchers", onSelectionChange: l, onAction: c }) {
  let i = [...o], p = { key: null, dir: "asc" };
  const d = () => l?.([...u].sort((_, $) => _ - $).map((_) => i[_])), u = /* @__PURE__ */ new Set(), b = document.createElement("div");
  b.className = "o-table-wrap";
  const g = () => {
    const _ = document.createElement("table");
    _.className = `o-table${n ? " o-table--compact" : ""}`;
    const $ = p.key ? [...i].sort((h, k) => {
      const f = h[p.key], v = k[p.key], x = typeof f == "number" ? f - v : W(f) !== null && W(v) !== null ? W(f) - W(v) : String(f).localeCompare(String(v), void 0, { numeric: !0 });
      return p.dir === "asc" ? x : -x;
    }) : i, m = e.map((h) => {
      const k = h.type === "number" ? ' class="o-num"' : "";
      if (!h.sortable) return `<th scope="col"${k}>${h.label}</th>`;
      const f = p.key === h.key, v = f ? p.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${k} aria-sort="${v}"><button type="button" class="o-sort" data-key="${h.key}" data-active="${f}">${h.label}${A(f ? p.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), y = (h, k) => {
      const f = k[h.key];
      return h.type === "number" ? `<td class="o-num">${le(f)}</td>` : h.type === "link" ? `<td><a href="#">${f}</a></td>` : h.type === "muted" ? `<td class="o-muted">${f}</td>` : h.type === "status" ? `<td data-badge="${f}"></td>` : `<td>${f}</td>`;
    };
    if (_.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${r}</caption>
      <thead><tr>${t ? '<th class="o-cell-check" data-all></th>' : ""}${m}${s ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${$.map((h, k) => `<tr data-i="${i.indexOf(h)}" aria-selected="${u.has(i.indexOf(h))}">${t ? '<td class="o-cell-check" data-check></td>' : ""}${e.map((f) => y(f, h)).join("")}${s ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" data-act="edit" aria-label="Edit ${h[e[0].key]}">${A("pencil")}</button><button type="button" class="o-icon-btn" data-act="copy" aria-label="Copy ${h[e[0].key]}">${A("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" data-act="delete" aria-label="Delete ${h[e[0].key]}">${A("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${a ? `<tfoot><tr>${t ? "<td></td>" : ""}${e.map((h, k) => h.type === "number" ? `<td class="o-num">${le(i.reduce((f, v) => f + v[h.key], 0))}</td>` : `<td>${k === 0 ? "Total" : ""}</td>`).join("")}${s ? "<td></td>" : ""}</tr></tfoot>` : ""}`, _.querySelectorAll("[data-badge]").forEach((h) => h.append(R({ label: h.dataset.badge, tone: De[h.dataset.badge] || "neutral" }))), t) {
      const h = te({ label: "", checked: u.size === 0 ? !1 : u.size === i.length ? !0 : "indeterminate" });
      h.querySelector("input").setAttribute("aria-label", "Select all rows"), h.querySelector("input").addEventListener("change", (k) => {
        i.forEach((f, v) => k.target.checked ? u.add(v) : u.delete(v)), g(), d();
      }), _.querySelector("[data-all]").append(h), _.querySelectorAll("[data-check]").forEach((k) => {
        const f = Number(k.parentElement.dataset.i), v = te({ label: "", checked: u.has(f) });
        v.querySelector("input").setAttribute("aria-label", `Select ${i[f][e[0].key]}`), v.querySelector("input").addEventListener("change", (x) => {
          x.target.checked ? u.add(f) : u.delete(f), g(), d();
        }), k.append(v);
      });
    }
    _.querySelectorAll("[data-act]").forEach((h) => h.addEventListener("click", () => c?.(h.dataset.act, i[Number(h.closest("tr").dataset.i)]))), _.querySelectorAll(".o-sort").forEach((h) => h.addEventListener("click", () => {
      const k = h.dataset.key;
      p = { key: k, dir: p.key === k && p.dir === "asc" ? "desc" : "asc" }, g(), b.querySelector(`.o-sort[data-key="${k}"]`).focus();
    })), b.replaceChildren(_);
  };
  return g(), b;
}
let Te = 0;
function wt({ total: e = 42, page: o = 1, perPage: t = 10, perPageOptions: n = [10, 20, 50], noun: s = "bookings", onChange: a } = {}) {
  const r = document.createElement("nav");
  r.className = "o-pagination", r.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++Te}`;
  let c = { page: o, perPage: t };
  const i = () => {
    const p = Math.max(1, Math.ceil(e / c.perPage));
    c.page = Math.min(Math.max(1, c.page), p);
    const d = e ? (c.page - 1) * c.perPage + 1 : 0, u = Math.min(e, c.page * c.perPage);
    r.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${d}–${u} of ${e} ${s}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${n.map((b) => `<option${b === c.perPage ? " selected" : ""}>${b}</option>`).join("")}</select>${A("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${c.page} of ${p}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${c.page === 1 ? " disabled" : ""}>${A("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${c.page === p ? " disabled" : ""}>${A("chevronRight")}</button>
      </div>`, r.querySelector("select").addEventListener("change", (b) => {
      c = { page: 1, perPage: Number(b.target.value) }, i(), a?.(c), r.querySelector("select").focus();
    }), r.querySelectorAll("[data-dir]").forEach((b) => b.addEventListener("click", () => {
      c.page += Number(b.dataset.dir), i(), a?.(c);
      const g = r.querySelector(`[data-dir="${b.dataset.dir}"]`);
      (g.disabled ? r.querySelector("[data-dir]:not([disabled])") : g)?.focus();
    }));
  };
  return i(), r;
}
const Ce = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function St({
  tone: e = "info",
  title: o = "Bank statement imported",
  description: t = "42 entries matched, 3 need review.",
  showIcon: n = !0,
  actionLabel: s = "",
  closable: a = !0
} = {}) {
  const r = document.createElement("div");
  if (r.className = `o-alert o-alert--${e}`, r.setAttribute("role", e === "error" || e === "warning" ? "alert" : "status"), r.innerHTML = `${n ? `<span class="o-alert__icon">${A(Ce[e])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${o}</p>${t ? `<p class="o-alert__desc">${t}</p>` : ""}</div>`, s) {
    const l = document.createElement("div");
    l.className = "o-alert__actions", l.append(D({ label: s, variant: "outline" })), r.querySelector(".o-alert__content").append(l);
  }
  if (a) {
    const l = D({ label: "", variant: "ghost", startIcon: "x" });
    l.classList.add("o-btn--icon", "o-alert__close"), l.setAttribute("aria-label", "Close"), l.querySelector("span:not(.o-spinner)")?.remove(), l.addEventListener("click", () => r.remove()), r.append(l);
  }
  return r;
}
const ie = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function He({ type: e = "success", title: o = "Voucher posted", description: t = "JV-0142 was posted to the general ledger.", actionLabel: n = "", onAction: s, onClose: a } = {}) {
  const r = document.createElement("div");
  r.className = `o-toast o-toast--${e}`, r.setAttribute("role", e === "error" ? "alert" : "status");
  const l = e === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : ie[e] ? A(ie[e]) : "";
  if (r.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${o}</p>${t ? `<p class="o-toast__desc">${t}</p>` : ""}</div>`, n) {
    const i = D({ label: n, variant: "outline" });
    i.classList.add("o-toast__action"), i.addEventListener("click", () => {
      s?.(), a?.();
    }), r.querySelector(".o-toast__content").append(i);
  }
  const c = D({ label: "", variant: "ghost", startIcon: "x" });
  return c.classList.add("o-btn--icon"), c.setAttribute("aria-label", "Close"), c.querySelector("span")?.remove(), c.addEventListener("click", () => a?.()), r.append(c), r;
}
function Nt({ duration: e, ...o } = {}) {
  e === void 0 && (e = o.type === "error" || o.actionLabel ? 0 : 5e3);
  let t = document.querySelector(".o-toaster");
  t || (t = document.createElement("section"), t.className = "o-toaster", t.setAttribute("aria-label", "Notifications"), document.body.append(t));
  let n;
  const s = () => {
    clearTimeout(n), a.classList.add("is-leaving"), setTimeout(() => a.remove(), 160);
  }, a = He({ ...o, onClose: s });
  t.append(a);
  const r = () => {
    o.type !== "loading" && e && (n = setTimeout(s, e));
  };
  return a.addEventListener("mouseenter", () => clearTimeout(n)), a.addEventListener("mouseleave", r), r(), s;
}
let Pe = 0;
const Ie = () => {
  const e = D({ label: "", variant: "ghost", startIcon: "x" });
  return e.classList.add("o-btn--icon"), e.setAttribute("aria-label", "Close"), e.querySelector("span")?.remove(), e;
};
function V(e, {
  label: o = "",
  title: t = "Dialog title",
  description: n = "",
  body: s = "",
  primaryLabel: a = "Save",
  cancelLabel: r = "Cancel",
  tertiaryLabel: l = "",
  destructive: c = !1,
  footer: i = !0,
  closable: p = !0,
  onPrimary: d,
  onClose: u,
  prefix: b = "o-dialog"
} = {}) {
  const g = `${b}-${++Pe}`;
  e.setAttribute("aria-labelledby", `${g}-title`), n && e.setAttribute("aria-describedby", `${g}-desc`), e.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${o ? `<p class="o-dialog__label">${o}</p>` : ""}<h2 class="o-dialog__title" id="${g}-title">${t}</h2>${n ? `<p class="o-dialog__desc" id="${g}-desc">${n}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const _ = e.querySelector(".o-dialog__body");
  if (typeof s == "string" ? _.innerHTML = s : s && _.append(s), s || _.remove(), p) {
    const $ = Ie();
    $.addEventListener("click", () => u?.()), e.querySelector("header").append($);
  }
  if (i) {
    const $ = document.createElement("footer");
    $.className = "o-dialog__footer", l && $.append(D({ label: l, variant: "ghost" }));
    const m = document.createElement("span");
    if (m.className = "o-dialog__spacer", $.append(m), r) {
      const h = D({ label: r, variant: "outline" });
      h.addEventListener("click", () => u?.()), $.append(h);
    }
    const y = D({ label: a, variant: c ? "destructive" : "primary" });
    y.addEventListener("click", () => d?.()), $.append(y), e.append($);
  }
  return e;
}
function ue(e) {
  const o = e.querySelector('.o-dialog__body :is(input, select, textarea):not([disabled]):not([readonly]):not([type="hidden"])'), t = e.querySelector(".o-dialog__footer .o-btn:last-child"), n = t?.classList.contains("o-btn--destructive") ? e.querySelector(".o-dialog__footer .o-btn--outline") : null;
  (o || n || t || e).focus();
}
function pe(e, o, t) {
  return async () => {
    const n = e.querySelector(".o-dialog__footer .o-btn:last-child");
    let s;
    try {
      const a = o?.();
      a && typeof a.then == "function" && (n?.setAttribute("aria-busy", "true"), n && (n.disabled = !0)), s = await a;
    } catch (a) {
      s = !1, console.error(a);
    } finally {
      n?.removeAttribute("aria-busy"), n && (n.disabled = !1);
    }
    s !== !1 && t();
  };
}
function qt({ size: e = "md", ...o } = {}) {
  const t = document.createElement("div");
  return t.className = `o-dialog o-dialog--${e}`, t.setAttribute("role", "dialog"), V(t, o);
}
function Dt({ size: e = "md", onPrimary: o, onClose: t, ...n } = {}) {
  const s = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-dialog--${e}`;
  const r = () => {
    a.close();
  };
  return a.addEventListener("close", () => {
    a.remove(), t?.(), s?.focus?.();
  }), V(a, { ...n, onClose: r, onPrimary: pe(a, o, r) }), document.body.append(a), a.showModal(), ue(a), r;
}
const Fe = { destructive: "trash", warning: "triangle", info: "info" }, me = (e, o) => (e.classList.add("o-alert-dialog", `o-alert-dialog--${o}`), e.querySelector(".o-dialog__header").insertAdjacentHTML("afterbegin", `<span class="o-alert-dialog__icon" aria-hidden="true">${A(Fe[o])}</span>`), e);
function Tt({ tone: e = "destructive", title: o = "Delete JV-0142?", description: t = "This removes the voucher and its 3 lines. You can't undo this.", actionLabel: n = "Delete", cancelLabel: s = "Cancel" } = {}) {
  const a = document.createElement("div");
  return a.className = "o-dialog", a.setAttribute("role", "alertdialog"), V(a, { title: o, description: t, primaryLabel: n, cancelLabel: s, destructive: e === "destructive", closable: !1 }), me(a, e);
}
function Ct({ tone: e = "destructive", title: o, description: t, actionLabel: n = "Delete", cancelLabel: s = "Cancel" } = {}) {
  return new Promise((a) => {
    const r = document.activeElement, l = document.createElement("dialog");
    l.className = "o-dialog", l.setAttribute("role", "alertdialog");
    let c = !1;
    V(l, {
      title: o,
      description: t,
      primaryLabel: n,
      cancelLabel: s,
      destructive: e === "destructive",
      closable: !1,
      onClose: () => l.close(),
      onPrimary: () => {
        c = !0, l.close();
      }
    }), me(l, e), l.addEventListener("close", () => {
      l.remove(), r?.focus?.(), a(c);
    }), document.body.append(l), l.showModal(), l.querySelector(".o-dialog__footer .o-btn--outline")?.focus();
  });
}
function je({ items: e = [{ label: "Edit", icon: "pencil" }, { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" }, { label: "Export PDF", icon: "download" }, { divider: !0 }, { label: "Delete", icon: "trash", destructive: !0 }], label: o = "Actions" } = {}) {
  const t = document.createElement("div");
  return t.className = "o-menu", t.setAttribute("role", "menu"), t.setAttribute("aria-label", o), e.forEach((n) => {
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
    const s = document.createElement("div");
    if (s.className = `o-menu__item${n.destructive ? " o-menu__item--destructive" : ""}`, s.setAttribute("role", "menuitem"), s.tabIndex = -1, n.disabled && s.setAttribute("aria-disabled", "true"), s.innerHTML = `${n.icon ? A(n.icon) : ""}<span class="o-menu__label"><span>${n.label}</span>${n.description ? `<span class="o-menu__desc">${n.description}</span>` : ""}</span>`, n.shortcut) {
      const a = Me({ keys: n.shortcut, size: "sm" });
      s.append(a);
    }
    s._onSelect = n.onSelect, t.append(s);
  }), t;
}
function Ht(e, o = {}) {
  e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", "false");
  let t = null;
  const n = () => [...t.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')], s = (l = !0) => {
    t && (t.remove(), t = null, e.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", a, !0), l && e.focus());
  }, a = (l) => {
    t && !t.contains(l.target) && !e.contains(l.target) && s(!1);
  }, r = (l = !0) => {
    t = je(o), t.classList.add("o-menu--floating"), document.body.append(t);
    const c = e.getBoundingClientRect();
    t.style.top = `${c.bottom + window.scrollY + 4}px`, t.style.left = `${Math.min(c.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - t.offsetWidth - 8)}px`, e.setAttribute("aria-expanded", "true");
    const i = n();
    (l ? i[0] : i.at(-1))?.focus(), t.addEventListener("keydown", (p) => {
      const d = n(), u = d.indexOf(document.activeElement);
      p.key === "ArrowDown" && (p.preventDefault(), d[(u + 1) % d.length].focus()), p.key === "ArrowUp" && (p.preventDefault(), d[(u - 1 + d.length) % d.length].focus()), p.key === "Home" && (p.preventDefault(), d[0].focus()), p.key === "End" && (p.preventDefault(), d.at(-1).focus()), (p.key === "Escape" || p.key === "Tab") && (p.preventDefault(), s()), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), document.activeElement.click());
    }), t.addEventListener("click", (p) => {
      const d = p.target.closest(".o-menu__item");
      if (!d || d.getAttribute("aria-disabled") === "true") return;
      const u = d._onSelect;
      s(), u?.();
    }), setTimeout(() => document.addEventListener("pointerdown", a, !0));
  };
  return e.addEventListener("click", () => t ? s() : r()), e.addEventListener("keydown", (l) => {
    l.key === "ArrowDown" && (l.preventDefault(), t || r(!0)), l.key === "ArrowUp" && (l.preventDefault(), t || r(!1));
  }), { close: s };
}
let Be = 0;
function Re({
  options: e = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging"],
  selection: o = "single",
  selected: t = ["Theta Dye Works"],
  addNewLabel: n = "",
  emptyText: s = "No matches",
  label: a = "Options",
  onChange: r
} = {}) {
  const l = `o-opts-${++Be}`, c = document.createElement("ul");
  c.className = "o-options", c.id = l, c.setAttribute("role", "listbox"), c.setAttribute("aria-label", a), o === "multiple" && c.setAttribute("aria-multiselectable", "true");
  let i = new Set(t);
  const p = e.map((u) => typeof u == "string" ? { label: u, value: u } : { value: u.label, ...u }), d = () => {
    if (c.innerHTML = "", p.length || (c.innerHTML = `<li class="o-options__empty" role="presentation">${s}</li>`), p.forEach((u, b) => {
      const g = document.createElement("li");
      g.className = "o-option", g.id = `${l}-${b}`, g.setAttribute("role", "option"), g.setAttribute("aria-selected", String(i.has(u.value))), u.disabled && g.setAttribute("aria-disabled", "true"), g.innerHTML = `<span class="o-menu__label">${u.label}</span>${A("check", "o-icon o-option__check")}`, g.addEventListener("mousedown", (_) => _.preventDefault()), g.addEventListener("click", () => {
        u.disabled || (o === "multiple" ? i.has(u.value) ? i.delete(u.value) : i.add(u.value) : i = /* @__PURE__ */ new Set([u.value]), d(), r?.(o === "multiple" ? [...i] : u.value));
      }), c.append(g);
    }), n) {
      const u = document.createElement("li");
      u.className = "o-option o-option--add", u.setAttribute("role", "option"), u.setAttribute("aria-selected", "false"), u.innerHTML = `${A("plus")}<span class="o-menu__label">${n}</span>`, c.append(u);
    }
  };
  return c.setOptions = (u) => {
    p.splice(0, p.length, ...u.map((b) => typeof b == "string" ? { label: b, value: b } : { value: b.label, ...b })), d();
  }, c.setSelected = (u) => {
    i = new Set(u), d();
  }, d(), c;
}
function Pt({
  steps: e = [{ label: "Approval 1 · Merchandising", helper: "Approved by Rahim · 12 Jul", state: "complete" }, { label: "Approval 2 · Accounts", helper: "Waiting for Karim", state: "current" }, { label: "Approval 3 · Management", helper: "Not started", state: "upcoming" }],
  orientation: o = "horizontal",
  label: t = "Approval progress"
} = {}) {
  const n = document.createElement("ol");
  n.className = `o-stepper${o === "vertical" ? " o-stepper--vertical" : ""}`, n.setAttribute("aria-label", t);
  const s = { complete: "Done", current: "Current step", upcoming: "Not started", error: "Rejected" };
  return e.forEach((a, r) => {
    const l = document.createElement("li");
    l.className = `o-step o-step--${a.state}`, a.state === "current" && l.setAttribute("aria-current", "step");
    const c = a.state === "complete" ? A("check") : a.state === "error" ? A("x") : a.state === "current" ? "" : String(r + 1);
    l.innerHTML = `<div class="o-step__track"><span class="o-step__dot" aria-hidden="true">${c}</span><span class="o-step__line"></span></div>
      <div class="o-step__text"><span class="o-step__label">${a.label}<span style="position:absolute;left:-9999px">, ${s[a.state]}</span></span>${a.helper ? `<span class="o-step__helper">${a.helper}</span>` : ""}</div>`, n.append(l);
  }), n;
}
const Ve = { created: "plus", updated: "pencil", approved: "check", rejected: "x" };
function It({
  items: e = [{ type: "approved", title: "Rahim approved the booking", meta: "Approval 1 of 3 · Today, 10:42" }, { type: "updated", title: "Sajal updated the booking · Rev. 1", meta: "Finish qty 10.76 → 12.00 kg · Yesterday, 16:05" }, { type: "rejected", title: "Karim rejected the booking", meta: "Reason: quantity mismatch · Yesterday, 11:20" }, { type: "created", title: "Sajal created the booking", meta: "08 Jul 2024, 09:15" }],
  label: o = "History"
} = {}) {
  const t = document.createElement("ol");
  return t.className = "o-timeline", t.setAttribute("aria-label", o), t.innerHTML = e.map((n) => `<li class="o-tl-item o-tl-item--${n.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${A(Ve[n.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${n.title}</span>${n.meta ? `<span class="o-tl-item__meta">${n.meta}</span>` : ""}</div></li>`).join(""), t;
}
function Ft({ title: e = "Bank details", description: o = "Payments are made from this account.", fields: t = [], columns: n = 1 } = {}) {
  const s = document.createElement("fieldset");
  s.className = "o-fieldset", s.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${e}</span>${o ? `<span class="o-fieldset__desc">${o}</span>` : ""}</legend><div class="o-fieldset__content"></div>`;
  const a = s.querySelector(".o-fieldset__content");
  return a.style.setProperty("--fs-cols", n), t.forEach((r) => a.append(r)), s;
}
function be(e, o, t) {
  if (!o && !t) return e;
  const n = D({ label: "", variant: "ghost", startIcon: "chevronLeft" });
  return n.classList.add("o-btn--icon", "o-sheet__back"), n.setAttribute("aria-label", t || "Back"), n.querySelector("span:not(.o-icon)")?.remove(), n.addEventListener("click", () => o?.()), e.querySelector(".o-dialog__header").prepend(n), e;
}
function jt({ size: e = "md", onBack: o, backLabel: t = "", ...n } = {}) {
  const s = document.createElement("div");
  return s.className = `o-dialog o-sheet o-dialog--${e}`, s.setAttribute("role", "dialog"), be(V(s, { prefix: "o-sheet", ...n }), o, t);
}
function Bt({ size: e = "md", onPrimary: o, onClose: t, onBack: n, backLabel: s = "", ...a } = {}) {
  const r = document.activeElement, l = document.createElement("dialog");
  l.className = `o-dialog o-sheet o-dialog--${e}`;
  const c = () => l.close();
  return l.addEventListener("close", () => {
    l.remove(), t?.(), r?.focus?.();
  }), V(l, { prefix: "o-sheet", ...a, onClose: c, onPrimary: pe(l, o, c) }), be(l, n, s), document.body.append(l), l.showModal(), ue(l), c;
}
const X = (e) => String(e).replace(/[&<>"]/g, (o) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[o]);
function Ue({ items: e = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const o = document.createElement("nav");
  o.className = "o-breadcrumb", o.setAttribute("aria-label", "Breadcrumb");
  const t = e.map((n) => typeof n == "string" ? { label: n, href: "#" } : { href: "#", ...n });
  return o.innerHTML = `<ol>${t.map((n, s) => s < t.length - 1 ? `<li><a href="${X(n.href)}">${X(n.label)}</a>${A("chevronRight")}</li>` : `<li><span aria-current="page">${X(n.label)}</span></li>`).join("")}</ol>`, o;
}
function Ye({ tabs: e = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: o = 0, onChange: t, label: n = "Sections" } = {}) {
  const s = document.createElement("div");
  s.className = "o-tabs", s.setAttribute("role", "tablist"), s.setAttribute("aria-label", n);
  const a = (r, l) => {
    s.querySelectorAll(".o-tab").forEach((c, i) => {
      c.setAttribute("aria-selected", String(r === i)), c.tabIndex = r === i ? 0 : -1, r === i && (l && c.focus(), c.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }), t?.(r);
  };
  return e.forEach((r, l) => {
    const c = document.createElement("button");
    c.type = "button", c.className = "o-tab", c.setAttribute("role", "tab"), c.textContent = r.label, r.count !== void 0 && c.append(R({ label: String(r.count), tone: "neutral" })), c.addEventListener("click", () => a(l)), c.addEventListener("keydown", (i) => {
      const p = e.length;
      i.key === "ArrowRight" && (i.preventDefault(), a((l + 1) % p, !0)), i.key === "ArrowLeft" && (i.preventDefault(), a((l - 1 + p) % p, !0)), i.key === "Home" && (i.preventDefault(), a(0, !0)), i.key === "End" && (i.preventDefault(), a(p - 1, !0));
    }), s.append(c);
  }), s.querySelectorAll(".o-tab").forEach((r, l) => {
    r.setAttribute("aria-selected", String(l === o)), r.tabIndex = l === o ? 0 : -1;
  }), s;
}
function Rt({
  breadcrumb: e = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: o = "Journal voucher JV-0142",
  status: t = "Draft",
  statusTone: n = "warning",
  meta: s = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: a = "Save draft",
  primaryLabel: r = "Submit for approval",
  primaryIcon: l = "send",
  showMore: c = !0,
  tabs: i = !0
} = {}) {
  const p = document.createElement("header");
  p.className = `o-page-header${i ? "" : " o-page-header--no-tabs"}`, e?.length && p.append(Ue({ items: e }));
  const d = document.createElement("div");
  d.className = "o-page-header__row", d.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${o}</h1></div><div class="o-page-header__actions"></div>`, t && d.firstElementChild.append(R({ label: t, tone: n, size: "md" }));
  const u = d.lastElementChild;
  if (c) {
    const b = D({ label: "", variant: "outline", startIcon: "more" });
    b.classList.add("o-btn--icon"), b.setAttribute("aria-label", "More actions"), b.querySelector("span")?.remove(), u.append(b);
  }
  if (a && u.append(D({ label: a, variant: "outline" })), r && u.append(D({ label: r, startIcon: l })), p.append(d), s) {
    const b = document.createElement("p");
    b.className = "o-page-header__meta", b.textContent = s, p.append(b);
  }
  return i && p.append(Ye(Array.isArray(i) ? { tabs: i } : {})), p;
}
const ze = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], Oe = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger", open: !1 },
  { label: "General ledger" },
  { label: "Trial balance" },
  { group: "Reports", open: !1 },
  { label: "Cash flow" },
  { label: "Profit and loss" },
  { group: "Setup", open: !1 },
  { label: "Chart of accounts" },
  { label: "Bank accounts" }
];
function Vt({ brand: e = "Kestrel", product: o = "ERP", modules: t = ze, activeModule: n = 1, title: s = "Accounts & Finance", nav: a = Oe, collapsed: r = !1, search: l = !0, onToggle: c } = {}) {
  const i = document.createElement("aside");
  i.className = "o-sidebar", i.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${e[0]}</span><span class="o-sidebar__name">${e} <span>${o}</span></span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${t.map(([m, y], h) => `<button type="button" class="o-rail-item"${h === n ? ' aria-current="true"' : ""}>${A(m)}<span>${y}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${s}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${s}</h2></div><div data-search></div><div data-nav></div></nav></div>`;
  const p = D({ label: "", variant: "ghost", startIcon: "panel" });
  p.classList.add("o-btn--icon"), p.setAttribute("aria-label", "Collapse sidebar"), p.querySelector("span")?.remove(), i.querySelector(".o-sidebar__head").append(p);
  const d = D({ label: "", variant: "ghost", startIcon: "panel" });
  d.classList.add("o-btn--icon", "o-sidebar__expand"), d.setAttribute("aria-label", "Expand sidebar"), d.querySelector("span")?.remove(), i.querySelector(".o-sidebar__rail").append(d);
  const u = i.querySelector(".o-sidebar__panel");
  u.id = u.id || `o-panel-${Math.random().toString(36).slice(2, 8)}`, [p, d].forEach((m) => m.setAttribute("aria-controls", u.id));
  const b = (m, y) => {
    i.classList.toggle("o-sidebar--collapsed", m), u.hidden = m, p.setAttribute("aria-expanded", String(!m)), d.setAttribute("aria-expanded", String(!m)), y && (m ? d : p).focus(), c?.(m);
  };
  p.addEventListener("click", () => b(!0, !0)), d.addEventListener("click", () => b(!1, !0)), i.setCollapsed = (m) => b(m, !1), b(r, !1);
  const g = i.querySelector("[data-nav]");
  let _ = g;
  const $ = [];
  if (a.forEach((m, y) => {
    if (m.group) {
      const f = m.open !== !1, v = document.createElement("button");
      v.type = "button", v.className = "o-sidebar__group", v.setAttribute("aria-expanded", String(f)), v.setAttribute("aria-controls", `o-group-${y}`), v.innerHTML = `<span>${m.group}</span>${A("chevronDown")}`;
      const x = document.createElement("div");
      x.className = "o-sidebar__section", x.id = `o-group-${y}`, x.hidden = !f, v.addEventListener("click", () => {
        const E = v.getAttribute("aria-expanded") !== "true";
        v.setAttribute("aria-expanded", String(E)), x.hidden = !E;
      }), g.append(v, x), _ = x, $.push([v, x]);
      return;
    }
    if (!m.items) {
      const f = document.createElement("a");
      f.href = "#", f.className = "o-side-item", f.innerHTML = `<span>${m.label}</span>`, m.current && f.setAttribute("aria-current", "page"), _.append(f);
      return;
    }
    const h = document.createElement("button");
    h.type = "button", h.className = "o-side-item", h.setAttribute("aria-expanded", String(!!m.open)), h.setAttribute("aria-controls", `o-tree-${y}`), h.innerHTML = `<span>${m.label}</span>${A("chevronDown")}`;
    const k = document.createElement("ul");
    k.className = "o-side-tree", k.id = `o-tree-${y}`, k.hidden = !m.open, m.items.forEach((f) => {
      const v = document.createElement("li");
      v.innerHTML = `<a href="#" class="o-side-sub"${f.current ? ' aria-current="page"' : ""}><span>${f.label}</span></a>`, f.count && v.querySelector("span").append(R({ label: String(f.count), tone: "neutral" })), k.append(v);
    }), h.addEventListener("click", () => {
      const f = h.getAttribute("aria-expanded") !== "true";
      h.setAttribute("aria-expanded", String(f)), k.hidden = !f;
    }), _.append(h, k);
  }), l) {
    const m = ye({ label: "Search menu", placeholder: "Search menu", leadingIcon: "search", type: "search" });
    m.classList.add("o-sidebar__search"), m.querySelector("label").classList.add("o-visually-hidden"), i.querySelector("[data-search]").replaceWith(m);
    const h = m.querySelector("input"), k = /* @__PURE__ */ new Map(), f = document.createElement("p");
    f.className = "o-sidebar__empty", f.hidden = !0, g.append(f), h.addEventListener("input", () => {
      const v = h.value.trim().toLowerCase(), x = [...g.querySelectorAll("[aria-expanded]")];
      v && !k.size && x.forEach((M) => k.set(M, M.getAttribute("aria-expanded")));
      const E = (M, L) => {
        M.style.display = L ? "" : "none";
      };
      let q = 0;
      g.querySelectorAll(".o-side-item").forEach((M) => {
        const L = M.tagName === "BUTTON" ? M.nextElementSibling : null, N = L ? [...L.querySelectorAll("li")] : [], w = !v || M.textContent.toLowerCase().includes(v);
        let S = !1;
        N.forEach((H) => {
          const P = !v || w || H.textContent.toLowerCase().includes(v);
          E(H, P), P && v && (S = !0);
        });
        const C = w || S;
        E(M, C), L && E(L, C), v && C && (q++, L && S && (M.setAttribute("aria-expanded", "true"), L.hidden = !1));
      }), $.forEach(([M, L]) => {
        const N = [...L.querySelectorAll(".o-side-item")].some((w) => w.style.display !== "none");
        E(M, !v || N), v && N && (M.setAttribute("aria-expanded", "true"), L.hidden = !1);
      }), !v && k.size && (k.forEach((M, L) => {
        L.setAttribute("aria-expanded", M);
        const N = document.getElementById(L.getAttribute("aria-controls"));
        N && (N.hidden = M !== "true");
      }), k.clear()), f.hidden = !v || q > 0, f.textContent = `No menu items match “${h.value.trim()}”`;
    });
  }
  return i.querySelectorAll(".o-rail-item").forEach((m) => m.addEventListener("click", () => {
    i.querySelectorAll(".o-rail-item").forEach((y) => y.removeAttribute("aria-current")), m.setAttribute("aria-current", "true");
  })), i;
}
function Ut({ placeholder: e = "Search vouchers, ledgers, parties…", notifications: o = 12, name: t = "Sajal Ahmed", role: n = "Accountant" } = {}) {
  const s = document.createElement("header");
  s.className = "o-header";
  const a = t.split(" ").map((i) => i[0]).join("").slice(0, 2).toUpperCase();
  s.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${A("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${e}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${a}</span><span class="o-user__text"><span class="o-user__name">${t}</span><span class="o-user__role">${n}</span></span>${A("chevronDown")}</button></div>`;
  const r = D({ label: "", variant: "ghost", startIcon: "bell" });
  r.classList.add("o-btn--icon"), r.querySelector("span")?.remove(), r.setAttribute("aria-label", o ? `Notifications, ${o} unread` : "Notifications");
  const l = s.querySelector(".o-notify");
  if (l.append(r), o) {
    const i = document.createElement("span");
    i.className = "o-notify__badge", i.setAttribute("aria-hidden", "true"), i.textContent = o > 99 ? "99+" : o, l.append(i);
  }
  const c = s.querySelector("input");
  return document.addEventListener("keydown", (i) => {
    (i.ctrlKey || i.metaKey) && i.key.toLowerCase() === "k" && s.isConnected && (i.preventDefault(), c.focus());
  }), s;
}
let We = 0;
function Yt({
  label: e = "Party",
  options: o = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging", "Mu Trims", "Nu Labels"],
  value: t = "",
  placeholder: n = "Search…",
  helper: s = "",
  state: a = "default",
  required: r = !1,
  addNewLabel: l = "",
  onChange: c,
  onAddNew: i
} = {}) {
  const p = `o-combo-${++We}`, d = document.createElement("div");
  d.className = `o-field o-combobox${a !== "default" ? ` o-field--${a}` : ""}`;
  const u = a === "disabled" || a === "readonly";
  d.innerHTML = `<label class="o-field__label" for="${p}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input o-combobox__control"><input id="${p}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="${n}" value="${t}"${a === "disabled" ? " disabled" : ""}${a === "readonly" ? " readonly" : ""}${a === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-combobox__toggle" tabindex="-1" aria-label="Show options"${u ? " disabled" : ""}>${A("chevronDown")}</button></div>
    ${s ? `<span class="o-field__helper">${s}</span>` : ""}`;
  const b = d.querySelector("input"), g = d.querySelector(".o-combobox__control");
  let _ = t, $ = -1;
  const m = Re({ options: o, selected: t ? [t] : [], label: e, addNewLabel: "", onChange: (E) => x(E) });
  m.classList.add("o-options--floating", "o-combobox__list"), m.hidden = !0, b.setAttribute("aria-controls", m.id), d.append(m);
  const y = () => [...m.querySelectorAll(".o-option")], h = (E) => {
    const q = y();
    q.forEach((M) => M.classList.remove("is-active")), $ = q.length ? (E + q.length) % q.length : -1, $ >= 0 && (q[$].classList.add("is-active"), b.setAttribute("aria-activedescendant", q[$].id || ""), q[$].scrollIntoView({ block: "nearest" }));
  }, k = () => {
    const E = b.value.trim().toLowerCase(), q = o.filter((M) => M.toLowerCase().includes(E));
    if (m.setOptions(q), m.setSelected(_ ? [_] : []), l && E && !o.some((M) => M.toLowerCase() === E)) {
      const M = document.createElement("li");
      M.className = "o-option o-option--add", M.id = `${m.id}-add`, M.setAttribute("role", "option"), M.setAttribute("aria-selected", "false"), M.innerHTML = `${A("plus")}<span class="o-menu__label">${l.replace("{query}", b.value.trim())}</span>`, M.addEventListener("mousedown", (L) => L.preventDefault()), M.addEventListener("click", () => {
        const L = b.value.trim();
        v(), i?.(L);
      }), m.append(M);
    }
    !q.length && !m.querySelector(".o-option--add") && (m.innerHTML = `<li class="o-options__empty" role="presentation">No matches for “${b.value.trim()}”</li>`), h(q.indexOf(_) >= 0 ? q.indexOf(_) : 0);
  }, f = () => {
    u || !m.hidden || (m.hidden = !1, b.setAttribute("aria-expanded", "true"), d.classList.add("is-open"), k());
  }, v = () => {
    m.hidden = !0, b.setAttribute("aria-expanded", "false"), b.removeAttribute("aria-activedescendant"), d.classList.remove("is-open");
  };
  function x(E) {
    _ = E, b.value = E, v(), c?.(E);
  }
  return b.addEventListener("focus", f), b.addEventListener("click", f), b.addEventListener("input", () => {
    f(), k();
  }), b.addEventListener("blur", () => {
    v(), o.includes(b.value) || (b.value = _);
  }), b.addEventListener("keydown", (E) => {
    E.key === "ArrowDown" ? (E.preventDefault(), m.hidden ? f() : h($ + 1)) : E.key === "ArrowUp" ? (E.preventDefault(), h($ - 1)) : E.key === "Enter" && !m.hidden && $ >= 0 ? (E.preventDefault(), y()[$].click()) : E.key === "Escape" && (v(), b.value = _);
  }), d.querySelector(".o-combobox__toggle").addEventListener("mousedown", (E) => {
    E.preventDefault(), m.hidden ? (b.focus(), f()) : v();
  }), g.addEventListener("mousedown", (E) => {
    E.target === g && (E.preventDefault(), b.focus());
  }), d;
}
let Je = 0;
const Q = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], Ke = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], I = (e, o) => e && o && e.toDateString() === o.toDateString(), B = (e) => e ? `${String(e.getDate()).padStart(2, "0")}/${String(e.getMonth() + 1).padStart(2, "0")}/${e.getFullYear()}` : "", Ze = (e) => {
  const o = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());
  if (!o) return null;
  const t = new Date(+o[3], +o[2] - 1, +o[1]);
  return t.getMonth() === +o[2] - 1 ? t : null;
};
function Ge({ type: e = "single", value: o = null, month: t = null, min: n = null, max: s = null, today: a = /* @__PURE__ */ new Date(), showFooter: r = !0, onChange: l } = {}) {
  const c = document.createElement("div");
  c.className = "o-calendar";
  let i = e === "range" ? o || [null, null] : o;
  const p = t || (e === "range" ? i[0] : i) || a;
  let d = new Date(p.getFullYear(), p.getMonth(), 1), u = (e === "range" ? i[0] : i) || a;
  const b = ($) => n && $ < new Date(n.toDateString()) || s && $ > s, g = ($) => {
    const m = d.getFullYear(), y = d.getMonth(), h = new Date(m, y, 1 - new Date(m, y, 1).getDay()), k = Array.from({ length: 42 }, (x, E) => new Date(h.getFullYear(), h.getMonth(), h.getDate() + E)), [f, v] = e === "range" ? i : [i, null];
    c.innerHTML = `<div class="o-calendar__body"><div class="o-calendar__head">
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="-1" aria-label="Previous month">${A("chevronLeft")}</button>
      <span class="o-calendar__title" aria-live="polite">${Q[y]} ${m}</span>
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="1" aria-label="Next month">${A("chevronRight")}</button></div>
      <table class="o-calendar__grid" role="grid" aria-label="${Q[y]} ${m}"><thead><tr>${Ke.map((x) => `<th scope="col" abbr="${x}">${x}</th>`).join("")}</tr></thead><tbody>
      ${[0, 1, 2, 3, 4, 5].map((x) => `<tr>${k.slice(x * 7, x * 7 + 7).map((E) => {
      const q = I(E, f) || I(E, v), M = f && v && E > f && E < v, L = ["o-calendar__day", E.getMonth() !== y && "is-outside", q && "is-selected", M && "is-in-range", I(E, f) && v && "is-range-start", I(E, v) && "is-range-end", I(E, a) && "is-today"].filter(Boolean).join(" ");
      return `<td role="gridcell" class="${M || v && (I(E, f) || I(E, v)) ? "o-calendar__cell--range" : ""}${I(E, f) && v ? " is-start" : ""}${I(E, v) ? " is-end" : ""}"><button type="button" class="${L}" data-date="${E.toISOString()}" tabindex="${I(E, u) ? 0 : -1}" aria-pressed="${q}"${b(E) ? " disabled" : ""} aria-label="${E.getDate()} ${Q[E.getMonth()]} ${E.getFullYear()}">${E.getDate()}</button></td>`;
    }).join("")}</tr>`).join("")}</tbody></table></div>
      ${r ? '<div class="o-calendar__footer"><button type="button" class="o-btn o-btn--ghost" data-act="today">Today</button><button type="button" class="o-btn o-btn--ghost" data-act="clear">Clear</button></div>' : ""}`, $ && c.querySelector('.o-calendar__day[tabindex="0"]')?.focus();
  }, _ = ($) => {
    if (e === "range") {
      const [m, y] = i;
      i = !m || y || $ < m ? [$, null] : [m, $];
    } else i = $;
    u = $, g(!0), l?.(i);
  };
  return c.addEventListener("click", ($) => {
    const m = $.target.closest("[data-nav]"), y = $.target.closest(".o-calendar__day"), h = $.target.closest("[data-act]");
    m ? (d = new Date(d.getFullYear(), d.getMonth() + +m.dataset.nav, 1), g()) : y ? _(new Date(y.dataset.date)) : h?.dataset.act === "today" ? (d = new Date(a.getFullYear(), a.getMonth(), 1), _(new Date(a.toDateString()))) : h?.dataset.act === "clear" && (i = e === "range" ? [null, null] : null, g(), l?.(i));
  }), c.addEventListener("keydown", ($) => {
    if (!$.target.classList.contains("o-calendar__day")) return;
    const m = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[$.key];
    if (!m && $.key !== "PageUp" && $.key !== "PageDown") return;
    $.preventDefault();
    const y = new Date($.target.dataset.date);
    u = m ? new Date(y.getFullYear(), y.getMonth(), y.getDate() + m) : new Date(y.getFullYear(), y.getMonth() + ($.key === "PageUp" ? -1 : 1), y.getDate()), d = new Date(u.getFullYear(), u.getMonth(), 1), g(!0);
  }), c.setValue = ($) => {
    i = $, g();
  }, g(), c;
}
function zt({ label: e = "Date", value: o = null, placeholder: t = "DD/MM/YYYY", helper: n = "", state: s = "default", required: a = !1, min: r = null, max: l = null, today: c, onChange: i } = {}) {
  const p = `o-date-${++Je}`, d = document.createElement("div");
  d.className = `o-field o-date-picker${s !== "default" ? ` o-field--${s}` : ""}`;
  const u = s === "disabled" || s === "readonly";
  d.innerHTML = `<label class="o-field__label" for="${p}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input"><input id="${p}" inputmode="numeric" placeholder="${t}" value="${B(o)}"${s === "disabled" ? " disabled" : ""}${s === "readonly" ? " readonly" : ""}${s === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-date-picker__toggle" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false"${u ? " disabled" : ""}>${A("calendar")}</button></div>
    <span class="o-field__helper"${n ? "" : " hidden"}>${n}</span>`;
  const b = d.querySelector("input"), g = d.querySelector(".o-date-picker__toggle"), _ = d.querySelector(".o-field__helper");
  let $ = o;
  const m = document.createElement("div");
  m.className = "o-date-picker__popover", m.setAttribute("role", "dialog"), m.setAttribute("aria-label", `Choose ${e.toLowerCase()}`), m.hidden = !0;
  const y = Ge({ value: $, min: r, max: l, today: c, onChange: (x) => {
    h(x), x && (f(), b.focus());
  } });
  m.append(y), d.append(m);
  const h = (x) => {
    $ = x, b.value = B(x), i?.(x);
  }, k = () => {
    m.hidden = !1, g.setAttribute("aria-expanded", "true"), y.setValue($), (y.querySelector(".o-calendar__day.is-selected") || y.querySelector('.o-calendar__day[tabindex="0"]'))?.focus();
  }, f = () => {
    m.hidden = !0, g.setAttribute("aria-expanded", "false");
  };
  g.addEventListener("click", () => m.hidden ? k() : f()), m.addEventListener("keydown", (x) => {
    x.key === "Escape" && (f(), g.focus());
  }), document.addEventListener("mousedown", (x) => {
    !m.hidden && !d.contains(x.target) && f();
  });
  const v = () => r && l ? `Pick a date between ${B(r)} and ${B(l)}` : r ? `Pick a date on or after ${B(r)}` : `Pick a date on or before ${B(l)}`;
  return b.addEventListener("blur", () => {
    if (!b.value.trim()) {
      h(null);
      return;
    }
    const x = Ze(b.value), E = !x || r && x < r || l && x > l;
    d.classList.toggle("o-field--error", !!E), b.toggleAttribute("aria-invalid", !!E), _.hidden = !E && !n, _.textContent = E ? x ? v() : "Use DD/MM/YYYY, for example 05/11/2026" : n, E || h(x);
  }), d;
}
let Xe = 0;
const K = (e) => e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
function J({ name: e = "Rahman_invoice_Nov.pdf", bytes: o = 2097152, progress: t = 50, state: n = "uploading", error: s = "Upload failed. Check your connection and try again.", retry: a = !0, onRemove: r, onRetry: l } = {}) {
  const c = document.createElement("li");
  c.className = `o-file-item o-file-item--${n}`;
  const i = n === "uploading" ? `${K(o * t / 100)} of ${K(o)} · ${t}%` : n === "error" ? s : K(o);
  return c.innerHTML = `${A(n === "error" ? "alert" : "file", "o-icon o-file-item__icon")}
    <div class="o-file-item__body"><span class="o-file-item__name">${e}</span>
      ${n === "uploading" ? `<div class="o-progress" role="progressbar" aria-label="Uploading ${e}" aria-valuenow="${t}" aria-valuemin="0" aria-valuemax="100"><div class="o-progress__track"><div class="o-progress__fill" style="width:${t}%"></div></div></div>` : ""}
      <span class="o-file-item__meta"${n === "error" ? ' role="alert"' : ""}>${i}</span></div>
    <div class="o-file-item__actions">
      ${n === "error" && a ? '<button type="button" class="o-btn o-btn--ghost" data-act="retry">Retry</button>' : ""}
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-act="remove" aria-label="${n === "uploading" ? "Cancel upload of" : "Remove"} ${e}">${A(n === "uploading" ? "x" : "trash")}</button></div>`, c.querySelector('[data-act="remove"]').addEventListener("click", () => {
    r?.(), c.remove();
  }), c.querySelector('[data-act="retry"]')?.addEventListener("click", () => l?.()), c;
}
function Ot({ label: e = "Attachments", helper: o = "PDF, JPG, PNG, XLSX up to 10 MB each", accept: t = ".pdf,.jpg,.jpeg,.png,.xlsx", maxBytes: n = 10485760, multiple: s = !0, state: a = "default", error: r = "", files: l = [], onFiles: c } = {}) {
  const i = `o-upload-${++Xe}`, p = document.createElement("div");
  p.className = "o-file-upload", p.innerHTML = `${e ? `<span class="o-field__label" id="${i}-label">${e}</span>` : ""}
    <label class="o-drop-zone o-drop-zone--${a}" for="${i}">
      <input id="${i}" type="file" class="o-drop-zone__input" accept="${t}"${s ? " multiple" : ""}${a === "disabled" ? " disabled" : ""}${e ? ` aria-labelledby="${i}-label ${i}-text"` : ""} aria-describedby="${i}-help">
      ${A("upload", "o-icon o-drop-zone__icon")}
      <span class="o-drop-zone__title" id="${i}-text">Drag files here or <span class="o-drop-zone__link">browse</span></span>
      <span class="o-drop-zone__helper" id="${i}-help">${a === "error" && r ? r : o}</span>
    </label><ul class="o-file-upload__list" aria-label="Uploaded files"></ul>`;
  const d = p.querySelector(".o-drop-zone"), u = p.querySelector("input"), b = p.querySelector("ul");
  l.forEach((_) => b.append(J(_)));
  const g = (_) => {
    const $ = t.split(",").map((m) => m.trim().toLowerCase());
    [..._].forEach((m) => {
      const y = `.${m.name.split(".").pop().toLowerCase()}`;
      $.includes(y) ? m.size > n ? b.append(J({ name: m.name, bytes: m.size, state: "error", retry: !1, error: `Larger than ${K(n)}` })) : b.append(J({ name: m.name, bytes: m.size, state: "uploaded" })) : b.append(J({ name: m.name, bytes: m.size, state: "error", retry: !1, error: `${y.toUpperCase().slice(1)} files aren't allowed` }));
    }), c?.([..._]);
  };
  return u.addEventListener("change", () => {
    g(u.files), u.value = "";
  }), ["dragenter", "dragover"].forEach((_) => d.addEventListener(_, ($) => {
    a !== "disabled" && ($.preventDefault(), d.classList.add("is-dragging"));
  })), ["dragleave", "drop"].forEach((_) => d.addEventListener(_, () => d.classList.remove("is-dragging"))), d.addEventListener("drop", (_) => {
    a !== "disabled" && (_.preventDefault(), g(_.dataTransfer.files));
  }), p;
}
function ce({ size: e = "md", type: o = "image", src: t = "", alt: n = "Fabric swatch", count: s = 3, selected: a = !1, onClick: r } = {}) {
  const l = document.createElement(r ? "button" : "span");
  return l.className = `o-thumb o-thumb--${e} o-thumb--${o}${a ? " is-selected" : ""}`, r && (l.type = "button", l.addEventListener("click", r), l.setAttribute("aria-pressed", String(a))), o === "image" ? l.innerHTML = `<img src="${t}" alt="${n}" loading="lazy">` : o === "count" ? (l.innerHTML = `<span>+${s}</span>`, l.setAttribute("aria-label", `${s} more images`)) : (l.innerHTML = A("image"), l.setAttribute("aria-label", "No image"), r || l.setAttribute("role", "img")), l;
}
function Wt({ images: e = [], max: o = 4, size: t = "md", onOpen: n } = {}) {
  const s = document.createElement("div");
  return s.className = "o-thumb-group", e.slice(0, o).forEach((a, r) => s.append(ce({ size: t, src: a.src, alt: a.alt, onClick: n ? () => n(r) : void 0 }))), e.length > o && s.append(ce({ size: t, type: "count", count: e.length - o, onClick: n ? () => n(o) : void 0 })), s;
}
const Qe = "http://www.w3.org/2000/svg", j = (e) => `var(--chart-${e % 5 + 1})`, O = (e) => `৳ ${Math.round(e).toLocaleString("en-IN")}`, Z = (e) => Math.abs(e) >= 1e7 ? `৳ ${+(e / 1e7).toFixed(1)}Cr` : Math.abs(e) >= 1e5 ? `৳ ${+(e / 1e5).toFixed(0)}L` : Math.abs(e) >= 1e3 ? `৳ ${+(e / 1e3).toFixed(0)}K` : `৳ ${e}`, et = (e) => {
  if (e <= 0) return 1;
  const o = 10 ** Math.floor(Math.log10(e)), t = e / o;
  return (t <= 1 ? 1 : t <= 2 ? 2 : t <= 2.5 ? 2.5 : t <= 5 ? 5 : 10) * o;
};
function he({ label: e = "Income", color: o = 0, shape: t = "square" } = {}) {
  const n = document.createElement("li");
  return n.className = "o-legend__item", n.innerHTML = `<span class="o-legend__mark o-legend__mark--${t}" style="background:${j(o)}" aria-hidden="true"></span>${e}`, n;
}
function tt({ items: e = [], shape: o = "square" } = {}) {
  const t = document.createElement("ul");
  return t.className = "o-legend", e.forEach((n, s) => t.append(he({ label: n, color: s, shape: o }))), t;
}
function at({ title: e = "Nov 2026", rows: o = [{ name: "Income", value: 88e5 }, { name: "Expense", value: 64e5 }], format: t = O } = {}) {
  const n = document.createElement("div");
  return n.className = "o-chart-tooltip", n.innerHTML = `<span class="o-chart-tooltip__title">${e}</span>${o.map((s, a) => `<span class="o-chart-tooltip__row"><span class="o-chart-tooltip__dot" style="background:${j(s.color ?? a)}"></span><span class="o-chart-tooltip__name">${s.name}</span><span class="o-chart-tooltip__value">${t(s.value)}</span></span>`).join("")}`, n;
}
const T = (e, o = {}) => {
  const t = document.createElementNS(Qe, e);
  return Object.entries(o).forEach(([n, s]) => t.setAttribute(n, s)), t;
};
function ae({ kind: e, labels: o, series: t, title: n, height: s, format: a, axisFormat: r, stacked: l, legend: c }) {
  const p = s, d = { t: 12, r: 12, b: 28, l: 56 }, u = 600 - d.l - d.r, b = p - d.t - d.b, g = o.map((L, N) => t.reduce((w, S) => w + S.values[N], 0)), _ = et(Math.max(...l ? g : t.flatMap((L) => L.values))), $ = (L) => d.t + b - L / _ * b, m = u / o.length, y = document.createElement("figure");
  y.className = "o-chart", n && (y.innerHTML = `<figcaption class="o-chart__title">${n}</figcaption>`);
  const h = document.createElement("div");
  h.className = "o-chart__plot";
  const k = T("svg", { viewBox: `0 0 600 ${p}`, role: "img", "aria-label": `${n || "Chart"}: ${t.map((L) => L.name).join(", ")} by ${o[0]} to ${o[o.length - 1]}` });
  for (let L = 0; L <= 4; L++) {
    const N = _ / 4 * L, w = $(N);
    k.append(T("line", { x1: d.l, x2: 600 - d.r, y1: w, y2: w, class: L ? "o-chart__grid" : "o-chart__axis" }));
    const S = T("text", { x: d.l - 8, y: w + 4, "text-anchor": "end", class: "o-chart__label" });
    S.textContent = r(N), k.append(S);
  }
  o.forEach((L, N) => {
    const w = T("text", { x: d.l + m * N + m / 2, y: p - 8, "text-anchor": "middle", class: "o-chart__label" });
    w.textContent = L, k.append(w);
  });
  const f = (L) => d.l + m * L + m / 2;
  if (e === "bar") {
    const L = Math.min(m * 0.6, l || t.length === 1 ? 32 : 18 * t.length);
    o.forEach((N, w) => {
      let S = 0;
      t.forEach((C, H) => {
        const P = C.values[w], U = l ? L : L / t.length, fe = l ? f(w) - L / 2 : f(w) - L / 2 + H * U, se = $(l ? S + P : P), G = $(l ? S : 0), ve = !l || H === t.length - 1, $e = Math.max(0, G - se), F = ve ? Math.min(3, $e) : 0, _e = l ? U : U - 2;
        k.append(T("path", { d: `M${fe},${G}V${se + F}q0,-${F} ${F},-${F}h${_e - 2 * F}q${F},0 ${F},${F}V${G}Z`, style: `fill:${j(H)}`, class: "o-chart__bar" })), S += P;
      });
    });
  } else {
    const L = o.map(() => 0), N = t.map((w) => w.values.map((S, C) => l ? L[C] += S : S));
    N.forEach((w, S) => {
      const C = w.map((H, P) => `${f(P)},${$(H)}`);
      if (e === "area") {
        const H = l && S ? N[S - 1].map((P, U) => `${f(U)},${$(P)}`).reverse() : [`${f(w.length - 1)},${$(0)}`, `${f(0)},${$(0)}`];
        k.append(T("polygon", { points: [...C, ...H].join(" "), style: `fill:${j(S)}`, class: "o-chart__area" }));
      }
      k.append(T("polyline", { points: C.join(" "), style: `stroke:${j(S)}`, class: "o-chart__line" }));
    });
  }
  const v = T("line", { y1: d.t, y2: d.t + b, class: "o-chart__hover", visibility: "hidden" });
  k.append(v);
  const x = t.map((L, N) => {
    const w = T("circle", { r: 4, style: `fill:${j(N)}`, class: "o-chart__dot", visibility: "hidden" });
    return k.append(w), w;
  });
  h.append(k);
  const E = document.createElement("div");
  E.className = "o-chart__tip", E.hidden = !0, h.append(E);
  const q = (L) => {
    E.replaceChildren(at({ title: o[L], rows: t.map((w, S) => ({ name: w.name, value: w.values[L], color: S })), format: a })), E.hidden = !1;
    const N = f(L) / 600 * h.clientWidth;
    if (E.style.left = `${Math.min(N + 12, h.clientWidth - 210)}px`, e !== "bar") {
      v.setAttribute("x1", f(L)), v.setAttribute("x2", f(L)), v.setAttribute("visibility", "visible");
      let w = 0;
      x.forEach((S, C) => {
        w += t[C].values[L], S.setAttribute("cx", f(L)), S.setAttribute("cy", $(l ? w : t[C].values[L])), S.setAttribute("visibility", "visible");
      });
    }
  }, M = () => {
    E.hidden = !0, v.setAttribute("visibility", "hidden"), x.forEach((L) => L.setAttribute("visibility", "hidden"));
  };
  return h.addEventListener("mousemove", (L) => {
    const N = k.getBoundingClientRect(), w = (L.clientX - N.left) / N.width * 600, S = Math.floor((w - d.l) / m);
    S >= 0 && S < o.length ? q(S) : M();
  }), h.addEventListener("mouseleave", M), y.append(h), t.length > 1 && y.append(tt({ items: t.map((L) => L.name), shape: e === "line" ? "line" : "square" })), y.append(nt(o, t, a)), y;
}
function nt(e, o, t) {
  const n = document.createElement("table");
  return n.className = "o-chart__data", n.innerHTML = `<thead><tr><th scope="col">Period</th>${o.map((s) => `<th scope="col">${s.name}</th>`).join("")}</tr></thead><tbody>${e.map((s, a) => `<tr><th scope="row">${s}</th>${o.map((r) => `<td>${t(r.values[a])}</td>`).join("")}</tr>`).join("")}</tbody>`, n;
}
const ne = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], z = { name: "Income", values: [62e5, 71e5, 66e5, 79e5, 88e5, 83e5] }, oe = { name: "Expense", values: [51e5, 54e5, 59e5, 61e5, 64e5, 6e6] };
function Jt({ type: e = "simple", labels: o = ne, series: t = e === "simple" ? [z] : [z, oe], title: n = "", height: s = 240, format: a = O, axisFormat: r = Z } = {}) {
  return ae({ kind: "bar", labels: o, series: t, title: n, height: s, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Kt({ labels: e = ne, series: o = [z, oe], title: t = "", height: n = 240, format: s = O, axisFormat: a = Z } = {}) {
  return ae({ kind: "line", labels: e, series: o, title: t, height: n, format: s, axisFormat: a, stacked: !1, legend: !0 });
}
function Zt({ type: e = "simple", labels: o = ne, series: t = e === "simple" ? [z] : [z, oe], title: n = "", height: s = 240, format: a = O, axisFormat: r = Z } = {}) {
  return ae({ kind: "area", labels: o, series: t, title: n, height: s, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Gt({
  data: e = [{ name: "Fabric", value: 42e5 }, { name: "Trims", value: 16e5 }, { name: "Wash", value: 11e5 }, { name: "Print", value: 8e5 }, { name: "Other", value: 5e5 }],
  centerLabel: o = "Total cost",
  title: t = "",
  legend: n = "right",
  format: s = O,
  centerFormat: a = Z
} = {}) {
  const r = e.reduce((m, y) => m + y.value, 0), l = document.createElement("figure");
  l.className = `o-chart o-donut o-donut--${n}`, t && (l.innerHTML = `<figcaption class="o-chart__title">${t}</figcaption>`);
  const c = 70, i = 48, p = 80, d = T("svg", { viewBox: "0 0 160 160", role: "img", "aria-label": `${t || o}: ${e.map((m) => `${m.name} ${Math.round(m.value / r * 100)}%`).join(", ")}` });
  let u = -Math.PI / 2;
  e.forEach((m, y) => {
    const h = m.value / r * Math.PI * 2, k = u + h, f = h > Math.PI ? 1 : 0, v = (q, M) => `${p + q * Math.cos(M)},${p + q * Math.sin(M)}`, x = T("path", { d: `M${v(c, u)}A${c},${c} 0 ${f} 1 ${v(c, k)}L${v(i, k)}A${i},${i} 0 ${f} 0 ${v(i, u)}Z`, style: `fill:${j(y)}`, class: "o-donut__seg" }), E = T("title");
    E.textContent = `${m.name}: ${s(m.value)} (${Math.round(m.value / r * 100)}%)`, x.append(E), d.append(x), u = k;
  });
  const b = T("text", { x: p, y: p - 4, "text-anchor": "middle", class: "o-donut__label" });
  b.textContent = o;
  const g = T("text", { x: p, y: p + 16, "text-anchor": "middle", class: "o-donut__value" });
  g.textContent = a(r), d.append(b, g);
  const _ = document.createElement("div");
  _.className = "o-donut__body", _.append(d);
  const $ = document.createElement("ul");
  return $.className = "o-legend o-legend--list", e.forEach((m, y) => {
    const h = he({ label: m.name, color: y });
    h.insertAdjacentHTML("beforeend", `<span class="o-legend__value">${Math.round(m.value / r * 100)}%</span>`), $.append(h);
  }), _.append($), l.append(_), l;
}
function Xt({ content: e = "", height: o = 200, width: t = "", orientation: n = "vertical", label: s = "Scrollable content" } = {}) {
  const a = document.createElement("div");
  return a.className = `o-scroll-area o-scroll-area--${n}`, a.tabIndex = 0, a.setAttribute("role", "region"), a.setAttribute("aria-label", s), o && (a.style.maxHeight = typeof o == "number" ? `${o}px` : o), t && (a.style.maxWidth = typeof t == "number" ? `${t}px` : t), typeof e == "string" ? a.innerHTML = e : a.append(e), a;
}
let ot = 0;
const st = [
  { group: "Go to", items: [{ label: "Journal vouchers", icon: "inbox", description: "Accounts › Vouchers" }, { label: "Fabric booking", icon: "box", description: "Sample booking" }, { label: "Parties", icon: "users", description: "Masters" }] },
  { group: "Actions", items: [{ label: "New journal voucher", icon: "plus", shortcut: "N" }, { label: "Export trial balance", icon: "download" }] }
];
function rt({ groups: e = st, placeholder: o = "Search pages and actions…", onSelect: t, onClose: n } = {}) {
  const s = `o-cmd-${++ot}`, a = document.createElement("div");
  a.className = "o-command", a.innerHTML = `<div class="o-command__search">${A("search")}<input id="${s}" role="combobox" aria-expanded="true" aria-controls="${s}-list" aria-autocomplete="list" autocomplete="off" placeholder="${o}" aria-label="Search"><kbd class="o-kbd">Esc</kbd></div>
    <div class="o-menu__divider"></div><div class="o-command__list" id="${s}-list" role="listbox" aria-label="Results"></div>`;
  const r = a.querySelector("input"), l = a.querySelector(".o-command__list");
  let c = [], i = 0;
  const p = (u) => {
    if (c.forEach((b) => b.classList.remove("is-active")), !c.length) {
      r.removeAttribute("aria-activedescendant");
      return;
    }
    i = (u + c.length) % c.length, c[i].classList.add("is-active"), r.setAttribute("aria-activedescendant", c[i].id), c[i].scrollIntoView({ block: "nearest" });
  }, d = () => {
    const u = r.value.trim().toLowerCase();
    l.innerHTML = "", c = [];
    let b = 0;
    e.forEach((g, _) => {
      const $ = g.items.filter((y) => !u || `${y.label} ${y.description || ""}`.toLowerCase().includes(u));
      if (!$.length) return;
      l.children.length && l.insertAdjacentHTML("beforeend", '<div class="o-menu__divider" role="presentation"></div>');
      const m = document.createElement("div");
      m.setAttribute("role", "group"), m.setAttribute("aria-labelledby", `${s}-g${_}`), m.innerHTML = `<div class="o-menu__group" id="${s}-g${_}">${g.group}</div>`, $.forEach((y) => {
        const h = document.createElement("div");
        h.className = "o-option o-command__item", h.id = `${s}-${b++}`, h.setAttribute("role", "option"), h.setAttribute("aria-selected", "false"), h.innerHTML = `${y.icon ? A(y.icon) : ""}<span class="o-menu__label"><span>${y.label}</span>${y.description ? `<span class="o-menu__desc">${y.description}</span>` : ""}</span>${y.shortcut ? `<kbd class="o-kbd">${y.shortcut}</kbd>` : ""}`, h.addEventListener("mousedown", (k) => k.preventDefault()), h.addEventListener("mousemove", () => p(c.indexOf(h))), h.addEventListener("click", () => {
          y.onSelect?.(), t?.(y);
        }), m.append(h), c.push(h);
      }), l.append(m);
    }), c.length || (l.innerHTML = `<div class="o-command__empty">${A("search")}<span>No results for “${r.value.trim()}”</span><span class="o-menu__desc">Try a page name, like “vouchers”</span></div>`), p(0);
  };
  return r.addEventListener("input", d), r.addEventListener("keydown", (u) => {
    u.key === "ArrowDown" ? (u.preventDefault(), p(i + 1)) : u.key === "ArrowUp" ? (u.preventDefault(), p(i - 1)) : u.key === "Enter" && c[i] ? (u.preventDefault(), c[i].click()) : u.key === "Escape" && n?.();
  }), a.search = (u) => {
    r.value = u, d();
  }, d(), a;
}
function lt({ onSelect: e, ...o } = {}) {
  const t = document.activeElement, n = document.createElement("dialog");
  n.className = "o-command-dialog", n.setAttribute("aria-label", "Command menu");
  const s = () => n.close();
  return n.append(rt({ ...o, onClose: s, onSelect: (a) => {
    s(), e?.(a);
  } })), n.addEventListener("close", () => {
    n.remove(), t?.focus?.();
  }), n.addEventListener("click", (a) => {
    a.target === n && s();
  }), document.body.append(n), n.showModal(), n.querySelector("input").focus(), s;
}
function Qt(e = {}) {
  const o = (t) => {
    (t.ctrlKey || t.metaKey) && t.key.toLowerCase() === "k" && !document.querySelector(".o-command-dialog") && (t.preventDefault(), lt(e));
  };
  return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
}
const it = [
  { title: "Fabric booking PRMK2FB1 is waiting for your approval", description: "Approval 1 of 3", time: "2 min ago", read: !1 },
  { title: "Karim rejected JV-0142", description: "Reason: quantity mismatch", time: "1 h ago", read: !1 },
  { title: "October period was closed", description: "By Accounts", time: "Yesterday", read: !0 },
  { title: "Trial balance export is ready", description: "trial-balance-nov.xlsx", time: "2 days ago", read: !0 }
];
function ct({ title: e, description: o = "", time: t = "", read: n = !1, onClick: s } = {}) {
  const a = document.createElement("li");
  return a.innerHTML = `<button type="button" class="o-notice${n ? " is-read" : ""}"><span class="o-notice__dot" aria-hidden="true"></span>
    <span class="o-notice__text"><span class="o-notice__title">${n ? "" : '<span class="o-visually-hidden">Unread: </span>'}${e}</span>${o ? `<span class="o-notice__desc">${o}</span>` : ""}</span>
    <span class="o-notice__time">${t}</span></button>`, a.querySelector("button").addEventListener("click", () => {
    a.querySelector("button").classList.add("is-read"), a.querySelector(".o-visually-hidden")?.remove(), s?.();
  }), a;
}
function ea({ items: e = it, onChange: o } = {}) {
  const t = document.createElement("section");
  t.className = "o-notifications", t.setAttribute("aria-label", "Notifications");
  const n = () => t.querySelectorAll(".o-notice:not(.is-read)").length;
  t.innerHTML = '<header class="o-notifications__header"><h2 class="o-notifications__title">Notifications</h2><button type="button" class="o-btn o-btn--link">Mark all as read</button></header><div class="o-menu__divider"></div>';
  const s = t.querySelector("header button");
  if (e.length) {
    const r = document.createElement("ul");
    r.className = "o-notifications__list", e.forEach((l) => r.append(ct({ ...l, onClick: () => {
      l.onClick?.(), a();
    } }))), t.append(r);
  } else
    t.insertAdjacentHTML("beforeend", `<div class="o-notifications__empty">${A("bell")}<span class="o-notifications__empty-title">You're all caught up</span><span class="o-notice__desc">Approvals and updates will show here.</span></div>`);
  const a = () => {
    s.disabled = !n(), o?.(n());
  };
  return s.addEventListener("click", () => {
    t.querySelectorAll(".o-notice").forEach((r) => r.classList.add("is-read")), t.querySelectorAll(".o-notice .o-visually-hidden").forEach((r) => r.remove()), a();
  }), a(), t;
}
const ee = (e, o, t) => `<button type="button" class="o-btn o-btn--outline o-btn--icon ${e}" aria-label="${t}">${A(o)}</button>`;
function dt({ images: e = [], index: o = 0, title: t = "Images", onClose: n } = {}) {
  const s = document.createElement("div");
  s.className = "o-dialog o-lightbox", s.setAttribute("role", "dialog"), s.setAttribute("aria-label", t);
  let a = o;
  const r = e.length > 1;
  s.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text"><h2 class="o-dialog__title">${t}</h2></div>${ee("o-btn--ghost o-lightbox__close", "x", "Close")}</header>
    <div class="o-lightbox__content"><div class="o-lightbox__stage"><img alt="">${r ? ee("o-lightbox__prev", "chevronLeft", "Previous image") + ee("o-lightbox__next", "chevronRight", "Next image") : ""}</div>
    <div class="o-lightbox__info"><span class="o-lightbox__details"></span>${r ? '<span class="o-lightbox__counter" aria-live="polite"></span>' : ""}</div></div>`, s.querySelector(".o-lightbox__close").classList.remove("o-btn--outline");
  const l = s.querySelector("img"), c = (i) => {
    a = (i + e.length) % e.length;
    const p = e[a];
    l.src = p.src, l.alt = p.alt || p.name || "", s.querySelector(".o-lightbox__details").textContent = [p.name, p.details].filter(Boolean).join(" · "), r && (s.querySelector(".o-lightbox__counter").textContent = `${a + 1} of ${e.length}`);
  };
  return s.querySelector(".o-lightbox__prev")?.addEventListener("click", () => c(a - 1)), s.querySelector(".o-lightbox__next")?.addEventListener("click", () => c(a + 1)), s.querySelector(".o-lightbox__close").addEventListener("click", () => n?.()), s.addEventListener("keydown", (i) => {
    r && (i.key === "ArrowLeft" && c(a - 1), i.key === "ArrowRight" && c(a + 1));
  }), e.length && c(a), s;
}
function ta(e = {}) {
  const o = document.activeElement, t = document.createElement("dialog");
  t.className = "o-lightbox-dialog", t.setAttribute("aria-label", e.title || "Images");
  const n = () => t.close(), s = dt({ ...e, onClose: n });
  return s.removeAttribute("role"), t.append(s), t.addEventListener("close", () => {
    t.remove(), o?.focus?.();
  }), t.addEventListener("click", (a) => {
    a.target === t && n();
  }), document.body.append(t), t.showModal(), (t.querySelector(".o-lightbox__next") || t.querySelector(".o-lightbox__close")).focus(), n;
}
export {
  St as Alert,
  Tt as AlertDialog,
  Zt as AreaChart,
  gt as Avatar,
  R as Badge,
  Jt as BarChart,
  Ue as Breadcrumb,
  D as Button,
  Ge as Calendar,
  $t as Card,
  at as ChartTooltip,
  te as Checkbox,
  mt as CheckboxGroup,
  Yt as Combobox,
  rt as Command,
  zt as DatePicker,
  kt as DescriptionList,
  qt as Dialog,
  Gt as DonutChart,
  Lt as EmptyState,
  Ft as Fieldset,
  J as FileItem,
  Ot as FileUpload,
  Ut as Header,
  ce as ImageThumbnail,
  ye as Input,
  Me as Kbd,
  tt as Legend,
  he as LegendItem,
  dt as Lightbox,
  Kt as LineChart,
  je as Menu,
  ct as NotificationItem,
  ea as NotificationPanel,
  vt as NumberInput,
  Re as OptionList,
  Rt as PageHeader,
  wt as Pagination,
  At as ProgressBar,
  ht as RadioGroup,
  Xt as ScrollArea,
  pt as Select,
  jt as Sheet,
  Vt as Sidebar,
  yt as Skeleton,
  Et as Spinner,
  _t as Stat,
  Pt as Stepper,
  ft as Switch,
  Mt as Table,
  Ye as Tabs,
  bt as Textarea,
  Wt as ThumbnailGroup,
  It as Timeline,
  He as Toast,
  qe as Tooltip,
  xt as addTooltip,
  Ht as attachMenu,
  Qt as bindCommandShortcut,
  O as formatBDT,
  B as formatDate,
  A as icon,
  ut as iconNames,
  Ct as openAlertDialog,
  lt as openCommand,
  Dt as openDialog,
  ta as openLightbox,
  Bt as openSheet,
  Ze as parseDate,
  Z as shortBDT,
  Nt as showToast
};
