const ce = {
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
}, dt = Object.keys(ce), k = (e, s = "o-icon") => `<svg class="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ce[e] || ""}</svg>`;
function T({ label: e = "Button", variant: s = "primary", startIcon: t = "", endIcon: n = "", disabled: o = !1, loading: a = !1 } = {}) {
  const r = document.createElement("button");
  r.type = "button", r.className = `o-btn o-btn--${s}${a ? " o-btn--loading" : ""}`, r.disabled = o, a && r.setAttribute("aria-busy", "true");
  const l = a ? '<span class="o-spinner" aria-hidden="true"></span>' : t ? k(t) : "";
  return r.innerHTML = `${l}<span>${e}</span>${n && !a ? k(n) : ""}`, r;
}
let _e = 0;
function ge({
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
  type: m = "text"
} = {}) {
  const d = `o-input-${++_e}`, p = document.createElement("div");
  p.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`;
  const h = o === "error" || o === "warning" ? k("alert", "o-icon o-input__status") : "", _ = n ? `${d}-help` : "";
  return p.innerHTML = `
    <label class="o-field__label" for="${d}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? k(l) : ""}${i ? `<span class="o-input__affix">${i}</span>` : ""}
      <input id="${d}" type="${m}" placeholder="${t}"${_ ? ` aria-describedby="${_}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}>
      ${c ? `<span class="o-input__affix">${c}</span>` : ""}${h}
    </div>
    ${n ? `<span class="o-field__helper" id="${_}">${n}</span>` : ""}`, p.querySelector("input").value = s, p;
}
let ye = 0;
function ut({
  label: e = "Bank account",
  options: s = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: t = "",
  placeholder: n = "Select an option",
  helper: o = "",
  state: a = "default",
  required: r = !1
} = {}) {
  const l = `o-select-${++ye}`, i = o ? `${l}-help` : "", c = document.createElement("div");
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
    const h = p.querySelector("input");
    return i && h.setAttribute("aria-describedby", i), p.classList.toggle("o-select--empty", !t), c;
  }
  const m = c.querySelector("select");
  m.value = t;
  const d = () => c.querySelector(".o-select").classList.toggle("o-select--empty", !m.value);
  return m.addEventListener("change", d), d(), c;
}
function ee({ label: e = "Include VAT", description: s = "", checked: t = !1, state: n = "default" } = {}) {
  const o = document.createElement("label");
  o.className = `o-check${n !== "default" ? ` o-check--${n}` : ""}`, o.innerHTML = `<span class="o-check__control"><input type="checkbox"${n === "disabled" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${k("check", "o-icon o-icon--check")}${k("minus", "o-icon o-icon--minus")}</span></span>${e || s ? `<span class="o-check__content">${e ? `<span class="o-check__label">${e}</span>` : ""}${s ? `<span class="o-check__desc">${s}</span>` : ""}</span>` : ""}`;
  const a = o.querySelector("input");
  return a.checked = t === !0, a.indeterminate = t === "indeterminate", n === "readonly" && a.addEventListener("click", (r) => r.preventDefault()), e || a.setAttribute("aria-label", "Select"), o;
}
let Ee = 0;
function pt({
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
  const c = `o-checkgroup-${++Ee}`, m = document.createElement("fieldset");
  m.className = `o-check-group o-check-group--${n}${o !== "default" ? ` o-check-group--${o}` : ""}`, a && m.setAttribute("aria-describedby", `${c}-help`), m.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-check-group__options"></div>${a ? `<span class="o-field__helper" id="${c}-help">${a}</span>` : ""}`;
  const d = m.querySelector(".o-check-group__options"), p = s.map((_) => typeof _ == "string" ? { label: _ } : _), h = new Set(t);
  return p.forEach((_) => {
    const E = ee({ label: _.label, description: _.description || "", checked: h.has(_.label), state: o }), b = E.querySelector("input");
    b.value = _.label, b.addEventListener("change", () => {
      b.checked ? h.add(_.label) : h.delete(_.label), i?.([...h]);
    }), d.append(E);
  }), r && m.setAttribute("aria-required", "true"), m;
}
let Le = 0;
function mt({ label: e = "Remarks", value: s = "", placeholder: t = "Write remarks", helper: n = "", state: o = "default", required: a = !1, optional: r = !1, maxLength: l = 0, rows: i = 3 } = {}) {
  const c = `o-textarea-${++Le}`, m = n ? `${c}-help` : "", d = document.createElement("div");
  d.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`, d.innerHTML = `<label class="o-field__label" for="${c}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${c}" rows="${i}" placeholder="${t}"${m ? ` aria-describedby="${m}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}></textarea></div>
    ${n || l ? `<div class="o-field__foot">${n ? `<span class="o-field__helper" id="${m}">${n}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const p = d.querySelector("textarea");
  p.value = s;
  const h = d.querySelector(".o-field__counter"), _ = () => {
    if (!h) return;
    const E = p.value.length;
    h.textContent = `${E}/${l}`, h.classList.toggle("is-over", E > l);
  };
  return p.addEventListener("input", _), _(), d;
}
let ke = 0;
function bt({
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
  const c = `o-radio-${++ke}`, m = document.createElement("fieldset");
  m.className = `o-radio-group o-radio-group--${n}${o !== "default" ? ` o-radio-group--${o}` : ""}`, a && m.setAttribute("aria-describedby", `${c}-help`);
  const d = s.map((p) => typeof p == "string" ? { label: p } : p);
  return m.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-radio-group__options">${d.map((p) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${c}" value="${p.label}"${p.label === t ? " checked" : ""}${o === "disabled" ? " disabled" : ""}${r ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${p.label}</span>${p.description ? `<span class="o-radio__desc">${p.description}</span>` : ""}</span></label>`).join("")}</div>
    ${a ? `<span class="o-field__helper" id="${c}-help">${a}</span>` : ""}`, m.querySelectorAll("input").forEach((p) => {
    o === "readonly" && (p.setAttribute("aria-readonly", "true"), p.addEventListener("click", (h) => h.preventDefault())), o === "error" && p.setAttribute("aria-invalid", "true"), p.addEventListener("change", () => i?.(p.value));
  }), r && m.setAttribute("aria-required", "true"), m;
}
function ht({ label: e = "Email on approval", description: s = "", checked: t = !1, state: n = "default", labelPosition: o = "right", onChange: a } = {}) {
  const r = document.createElement("label");
  r.className = `o-switch${o === "left" ? " o-switch--left" : ""}${n !== "default" ? ` o-switch--${n}` : ""}`, r.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${t ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${e}</span>${s ? `<span class="o-switch__desc">${s}</span>` : ""}</span>`;
  const l = r.querySelector("input");
  return n === "readonly" && l.addEventListener("click", (i) => i.preventDefault()), l.addEventListener("change", () => a?.(l.checked)), r;
}
let xe = 0;
const se = (e, s) => Number.isFinite(e) ? e.toLocaleString("en-IN", { minimumFractionDigits: s, maximumFractionDigits: s }) : "", Y = (e) => {
  const s = parseFloat(String(e).replace(/,/g, ""));
  return Number.isFinite(s) ? s : NaN;
};
function ft({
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
  required: m = !1,
  min: d,
  max: p
} = {}) {
  const h = `o-number-${++xe}`, _ = i ? `${h}-help` : "", E = document.createElement("div");
  E.className = `o-field o-number${c !== "default" ? ` o-field--${c}` : ""}`;
  const b = o.length ? `<span class="o-number__prefix"><select aria-label="Currency"${c === "readonly" || c === "disabled" ? " disabled" : ""}>${o.map((g) => `<option${g === a ? " selected" : ""}>${g}</option>`).join("")}</select>${k("chevronDown")}</span>` : "";
  E.innerHTML = `<label class="o-field__label" for="${h}">${e}${m ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${b}${!b && r ? `<span class="o-input__affix">${r}</span>` : ""}<input id="${h}" type="text" inputmode="decimal" autocomplete="off" placeholder="${t}"${_ ? ` aria-describedby="${_}"` : ""}${c === "error" ? ' aria-invalid="true"' : ""}${c === "readonly" ? " readonly" : ""}${c === "disabled" ? " disabled" : ""}${m ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${i ? `<span class="o-field__helper" id="${_}">${i}</span>` : ""}`;
  const u = E.querySelector("input");
  u.value = s === "" ? "" : se(Y(s), n), u.addEventListener("focus", () => {
    const g = u.value;
    if (/^-?[\d,]*\.?\d*$/.test(g.trim())) {
      const v = Y(g);
      Number.isFinite(v) && (u.value = String(v));
    }
  });
  const f = E.className, $ = i, A = (g) => {
    E.className = g ? `${f.replace(/ o-field--\w+/, "")} o-field--error` : f, g || c === "error" ? u.setAttribute("aria-invalid", "true") : u.removeAttribute("aria-invalid");
    let v = E.querySelector(".o-field__helper");
    const x = g ? "Enter a number, like 450000" : $;
    !v && x && (v = document.createElement("span"), v.className = "o-field__helper", v.id = `${h}-help`, E.append(v), u.setAttribute("aria-describedby", v.id)), v && (v.textContent = x, v.hidden = !x);
  };
  return u.addEventListener("blur", () => {
    const g = u.value.trim();
    let v = Y(g);
    const x = g !== "" && (!Number.isFinite(v) || !/^-?[\d,]*\.?\d*$/.test(g));
    A(x), !(g === "" || x) && (d !== void 0 && (v = Math.max(d, v)), p !== void 0 && (v = Math.min(p, v)), u.value = se(v, n));
  }), u.addEventListener("keydown", (g) => {
    if (g.key !== "ArrowUp" && g.key !== "ArrowDown") return;
    g.preventDefault();
    const v = (Number.isFinite(Y(u.value)) ? Y(u.value) : 0) + (g.key === "ArrowUp" ? 1 : -1);
    u.value = String(p !== void 0 ? Math.min(p, d !== void 0 ? Math.max(d, v) : v) : d !== void 0 ? Math.max(d, v) : v);
  }), E;
}
function R({ label: e = "Badge", variant: s = "subtle", tone: t = "neutral", size: n = "sm", dot: o = !1, iconName: a = "" } = {}) {
  const r = document.createElement("span");
  return r.className = `o-badge o-badge--${s} o-badge--${t}${n === "md" ? " o-badge--md" : ""}`, r.innerHTML = `${o ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${a ? k(a) : ""}<span>${e}</span>`, r;
}
function vt({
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
  const m = document.createElement(o ? "a" : "section");
  if (m.className = `o-card${n === "sm" ? " o-card--sm" : ""}${o ? " o-card--clickable" : ""}`, o && (m.href = a), m.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${e}</h3>${s ? `<p class="o-card__desc">${s}</p>` : ""}</div></div>`, r && !o) {
    const d = T({ label: "", variant: "ghost", startIcon: r });
    d.classList.add("o-btn--icon"), d.setAttribute("aria-label", l), d.querySelector("span")?.remove(), m.firstElementChild.append(d);
  }
  if (t) {
    const d = document.createElement("div");
    d.className = "o-card__content", typeof t == "string" ? d.innerHTML = t : d.append(t), m.append(d);
  }
  if ((i || c) && !o) {
    const d = document.createElement("div");
    d.className = "o-card__footer", c && d.append(T({ label: c, variant: "outline" })), i && d.append(T({ label: i })), m.append(d);
  }
  return m;
}
function $t({ value: e = "৳ 12,34,567", delta: s = "12%", trend: t = "up", good: n = !0, compare: o = "vs last month" } = {}) {
  const a = document.createElement("div");
  a.className = "o-stat", a.innerHTML = `<span class="o-stat__value">${e}</span><span class="o-stat__trend"></span>`;
  const r = a.querySelector(".o-stat__trend");
  return r.append(R({ label: `${t === "up" ? "▲" : "▼"} ${s}`, tone: n ? "success" : "error" })), r.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${o}</span>`), a;
}
function _t({ name: e = "Sajal Ahmed", src: s = "", size: t = "md" } = {}) {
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
function Ae({ keys: e = "Ctrl K", size: s = "md" } = {}) {
  const t = document.createElement("span");
  return t.className = "o-kbd-group", t.innerHTML = e.split(" ").map((n) => `<kbd class="o-kbd${s === "sm" ? " o-kbd--sm" : ""}">${n}</kbd>`).join(""), t;
}
function gt({ shape: e = "line", width: s = "" } = {}) {
  const t = document.createElement("span");
  return t.className = `o-skeleton o-skeleton--${e}`, t.setAttribute("aria-hidden", "true"), s && (t.style.width = typeof s == "number" ? `${s}px` : s), t;
}
function yt({ size: e = "sm", tone: s = "brand", label: t = "Loading" } = {}) {
  const n = document.createElement("span");
  return n.className = `o-spin o-spin--${e} o-spin--${s}`, n.setAttribute("role", "status"), n.setAttribute("aria-label", t), n;
}
const Me = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function Et({ type: e = "no-data", size: s = "sm", title: t = "No vouchers yet", description: n = "Vouchers you create will appear here.", actionLabel: o = "New voucher", actionIcon: a = "plus", linkLabel: r = "" } = {}) {
  const l = document.createElement("div");
  if (l.className = `o-empty o-empty--${s}${e === "error" ? " o-empty--error" : ""}`, l.innerHTML = `<span class="o-empty__media" aria-hidden="true">${k(Me[e])}</span><div><p class="o-empty__title">${t}</p>${n ? `<p class="o-empty__desc">${n}</p>` : ""}</div>`, o || r) {
    const i = document.createElement("div");
    i.className = "o-empty__actions", o && i.append(T({ label: o, variant: "outline", startIcon: a })), r && i.append(T({ label: r, variant: "link" })), l.append(i);
  }
  return l;
}
const we = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function Lt({
  items: e = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: s = 1,
  orientation: t = "horizontal",
  size: n = "md"
} = {}) {
  const o = document.createElement("dl");
  return o.className = `o-dl${t === "vertical" ? " o-dl--vertical" : ""}${n === "sm" ? " o-dl--sm" : ""}${s > 1 ? " o-dl--multi" : ""}`, o.style.setProperty("--dl-cols", s), e.forEach((a) => {
    const r = document.createElement("div");
    r.className = "o-dl__item", r.innerHTML = `<dt>${a.label}</dt><dd${a.type === "amount" ? ' class="o-dl__amount"' : ""}>${a.type === "link" ? `<a href="${a.href || "#"}">${a.value}</a>` : a.type === "badge" ? "" : a.value}</dd>`, a.type === "badge" && r.querySelector("dd").append(R({ label: a.value, tone: we[a.value] || "neutral" })), o.append(r);
  }), o;
}
let Se = 0;
function Ne({ text: e = "Edit voucher", shortcut: s = "", side: t = "top" } = {}) {
  const n = document.createElement("span");
  return n.className = "o-tooltip o-tooltip--static", n.dataset.side = t, n.innerHTML = `${e}${s ? `<span class="o-tooltip__shortcut">${s}</span>` : ""}`, n;
}
function kt(e, { text: s, shortcut: t = "", side: n = "top", delay: o = 300 } = {}) {
  const a = Ne({ text: s, shortcut: t, side: n });
  a.classList.remove("o-tooltip--static"), a.id = `o-tip-${++Se}`, a.setAttribute("role", "tooltip"), (e.getAttribute("aria-label") || "").trim().toLowerCase() !== String(s).trim().toLowerCase() && e.setAttribute("aria-describedby", a.id);
  let r;
  const l = () => {
    const d = e.getBoundingClientRect(), p = a.getBoundingClientRect(), h = window.scrollX, _ = window.scrollY, E = 8, b = {
      top: [d.top - p.height - E, d.left + d.width / 2 - p.width / 2],
      bottom: [d.bottom + E, d.left + d.width / 2 - p.width / 2],
      left: [d.top + d.height / 2 - p.height / 2, d.left - p.width - E],
      right: [d.top + d.height / 2 - p.height / 2, d.right + E]
    }[n];
    a.style.top = `${b[0] + _}px`, a.style.left = `${Math.max(4, b[1] + h)}px`;
  }, i = () => {
    clearTimeout(r), r = setTimeout(() => {
      document.body.append(a), l();
    }, o);
  }, c = () => {
    clearTimeout(r), a.remove();
  }, m = () => {
    clearTimeout(r), r = setTimeout(() => {
      document.activeElement !== e && a.remove();
    }, 120);
  };
  return a.addEventListener("mouseenter", () => clearTimeout(r)), a.addEventListener("mouseleave", m), e.addEventListener("mouseenter", i), e.addEventListener("mouseleave", m), e.addEventListener("focus", i), e.addEventListener("blur", c), e.addEventListener("keydown", (d) => {
    d.key === "Escape" && c();
  }), c;
}
function xt({ label: e = "Uploading voucher file", value: s = 50, state: t = "active", helper: n = "84 / 168 rows", size: o = "md" } = {}) {
  const a = document.createElement("div");
  a.className = `o-progress o-progress--${t}${o === "sm" ? " o-progress--sm" : ""}`;
  const r = Math.round(Math.min(100, Math.max(0, t === "success" ? 100 : s))), l = t === "success" ? k("checkCircle") : t === "error" ? k("alert") : t === "indeterminate" ? "" : `<span class="o-progress__value">${r}%</span>`;
  return a.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${e}</span>${l}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${e}"${t === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r}"`}><div class="o-progress__fill" style="width:${r}%"></div></div>
    ${n ? `<span class="o-progress__helper">${n}</span>` : ""}`, a;
}
const re = (e) => Number(e).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), qe = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function At({ columns: e, rows: s, selectable: t = !1, compact: n = !1, actions: o = !1, footer: a = !1, caption: r = "Journal vouchers" }) {
  let l = [...s], i = { key: null, dir: "asc" };
  const c = /* @__PURE__ */ new Set(), m = document.createElement("div");
  m.className = "o-table-wrap";
  const d = () => {
    const p = document.createElement("table");
    p.className = `o-table${n ? " o-table--compact" : ""}`;
    const h = i.key ? [...l].sort((b, u) => {
      const f = b[i.key], $ = u[i.key], A = typeof f == "number" ? f - $ : String(f).localeCompare(String($));
      return i.dir === "asc" ? A : -A;
    }) : l, _ = e.map((b) => {
      const u = b.type === "number" ? ' class="o-num"' : "";
      if (!b.sortable) return `<th scope="col"${u}>${b.label}</th>`;
      const f = i.key === b.key, $ = f ? i.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${u} aria-sort="${$}"><button type="button" class="o-sort" data-key="${b.key}" data-active="${f}">${b.label}${k(f ? i.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), E = (b, u) => {
      const f = u[b.key];
      return b.type === "number" ? `<td class="o-num">${re(f)}</td>` : b.type === "link" ? `<td><a href="#">${f}</a></td>` : b.type === "muted" ? `<td class="o-muted">${f}</td>` : b.type === "status" ? `<td data-badge="${f}"></td>` : `<td>${f}</td>`;
    };
    if (p.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${r}</caption>
      <thead><tr>${t ? '<th class="o-cell-check" data-all></th>' : ""}${_}${o ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${h.map((b, u) => `<tr data-i="${l.indexOf(b)}" aria-selected="${c.has(l.indexOf(b))}">${t ? '<td class="o-cell-check" data-check></td>' : ""}${e.map((f) => E(f, b)).join("")}${o ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${b[e[0].key]}">${k("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${b[e[0].key]}">${k("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${b[e[0].key]}">${k("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${a ? `<tfoot><tr>${t ? "<td></td>" : ""}${e.map((b, u) => b.type === "number" ? `<td class="o-num">${re(l.reduce((f, $) => f + $[b.key], 0))}</td>` : `<td>${u === 0 ? "Total" : ""}</td>`).join("")}${o ? "<td></td>" : ""}</tr></tfoot>` : ""}`, p.querySelectorAll("[data-badge]").forEach((b) => b.append(R({ label: b.dataset.badge, tone: qe[b.dataset.badge] || "neutral" }))), t) {
      const b = ee({ label: "", checked: c.size === 0 ? !1 : c.size === l.length ? !0 : "indeterminate" });
      b.querySelector("input").setAttribute("aria-label", "Select all rows"), b.querySelector("input").addEventListener("change", (u) => {
        l.forEach((f, $) => u.target.checked ? c.add($) : c.delete($)), d();
      }), p.querySelector("[data-all]").append(b), p.querySelectorAll("[data-check]").forEach((u) => {
        const f = Number(u.parentElement.dataset.i), $ = ee({ label: "", checked: c.has(f) });
        $.querySelector("input").setAttribute("aria-label", `Select ${l[f][e[0].key]}`), $.querySelector("input").addEventListener("change", (A) => {
          A.target.checked ? c.add(f) : c.delete(f), d();
        }), u.append($);
      });
    }
    p.querySelectorAll(".o-sort").forEach((b) => b.addEventListener("click", () => {
      const u = b.dataset.key;
      i = { key: u, dir: i.key === u && i.dir === "asc" ? "desc" : "asc" }, d(), m.querySelector(`.o-sort[data-key="${u}"]`).focus();
    })), m.replaceChildren(p);
  };
  return d(), m;
}
let Te = 0;
function Mt({ total: e = 42, page: s = 1, perPage: t = 10, perPageOptions: n = [10, 20, 50], noun: o = "bookings", onChange: a } = {}) {
  const r = document.createElement("nav");
  r.className = "o-pagination", r.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++Te}`;
  let i = { page: s, perPage: t };
  const c = () => {
    const m = Math.max(1, Math.ceil(e / i.perPage));
    i.page = Math.min(Math.max(1, i.page), m);
    const d = e ? (i.page - 1) * i.perPage + 1 : 0, p = Math.min(e, i.page * i.perPage);
    r.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${d}–${p} of ${e} ${o}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${n.map((h) => `<option${h === i.perPage ? " selected" : ""}>${h}</option>`).join("")}</select>${k("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${i.page} of ${m}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${i.page === 1 ? " disabled" : ""}>${k("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${i.page === m ? " disabled" : ""}>${k("chevronRight")}</button>
      </div>`, r.querySelector("select").addEventListener("change", (h) => {
      i = { page: 1, perPage: Number(h.target.value) }, c(), a?.(i), r.querySelector("select").focus();
    }), r.querySelectorAll("[data-dir]").forEach((h) => h.addEventListener("click", () => {
      i.page += Number(h.dataset.dir), c(), a?.(i);
      const _ = r.querySelector(`[data-dir="${h.dataset.dir}"]`);
      (_.disabled ? r.querySelector("[data-dir]:not([disabled])") : _)?.focus();
    }));
  };
  return c(), r;
}
const De = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function wt({
  tone: e = "info",
  title: s = "Bank statement imported",
  description: t = "42 entries matched, 3 need review.",
  showIcon: n = !0,
  actionLabel: o = "",
  closable: a = !0
} = {}) {
  const r = document.createElement("div");
  if (r.className = `o-alert o-alert--${e}`, r.setAttribute("role", e === "error" || e === "warning" ? "alert" : "status"), r.innerHTML = `${n ? `<span class="o-alert__icon">${k(De[e])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${s}</p>${t ? `<p class="o-alert__desc">${t}</p>` : ""}</div>`, o) {
    const l = document.createElement("div");
    l.className = "o-alert__actions", l.append(T({ label: o, variant: "outline" })), r.querySelector(".o-alert__content").append(l);
  }
  if (a) {
    const l = T({ label: "", variant: "ghost", startIcon: "x" });
    l.classList.add("o-btn--icon", "o-alert__close"), l.setAttribute("aria-label", "Close"), l.querySelector("span:not(.o-spinner)")?.remove(), l.addEventListener("click", () => r.remove()), r.append(l);
  }
  return r;
}
const le = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function Ce({ type: e = "success", title: s = "Voucher posted", description: t = "JV-0142 was posted to the general ledger.", actionLabel: n = "", onAction: o, onClose: a } = {}) {
  const r = document.createElement("div");
  r.className = `o-toast o-toast--${e}`, r.setAttribute("role", e === "error" ? "alert" : "status");
  const l = e === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : le[e] ? k(le[e]) : "";
  if (r.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${s}</p>${t ? `<p class="o-toast__desc">${t}</p>` : ""}</div>`, n) {
    const c = T({ label: n, variant: "outline" });
    c.classList.add("o-toast__action"), c.addEventListener("click", () => {
      o?.(), a?.();
    }), r.querySelector(".o-toast__content").append(c);
  }
  const i = T({ label: "", variant: "ghost", startIcon: "x" });
  return i.classList.add("o-btn--icon"), i.setAttribute("aria-label", "Close"), i.querySelector("span")?.remove(), i.addEventListener("click", () => a?.()), r.append(i), r;
}
function St({ duration: e, ...s } = {}) {
  e === void 0 && (e = s.type === "error" || s.actionLabel ? 0 : 5e3);
  let t = document.querySelector(".o-toaster");
  t || (t = document.createElement("section"), t.className = "o-toaster", t.setAttribute("aria-label", "Notifications"), document.body.append(t));
  let n;
  const o = () => {
    clearTimeout(n), a.classList.add("is-leaving"), setTimeout(() => a.remove(), 160);
  }, a = Ce({ ...s, onClose: o });
  t.append(a);
  const r = () => {
    s.type !== "loading" && e && (n = setTimeout(o, e));
  };
  return a.addEventListener("mouseenter", () => clearTimeout(n)), a.addEventListener("mouseleave", r), r(), o;
}
let He = 0;
const Pe = () => {
  const e = T({ label: "", variant: "ghost", startIcon: "x" });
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
  closable: m = !0,
  onPrimary: d,
  onClose: p,
  prefix: h = "o-dialog"
} = {}) {
  const _ = `${h}-${++He}`;
  e.setAttribute("aria-labelledby", `${_}-title`), n && e.setAttribute("aria-describedby", `${_}-desc`), e.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${s ? `<p class="o-dialog__label">${s}</p>` : ""}<h2 class="o-dialog__title" id="${_}-title">${t}</h2>${n ? `<p class="o-dialog__desc" id="${_}-desc">${n}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const E = e.querySelector(".o-dialog__body");
  if (typeof o == "string" ? E.innerHTML = o : o && E.append(o), o || E.remove(), m) {
    const b = Pe();
    b.addEventListener("click", () => p?.()), e.querySelector("header").append(b);
  }
  if (c) {
    const b = document.createElement("footer");
    b.className = "o-dialog__footer", l && b.append(T({ label: l, variant: "ghost" }));
    const u = document.createElement("span");
    if (u.className = "o-dialog__spacer", b.append(u), r) {
      const $ = T({ label: r, variant: "outline" });
      $.addEventListener("click", () => p?.()), b.append($);
    }
    const f = T({ label: a, variant: i ? "destructive" : "primary" });
    f.addEventListener("click", () => d?.()), b.append(f), e.append(b);
  }
  return e;
}
function de(e) {
  const s = e.querySelector('.o-dialog__body :is(input, select, textarea):not([disabled]):not([readonly]):not([type="hidden"])'), t = e.querySelector(".o-dialog__footer .o-btn:last-child"), n = t?.classList.contains("o-btn--destructive") ? e.querySelector(".o-dialog__footer .o-btn--outline") : null;
  (s || n || t || e).focus();
}
function ue(e, s, t) {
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
function Nt({ size: e = "md", ...s } = {}) {
  const t = document.createElement("div");
  return t.className = `o-dialog o-dialog--${e}`, t.setAttribute("role", "dialog"), V(t, s);
}
function qt({ size: e = "md", onPrimary: s, onClose: t, ...n } = {}) {
  const o = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-dialog--${e}`;
  const r = () => {
    a.close();
  };
  return a.addEventListener("close", () => {
    a.remove(), t?.(), o?.focus?.();
  }), V(a, { ...n, onClose: r, onPrimary: ue(a, s, r) }), document.body.append(a), a.showModal(), de(a), r;
}
const Ie = { destructive: "trash", warning: "triangle", info: "info" }, pe = (e, s) => (e.classList.add("o-alert-dialog", `o-alert-dialog--${s}`), e.querySelector(".o-dialog__header").insertAdjacentHTML("afterbegin", `<span class="o-alert-dialog__icon" aria-hidden="true">${k(Ie[s])}</span>`), e);
function Tt({ tone: e = "destructive", title: s = "Delete JV-0142?", description: t = "This removes the voucher and its 3 lines. You can't undo this.", actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  const a = document.createElement("div");
  return a.className = "o-dialog", a.setAttribute("role", "alertdialog"), V(a, { title: s, description: t, primaryLabel: n, cancelLabel: o, destructive: e === "destructive", closable: !1 }), pe(a, e);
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
    }), pe(l, e), l.addEventListener("close", () => {
      l.remove(), r?.focus?.(), a(i);
    }), document.body.append(l), l.showModal(), l.querySelector(".o-dialog__footer .o-btn--outline")?.focus();
  });
}
function Fe({ items: e = [{ label: "Edit", icon: "pencil" }, { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" }, { label: "Export PDF", icon: "download" }, { divider: !0 }, { label: "Delete", icon: "trash", destructive: !0 }], label: s = "Actions" } = {}) {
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
      const a = Ae({ keys: n.shortcut, size: "sm" });
      o.append(a);
    }
    o._onSelect = n.onSelect, t.append(o);
  }), t;
}
function Ct(e, s = {}) {
  e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", "false");
  let t = null;
  const n = () => [...t.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')], o = (l = !0) => {
    t && (t.remove(), t = null, e.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", a, !0), l && e.focus());
  }, a = (l) => {
    t && !t.contains(l.target) && !e.contains(l.target) && o(!1);
  }, r = (l = !0) => {
    t = Fe(s), t.classList.add("o-menu--floating"), document.body.append(t);
    const i = e.getBoundingClientRect();
    t.style.top = `${i.bottom + window.scrollY + 4}px`, t.style.left = `${Math.min(i.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - t.offsetWidth - 8)}px`, e.setAttribute("aria-expanded", "true");
    const c = n();
    (l ? c[0] : c.at(-1))?.focus(), t.addEventListener("keydown", (m) => {
      const d = n(), p = d.indexOf(document.activeElement);
      m.key === "ArrowDown" && (m.preventDefault(), d[(p + 1) % d.length].focus()), m.key === "ArrowUp" && (m.preventDefault(), d[(p - 1 + d.length) % d.length].focus()), m.key === "Home" && (m.preventDefault(), d[0].focus()), m.key === "End" && (m.preventDefault(), d.at(-1).focus()), (m.key === "Escape" || m.key === "Tab") && (m.preventDefault(), o()), (m.key === "Enter" || m.key === " ") && (m.preventDefault(), document.activeElement.click());
    }), t.addEventListener("click", (m) => {
      const d = m.target.closest(".o-menu__item");
      if (!d || d.getAttribute("aria-disabled") === "true") return;
      const p = d._onSelect;
      o(), p?.();
    }), setTimeout(() => document.addEventListener("pointerdown", a, !0));
  };
  return e.addEventListener("click", () => t ? o() : r()), e.addEventListener("keydown", (l) => {
    l.key === "ArrowDown" && (l.preventDefault(), t || r(!0)), l.key === "ArrowUp" && (l.preventDefault(), t || r(!1));
  }), { close: o };
}
let je = 0;
function Be({
  options: e = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging"],
  selection: s = "single",
  selected: t = ["Theta Dye Works"],
  addNewLabel: n = "",
  emptyText: o = "No matches",
  label: a = "Options",
  onChange: r
} = {}) {
  const l = `o-opts-${++je}`, i = document.createElement("ul");
  i.className = "o-options", i.id = l, i.setAttribute("role", "listbox"), i.setAttribute("aria-label", a), s === "multiple" && i.setAttribute("aria-multiselectable", "true");
  let c = new Set(t);
  const m = e.map((p) => typeof p == "string" ? { label: p, value: p } : { value: p.label, ...p }), d = () => {
    if (i.innerHTML = "", m.length || (i.innerHTML = `<li class="o-options__empty" role="presentation">${o}</li>`), m.forEach((p, h) => {
      const _ = document.createElement("li");
      _.className = "o-option", _.id = `${l}-${h}`, _.setAttribute("role", "option"), _.setAttribute("aria-selected", String(c.has(p.value))), p.disabled && _.setAttribute("aria-disabled", "true"), _.innerHTML = `<span class="o-menu__label">${p.label}</span>${k("check", "o-icon o-option__check")}`, _.addEventListener("mousedown", (E) => E.preventDefault()), _.addEventListener("click", () => {
        p.disabled || (s === "multiple" ? c.has(p.value) ? c.delete(p.value) : c.add(p.value) : c = /* @__PURE__ */ new Set([p.value]), d(), r?.(s === "multiple" ? [...c] : p.value));
      }), i.append(_);
    }), n) {
      const p = document.createElement("li");
      p.className = "o-option o-option--add", p.setAttribute("role", "option"), p.setAttribute("aria-selected", "false"), p.innerHTML = `${k("plus")}<span class="o-menu__label">${n}</span>`, i.append(p);
    }
  };
  return i.setOptions = (p) => {
    m.splice(0, m.length, ...p.map((h) => typeof h == "string" ? { label: h, value: h } : { value: h.label, ...h })), d();
  }, i.setSelected = (p) => {
    c = new Set(p), d();
  }, d(), i;
}
function Ht({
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
const Re = { created: "plus", updated: "pencil", approved: "check", rejected: "x" };
function Pt({
  items: e = [{ type: "approved", title: "Rahim approved the booking", meta: "Approval 1 of 3 · Today, 10:42" }, { type: "updated", title: "Sajal updated the booking · Rev. 1", meta: "Finish qty 10.76 → 12.00 kg · Yesterday, 16:05" }, { type: "rejected", title: "Karim rejected the booking", meta: "Reason: quantity mismatch · Yesterday, 11:20" }, { type: "created", title: "Sajal created the booking", meta: "08 Jul 2024, 09:15" }],
  label: s = "History"
} = {}) {
  const t = document.createElement("ol");
  return t.className = "o-timeline", t.setAttribute("aria-label", s), t.innerHTML = e.map((n) => `<li class="o-tl-item o-tl-item--${n.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${k(Re[n.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${n.title}</span>${n.meta ? `<span class="o-tl-item__meta">${n.meta}</span>` : ""}</div></li>`).join(""), t;
}
function It({ title: e = "Bank details", description: s = "Payments are made from this account.", fields: t = [], columns: n = 1 } = {}) {
  const o = document.createElement("fieldset");
  o.className = "o-fieldset", o.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${e}</span>${s ? `<span class="o-fieldset__desc">${s}</span>` : ""}</legend><div class="o-fieldset__content"></div>`;
  const a = o.querySelector(".o-fieldset__content");
  return a.style.setProperty("--fs-cols", n), t.forEach((r) => a.append(r)), o;
}
function me(e, s, t) {
  if (!s && !t) return e;
  const n = T({ label: "", variant: "ghost", startIcon: "chevronLeft" });
  return n.classList.add("o-btn--icon", "o-sheet__back"), n.setAttribute("aria-label", t || "Back"), n.querySelector("span:not(.o-icon)")?.remove(), n.addEventListener("click", () => s?.()), e.querySelector(".o-dialog__header").prepend(n), e;
}
function Ft({ size: e = "md", onBack: s, backLabel: t = "", ...n } = {}) {
  const o = document.createElement("div");
  return o.className = `o-dialog o-sheet o-dialog--${e}`, o.setAttribute("role", "dialog"), me(V(o, { prefix: "o-sheet", ...n }), s, t);
}
function jt({ size: e = "md", onPrimary: s, onClose: t, onBack: n, backLabel: o = "", ...a } = {}) {
  const r = document.activeElement, l = document.createElement("dialog");
  l.className = `o-dialog o-sheet o-dialog--${e}`;
  const i = () => l.close();
  return l.addEventListener("close", () => {
    l.remove(), t?.(), r?.focus?.();
  }), V(l, { prefix: "o-sheet", ...a, onClose: i, onPrimary: ue(l, s, i) }), me(l, n, o), document.body.append(l), l.showModal(), de(l), i;
}
const G = (e) => String(e).replace(/[&<>"]/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[s]);
function Ve({ items: e = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const s = document.createElement("nav");
  s.className = "o-breadcrumb", s.setAttribute("aria-label", "Breadcrumb");
  const t = e.map((n) => typeof n == "string" ? { label: n, href: "#" } : { href: "#", ...n });
  return s.innerHTML = `<ol>${t.map((n, o) => o < t.length - 1 ? `<li><a href="${G(n.href)}">${G(n.label)}</a>${k("chevronRight")}</li>` : `<li><span aria-current="page">${G(n.label)}</span></li>`).join("")}</ol>`, s;
}
function Ue({ tabs: e = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: s = 0, onChange: t, label: n = "Sections" } = {}) {
  const o = document.createElement("div");
  o.className = "o-tabs", o.setAttribute("role", "tablist"), o.setAttribute("aria-label", n);
  const a = (r, l) => {
    o.querySelectorAll(".o-tab").forEach((i, c) => {
      i.setAttribute("aria-selected", String(r === c)), i.tabIndex = r === c ? 0 : -1, r === c && (l && i.focus(), i.scrollIntoView({ block: "nearest", inline: "nearest" }));
    }), t?.(r);
  };
  return e.forEach((r, l) => {
    const i = document.createElement("button");
    i.type = "button", i.className = "o-tab", i.setAttribute("role", "tab"), i.textContent = r.label, r.count !== void 0 && i.append(R({ label: String(r.count), tone: "neutral" })), i.addEventListener("click", () => a(l)), i.addEventListener("keydown", (c) => {
      const m = e.length;
      c.key === "ArrowRight" && (c.preventDefault(), a((l + 1) % m, !0)), c.key === "ArrowLeft" && (c.preventDefault(), a((l - 1 + m) % m, !0)), c.key === "Home" && (c.preventDefault(), a(0, !0)), c.key === "End" && (c.preventDefault(), a(m - 1, !0));
    }), o.append(i);
  }), o.querySelectorAll(".o-tab").forEach((r, l) => {
    r.setAttribute("aria-selected", String(l === s)), r.tabIndex = l === s ? 0 : -1;
  }), o;
}
function Bt({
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
  const m = document.createElement("header");
  m.className = `o-page-header${c ? "" : " o-page-header--no-tabs"}`, e?.length && m.append(Ve({ items: e }));
  const d = document.createElement("div");
  d.className = "o-page-header__row", d.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${s}</h1></div><div class="o-page-header__actions"></div>`, t && d.firstElementChild.append(R({ label: t, tone: n, size: "md" }));
  const p = d.lastElementChild;
  if (i) {
    const h = T({ label: "", variant: "outline", startIcon: "more" });
    h.classList.add("o-btn--icon"), h.setAttribute("aria-label", "More actions"), h.querySelector("span")?.remove(), p.append(h);
  }
  if (a && p.append(T({ label: a, variant: "outline" })), r && p.append(T({ label: r, startIcon: l })), m.append(d), o) {
    const h = document.createElement("p");
    h.className = "o-page-header__meta", h.textContent = o, m.append(h);
  }
  return c && m.append(Ue(Array.isArray(c) ? { tabs: c } : {})), m;
}
const Ye = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], ze = [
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
function Rt({ brand: e = "Kestrel", product: s = "ERP", modules: t = Ye, activeModule: n = 1, title: o = "Accounts & Finance", nav: a = ze, collapsed: r = !1, search: l = !0, onToggle: i } = {}) {
  const c = document.createElement("aside");
  c.className = "o-sidebar", c.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${e[0]}</span><span class="o-sidebar__name">${e} <span>${s}</span></span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${t.map(([u, f], $) => `<button type="button" class="o-rail-item"${$ === n ? ' aria-current="true"' : ""}>${k(u)}<span>${f}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${o}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${o}</h2></div><div data-search></div><div data-nav></div></nav></div>`;
  const m = T({ label: "", variant: "ghost", startIcon: "panel" });
  m.classList.add("o-btn--icon"), m.setAttribute("aria-label", "Collapse sidebar"), m.querySelector("span")?.remove(), c.querySelector(".o-sidebar__head").append(m);
  const d = T({ label: "", variant: "ghost", startIcon: "panel" });
  d.classList.add("o-btn--icon", "o-sidebar__expand"), d.setAttribute("aria-label", "Expand sidebar"), d.querySelector("span")?.remove(), c.querySelector(".o-sidebar__rail").append(d);
  const p = c.querySelector(".o-sidebar__panel");
  p.id = p.id || `o-panel-${Math.random().toString(36).slice(2, 8)}`, [m, d].forEach((u) => u.setAttribute("aria-controls", p.id));
  const h = (u, f) => {
    c.classList.toggle("o-sidebar--collapsed", u), p.hidden = u, m.setAttribute("aria-expanded", String(!u)), d.setAttribute("aria-expanded", String(!u)), f && (u ? d : m).focus(), i?.(u);
  };
  m.addEventListener("click", () => h(!0, !0)), d.addEventListener("click", () => h(!1, !0)), c.setCollapsed = (u) => h(u, !1), h(r, !1);
  const _ = c.querySelector("[data-nav]");
  let E = _;
  const b = [];
  if (a.forEach((u, f) => {
    if (u.group) {
      const g = u.open !== !1, v = document.createElement("button");
      v.type = "button", v.className = "o-sidebar__group", v.setAttribute("aria-expanded", String(g)), v.setAttribute("aria-controls", `o-group-${f}`), v.innerHTML = `<span>${u.group}</span>${k("chevronDown")}`;
      const x = document.createElement("div");
      x.className = "o-sidebar__section", x.id = `o-group-${f}`, x.hidden = !g, v.addEventListener("click", () => {
        const y = v.getAttribute("aria-expanded") !== "true";
        v.setAttribute("aria-expanded", String(y)), x.hidden = !y;
      }), _.append(v, x), E = x, b.push([v, x]);
      return;
    }
    if (!u.items) {
      const g = document.createElement("a");
      g.href = "#", g.className = "o-side-item", g.innerHTML = `<span>${u.label}</span>`, u.current && g.setAttribute("aria-current", "page"), E.append(g);
      return;
    }
    const $ = document.createElement("button");
    $.type = "button", $.className = "o-side-item", $.setAttribute("aria-expanded", String(!!u.open)), $.setAttribute("aria-controls", `o-tree-${f}`), $.innerHTML = `<span>${u.label}</span>${k("chevronDown")}`;
    const A = document.createElement("ul");
    A.className = "o-side-tree", A.id = `o-tree-${f}`, A.hidden = !u.open, u.items.forEach((g) => {
      const v = document.createElement("li");
      v.innerHTML = `<a href="#" class="o-side-sub"${g.current ? ' aria-current="page"' : ""}><span>${g.label}</span></a>`, g.count && v.querySelector("span").append(R({ label: String(g.count), tone: "neutral" })), A.append(v);
    }), $.addEventListener("click", () => {
      const g = $.getAttribute("aria-expanded") !== "true";
      $.setAttribute("aria-expanded", String(g)), A.hidden = !g;
    }), E.append($, A);
  }), l) {
    const u = ge({ label: "Search menu", placeholder: "Search menu", leadingIcon: "search", type: "search" });
    u.classList.add("o-sidebar__search"), u.querySelector("label").classList.add("o-visually-hidden"), c.querySelector("[data-search]").replaceWith(u);
    const $ = u.querySelector("input"), A = /* @__PURE__ */ new Map(), g = document.createElement("p");
    g.className = "o-sidebar__empty", g.hidden = !0, _.append(g), $.addEventListener("input", () => {
      const v = $.value.trim().toLowerCase(), x = [..._.querySelectorAll("[aria-expanded]")];
      v && !A.size && x.forEach((M) => A.set(M, M.getAttribute("aria-expanded")));
      const y = (M, L) => {
        M.style.display = L ? "" : "none";
      };
      let q = 0;
      _.querySelectorAll(".o-side-item").forEach((M) => {
        const L = M.tagName === "BUTTON" ? M.nextElementSibling : null, N = L ? [...L.querySelectorAll("li")] : [], w = !v || M.textContent.toLowerCase().includes(v);
        let S = !1;
        N.forEach((H) => {
          const P = !v || w || H.textContent.toLowerCase().includes(v);
          y(H, P), P && v && (S = !0);
        });
        const C = w || S;
        y(M, C), L && y(L, C), v && C && (q++, L && S && (M.setAttribute("aria-expanded", "true"), L.hidden = !1));
      }), b.forEach(([M, L]) => {
        const N = [...L.querySelectorAll(".o-side-item")].some((w) => w.style.display !== "none");
        y(M, !v || N), v && N && (M.setAttribute("aria-expanded", "true"), L.hidden = !1);
      }), !v && A.size && (A.forEach((M, L) => {
        L.setAttribute("aria-expanded", M);
        const N = document.getElementById(L.getAttribute("aria-controls"));
        N && (N.hidden = M !== "true");
      }), A.clear()), g.hidden = !v || q > 0, g.textContent = `No menu items match “${$.value.trim()}”`;
    });
  }
  return c.querySelectorAll(".o-rail-item").forEach((u) => u.addEventListener("click", () => {
    c.querySelectorAll(".o-rail-item").forEach((f) => f.removeAttribute("aria-current")), u.setAttribute("aria-current", "true");
  })), c;
}
function Vt({ placeholder: e = "Search vouchers, ledgers, parties…", notifications: s = 12, name: t = "Sajal Ahmed", role: n = "Accountant" } = {}) {
  const o = document.createElement("header");
  o.className = "o-header";
  const a = t.split(" ").map((c) => c[0]).join("").slice(0, 2).toUpperCase();
  o.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${k("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${e}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${a}</span><span class="o-user__text"><span class="o-user__name">${t}</span><span class="o-user__role">${n}</span></span>${k("chevronDown")}</button></div>`;
  const r = T({ label: "", variant: "ghost", startIcon: "bell" });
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
let Oe = 0;
function Ut({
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
  const m = `o-combo-${++Oe}`, d = document.createElement("div");
  d.className = `o-field o-combobox${a !== "default" ? ` o-field--${a}` : ""}`;
  const p = a === "disabled" || a === "readonly";
  d.innerHTML = `<label class="o-field__label" for="${m}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input o-combobox__control"><input id="${m}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="${n}" value="${t}"${a === "disabled" ? " disabled" : ""}${a === "readonly" ? " readonly" : ""}${a === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-combobox__toggle" tabindex="-1" aria-label="Show options"${p ? " disabled" : ""}>${k("chevronDown")}</button></div>
    ${o ? `<span class="o-field__helper">${o}</span>` : ""}`;
  const h = d.querySelector("input"), _ = d.querySelector(".o-combobox__control");
  let E = t, b = -1;
  const u = Be({ options: s, selected: t ? [t] : [], label: e, addNewLabel: "", onChange: (y) => x(y) });
  u.classList.add("o-options--floating", "o-combobox__list"), u.hidden = !0, h.setAttribute("aria-controls", u.id), d.append(u);
  const f = () => [...u.querySelectorAll(".o-option")], $ = (y) => {
    const q = f();
    q.forEach((M) => M.classList.remove("is-active")), b = q.length ? (y + q.length) % q.length : -1, b >= 0 && (q[b].classList.add("is-active"), h.setAttribute("aria-activedescendant", q[b].id || ""), q[b].scrollIntoView({ block: "nearest" }));
  }, A = () => {
    const y = h.value.trim().toLowerCase(), q = s.filter((M) => M.toLowerCase().includes(y));
    if (u.setOptions(q), u.setSelected(E ? [E] : []), l && y && !s.some((M) => M.toLowerCase() === y)) {
      const M = document.createElement("li");
      M.className = "o-option o-option--add", M.id = `${u.id}-add`, M.setAttribute("role", "option"), M.setAttribute("aria-selected", "false"), M.innerHTML = `${k("plus")}<span class="o-menu__label">${l.replace("{query}", h.value.trim())}</span>`, M.addEventListener("mousedown", (L) => L.preventDefault()), M.addEventListener("click", () => {
        const L = h.value.trim();
        v(), c?.(L);
      }), u.append(M);
    }
    !q.length && !u.querySelector(".o-option--add") && (u.innerHTML = `<li class="o-options__empty" role="presentation">No matches for “${h.value.trim()}”</li>`), $(q.indexOf(E) >= 0 ? q.indexOf(E) : 0);
  }, g = () => {
    p || !u.hidden || (u.hidden = !1, h.setAttribute("aria-expanded", "true"), d.classList.add("is-open"), A());
  }, v = () => {
    u.hidden = !0, h.setAttribute("aria-expanded", "false"), h.removeAttribute("aria-activedescendant"), d.classList.remove("is-open");
  };
  function x(y) {
    E = y, h.value = y, v(), i?.(y);
  }
  return h.addEventListener("focus", g), h.addEventListener("click", g), h.addEventListener("input", () => {
    g(), A();
  }), h.addEventListener("blur", () => {
    v(), s.includes(h.value) || (h.value = E);
  }), h.addEventListener("keydown", (y) => {
    y.key === "ArrowDown" ? (y.preventDefault(), u.hidden ? g() : $(b + 1)) : y.key === "ArrowUp" ? (y.preventDefault(), $(b - 1)) : y.key === "Enter" && !u.hidden && b >= 0 ? (y.preventDefault(), f()[b].click()) : y.key === "Escape" && (v(), h.value = E);
  }), d.querySelector(".o-combobox__toggle").addEventListener("mousedown", (y) => {
    y.preventDefault(), u.hidden ? (h.focus(), g()) : v();
  }), _.addEventListener("mousedown", (y) => {
    y.target === _ && (y.preventDefault(), h.focus());
  }), d;
}
let We = 0;
const X = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], Je = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], I = (e, s) => e && s && e.toDateString() === s.toDateString(), B = (e) => e ? `${String(e.getDate()).padStart(2, "0")}/${String(e.getMonth() + 1).padStart(2, "0")}/${e.getFullYear()}` : "", Ke = (e) => {
  const s = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());
  if (!s) return null;
  const t = new Date(+s[3], +s[2] - 1, +s[1]);
  return t.getMonth() === +s[2] - 1 ? t : null;
};
function Ze({ type: e = "single", value: s = null, month: t = null, min: n = null, max: o = null, today: a = /* @__PURE__ */ new Date(), showFooter: r = !0, onChange: l } = {}) {
  const i = document.createElement("div");
  i.className = "o-calendar";
  let c = e === "range" ? s || [null, null] : s;
  const m = t || (e === "range" ? c[0] : c) || a;
  let d = new Date(m.getFullYear(), m.getMonth(), 1), p = (e === "range" ? c[0] : c) || a;
  const h = (b) => n && b < new Date(n.toDateString()) || o && b > o, _ = (b) => {
    const u = d.getFullYear(), f = d.getMonth(), $ = new Date(u, f, 1 - new Date(u, f, 1).getDay()), A = Array.from({ length: 42 }, (x, y) => new Date($.getFullYear(), $.getMonth(), $.getDate() + y)), [g, v] = e === "range" ? c : [c, null];
    i.innerHTML = `<div class="o-calendar__body"><div class="o-calendar__head">
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="-1" aria-label="Previous month">${k("chevronLeft")}</button>
      <span class="o-calendar__title" aria-live="polite">${X[f]} ${u}</span>
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="1" aria-label="Next month">${k("chevronRight")}</button></div>
      <table class="o-calendar__grid" role="grid" aria-label="${X[f]} ${u}"><thead><tr>${Je.map((x) => `<th scope="col" abbr="${x}">${x}</th>`).join("")}</tr></thead><tbody>
      ${[0, 1, 2, 3, 4, 5].map((x) => `<tr>${A.slice(x * 7, x * 7 + 7).map((y) => {
      const q = I(y, g) || I(y, v), M = g && v && y > g && y < v, L = ["o-calendar__day", y.getMonth() !== f && "is-outside", q && "is-selected", M && "is-in-range", I(y, g) && v && "is-range-start", I(y, v) && "is-range-end", I(y, a) && "is-today"].filter(Boolean).join(" ");
      return `<td role="gridcell" class="${M || v && (I(y, g) || I(y, v)) ? "o-calendar__cell--range" : ""}${I(y, g) && v ? " is-start" : ""}${I(y, v) ? " is-end" : ""}"><button type="button" class="${L}" data-date="${y.toISOString()}" tabindex="${I(y, p) ? 0 : -1}" aria-pressed="${q}"${h(y) ? " disabled" : ""} aria-label="${y.getDate()} ${X[y.getMonth()]} ${y.getFullYear()}">${y.getDate()}</button></td>`;
    }).join("")}</tr>`).join("")}</tbody></table></div>
      ${r ? '<div class="o-calendar__footer"><button type="button" class="o-btn o-btn--ghost" data-act="today">Today</button><button type="button" class="o-btn o-btn--ghost" data-act="clear">Clear</button></div>' : ""}`, b && i.querySelector('.o-calendar__day[tabindex="0"]')?.focus();
  }, E = (b) => {
    if (e === "range") {
      const [u, f] = c;
      c = !u || f || b < u ? [b, null] : [u, b];
    } else c = b;
    p = b, _(!0), l?.(c);
  };
  return i.addEventListener("click", (b) => {
    const u = b.target.closest("[data-nav]"), f = b.target.closest(".o-calendar__day"), $ = b.target.closest("[data-act]");
    u ? (d = new Date(d.getFullYear(), d.getMonth() + +u.dataset.nav, 1), _()) : f ? E(new Date(f.dataset.date)) : $?.dataset.act === "today" ? (d = new Date(a.getFullYear(), a.getMonth(), 1), E(new Date(a.toDateString()))) : $?.dataset.act === "clear" && (c = e === "range" ? [null, null] : null, _(), l?.(c));
  }), i.addEventListener("keydown", (b) => {
    if (!b.target.classList.contains("o-calendar__day")) return;
    const u = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[b.key];
    if (!u && b.key !== "PageUp" && b.key !== "PageDown") return;
    b.preventDefault();
    const f = new Date(b.target.dataset.date);
    p = u ? new Date(f.getFullYear(), f.getMonth(), f.getDate() + u) : new Date(f.getFullYear(), f.getMonth() + (b.key === "PageUp" ? -1 : 1), f.getDate()), d = new Date(p.getFullYear(), p.getMonth(), 1), _(!0);
  }), i.setValue = (b) => {
    c = b, _();
  }, _(), i;
}
function Yt({ label: e = "Date", value: s = null, placeholder: t = "DD/MM/YYYY", helper: n = "", state: o = "default", required: a = !1, min: r = null, max: l = null, today: i, onChange: c } = {}) {
  const m = `o-date-${++We}`, d = document.createElement("div");
  d.className = `o-field o-date-picker${o !== "default" ? ` o-field--${o}` : ""}`;
  const p = o === "disabled" || o === "readonly";
  d.innerHTML = `<label class="o-field__label" for="${m}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input"><input id="${m}" inputmode="numeric" placeholder="${t}" value="${B(s)}"${o === "disabled" ? " disabled" : ""}${o === "readonly" ? " readonly" : ""}${o === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-date-picker__toggle" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false"${p ? " disabled" : ""}>${k("calendar")}</button></div>
    <span class="o-field__helper"${n ? "" : " hidden"}>${n}</span>`;
  const h = d.querySelector("input"), _ = d.querySelector(".o-date-picker__toggle"), E = d.querySelector(".o-field__helper");
  let b = s;
  const u = document.createElement("div");
  u.className = "o-date-picker__popover", u.setAttribute("role", "dialog"), u.setAttribute("aria-label", `Choose ${e.toLowerCase()}`), u.hidden = !0;
  const f = Ze({ value: b, min: r, max: l, today: i, onChange: (x) => {
    $(x), x && (g(), h.focus());
  } });
  u.append(f), d.append(u);
  const $ = (x) => {
    b = x, h.value = B(x), c?.(x);
  }, A = () => {
    u.hidden = !1, _.setAttribute("aria-expanded", "true"), f.setValue(b), (f.querySelector(".o-calendar__day.is-selected") || f.querySelector('.o-calendar__day[tabindex="0"]'))?.focus();
  }, g = () => {
    u.hidden = !0, _.setAttribute("aria-expanded", "false");
  };
  _.addEventListener("click", () => u.hidden ? A() : g()), u.addEventListener("keydown", (x) => {
    x.key === "Escape" && (g(), _.focus());
  }), document.addEventListener("mousedown", (x) => {
    !u.hidden && !d.contains(x.target) && g();
  });
  const v = () => r && l ? `Pick a date between ${B(r)} and ${B(l)}` : r ? `Pick a date on or after ${B(r)}` : `Pick a date on or before ${B(l)}`;
  return h.addEventListener("blur", () => {
    if (!h.value.trim()) {
      $(null);
      return;
    }
    const x = Ke(h.value), y = !x || r && x < r || l && x > l;
    d.classList.toggle("o-field--error", !!y), h.toggleAttribute("aria-invalid", !!y), E.hidden = !y && !n, E.textContent = y ? x ? v() : "Use DD/MM/YYYY, for example 05/11/2026" : n, y || $(x);
  }), d;
}
let Ge = 0;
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
function zt({ label: e = "Attachments", helper: s = "PDF, JPG, PNG, XLSX up to 10 MB each", accept: t = ".pdf,.jpg,.jpeg,.png,.xlsx", maxBytes: n = 10485760, multiple: o = !0, state: a = "default", error: r = "", files: l = [], onFiles: i } = {}) {
  const c = `o-upload-${++Ge}`, m = document.createElement("div");
  m.className = "o-file-upload", m.innerHTML = `${e ? `<span class="o-field__label" id="${c}-label">${e}</span>` : ""}
    <label class="o-drop-zone o-drop-zone--${a}" for="${c}">
      <input id="${c}" type="file" class="o-drop-zone__input" accept="${t}"${o ? " multiple" : ""}${a === "disabled" ? " disabled" : ""}${e ? ` aria-labelledby="${c}-label ${c}-text"` : ""} aria-describedby="${c}-help">
      ${k("upload", "o-icon o-drop-zone__icon")}
      <span class="o-drop-zone__title" id="${c}-text">Drag files here or <span class="o-drop-zone__link">browse</span></span>
      <span class="o-drop-zone__helper" id="${c}-help">${a === "error" && r ? r : s}</span>
    </label><ul class="o-file-upload__list" aria-label="Uploaded files"></ul>`;
  const d = m.querySelector(".o-drop-zone"), p = m.querySelector("input"), h = m.querySelector("ul");
  l.forEach((E) => h.append(W(E)));
  const _ = (E) => {
    const b = t.split(",").map((u) => u.trim().toLowerCase());
    [...E].forEach((u) => {
      const f = `.${u.name.split(".").pop().toLowerCase()}`;
      b.includes(f) ? u.size > n ? h.append(W({ name: u.name, bytes: u.size, state: "error", retry: !1, error: `Larger than ${J(n)}` })) : h.append(W({ name: u.name, bytes: u.size, state: "uploaded" })) : h.append(W({ name: u.name, bytes: u.size, state: "error", retry: !1, error: `${f.toUpperCase().slice(1)} files aren't allowed` }));
    }), i?.([...E]);
  };
  return p.addEventListener("change", () => {
    _(p.files), p.value = "";
  }), ["dragenter", "dragover"].forEach((E) => d.addEventListener(E, (b) => {
    a !== "disabled" && (b.preventDefault(), d.classList.add("is-dragging"));
  })), ["dragleave", "drop"].forEach((E) => d.addEventListener(E, () => d.classList.remove("is-dragging"))), d.addEventListener("drop", (E) => {
    a !== "disabled" && (E.preventDefault(), _(E.dataTransfer.files));
  }), m;
}
function ie({ size: e = "md", type: s = "image", src: t = "", alt: n = "Fabric swatch", count: o = 3, selected: a = !1, onClick: r } = {}) {
  const l = document.createElement(r ? "button" : "span");
  return l.className = `o-thumb o-thumb--${e} o-thumb--${s}${a ? " is-selected" : ""}`, r && (l.type = "button", l.addEventListener("click", r), l.setAttribute("aria-pressed", String(a))), s === "image" ? l.innerHTML = `<img src="${t}" alt="${n}" loading="lazy">` : s === "count" ? (l.innerHTML = `<span>+${o}</span>`, l.setAttribute("aria-label", `${o} more images`)) : (l.innerHTML = k("image"), l.setAttribute("aria-label", "No image"), r || l.setAttribute("role", "img")), l;
}
function Ot({ images: e = [], max: s = 4, size: t = "md", onOpen: n } = {}) {
  const o = document.createElement("div");
  return o.className = "o-thumb-group", e.slice(0, s).forEach((a, r) => o.append(ie({ size: t, src: a.src, alt: a.alt, onClick: n ? () => n(r) : void 0 }))), e.length > s && o.append(ie({ size: t, type: "count", count: e.length - s, onClick: n ? () => n(s) : void 0 })), o;
}
const Xe = "http://www.w3.org/2000/svg", j = (e) => `var(--chart-${e % 5 + 1})`, O = (e) => `৳ ${Math.round(e).toLocaleString("en-IN")}`, K = (e) => Math.abs(e) >= 1e7 ? `৳ ${+(e / 1e7).toFixed(1)}Cr` : Math.abs(e) >= 1e5 ? `৳ ${+(e / 1e5).toFixed(0)}L` : Math.abs(e) >= 1e3 ? `৳ ${+(e / 1e3).toFixed(0)}K` : `৳ ${e}`, Qe = (e) => {
  if (e <= 0) return 1;
  const s = 10 ** Math.floor(Math.log10(e)), t = e / s;
  return (t <= 1 ? 1 : t <= 2 ? 2 : t <= 2.5 ? 2.5 : t <= 5 ? 5 : 10) * s;
};
function be({ label: e = "Income", color: s = 0, shape: t = "square" } = {}) {
  const n = document.createElement("li");
  return n.className = "o-legend__item", n.innerHTML = `<span class="o-legend__mark o-legend__mark--${t}" style="background:${j(s)}" aria-hidden="true"></span>${e}`, n;
}
function et({ items: e = [], shape: s = "square" } = {}) {
  const t = document.createElement("ul");
  return t.className = "o-legend", e.forEach((n, o) => t.append(be({ label: n, color: o, shape: s }))), t;
}
function tt({ title: e = "Nov 2026", rows: s = [{ name: "Income", value: 88e5 }, { name: "Expense", value: 64e5 }], format: t = O } = {}) {
  const n = document.createElement("div");
  return n.className = "o-chart-tooltip", n.innerHTML = `<span class="o-chart-tooltip__title">${e}</span>${s.map((o, a) => `<span class="o-chart-tooltip__row"><span class="o-chart-tooltip__dot" style="background:${j(o.color ?? a)}"></span><span class="o-chart-tooltip__name">${o.name}</span><span class="o-chart-tooltip__value">${t(o.value)}</span></span>`).join("")}`, n;
}
const D = (e, s = {}) => {
  const t = document.createElementNS(Xe, e);
  return Object.entries(s).forEach(([n, o]) => t.setAttribute(n, o)), t;
};
function te({ kind: e, labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: l, legend: i }) {
  const m = o, d = { t: 12, r: 12, b: 28, l: 56 }, p = 600 - d.l - d.r, h = m - d.t - d.b, _ = s.map((L, N) => t.reduce((w, S) => w + S.values[N], 0)), E = Qe(Math.max(...l ? _ : t.flatMap((L) => L.values))), b = (L) => d.t + h - L / E * h, u = p / s.length, f = document.createElement("figure");
  f.className = "o-chart", n && (f.innerHTML = `<figcaption class="o-chart__title">${n}</figcaption>`);
  const $ = document.createElement("div");
  $.className = "o-chart__plot";
  const A = D("svg", { viewBox: `0 0 600 ${m}`, role: "img", "aria-label": `${n || "Chart"}: ${t.map((L) => L.name).join(", ")} by ${s[0]} to ${s[s.length - 1]}` });
  for (let L = 0; L <= 4; L++) {
    const N = E / 4 * L, w = b(N);
    A.append(D("line", { x1: d.l, x2: 600 - d.r, y1: w, y2: w, class: L ? "o-chart__grid" : "o-chart__axis" }));
    const S = D("text", { x: d.l - 8, y: w + 4, "text-anchor": "end", class: "o-chart__label" });
    S.textContent = r(N), A.append(S);
  }
  s.forEach((L, N) => {
    const w = D("text", { x: d.l + u * N + u / 2, y: m - 8, "text-anchor": "middle", class: "o-chart__label" });
    w.textContent = L, A.append(w);
  });
  const g = (L) => d.l + u * L + u / 2;
  if (e === "bar") {
    const L = Math.min(u * 0.6, l || t.length === 1 ? 32 : 18 * t.length);
    s.forEach((N, w) => {
      let S = 0;
      t.forEach((C, H) => {
        const P = C.values[w], U = l ? L : L / t.length, he = l ? g(w) - L / 2 : g(w) - L / 2 + H * U, oe = b(l ? S + P : P), Z = b(l ? S : 0), fe = !l || H === t.length - 1, ve = Math.max(0, Z - oe), F = fe ? Math.min(3, ve) : 0, $e = l ? U : U - 2;
        A.append(D("path", { d: `M${he},${Z}V${oe + F}q0,-${F} ${F},-${F}h${$e - 2 * F}q${F},0 ${F},${F}V${Z}Z`, style: `fill:${j(H)}`, class: "o-chart__bar" })), S += P;
      });
    });
  } else {
    const L = s.map(() => 0), N = t.map((w) => w.values.map((S, C) => l ? L[C] += S : S));
    N.forEach((w, S) => {
      const C = w.map((H, P) => `${g(P)},${b(H)}`);
      if (e === "area") {
        const H = l && S ? N[S - 1].map((P, U) => `${g(U)},${b(P)}`).reverse() : [`${g(w.length - 1)},${b(0)}`, `${g(0)},${b(0)}`];
        A.append(D("polygon", { points: [...C, ...H].join(" "), style: `fill:${j(S)}`, class: "o-chart__area" }));
      }
      A.append(D("polyline", { points: C.join(" "), style: `stroke:${j(S)}`, class: "o-chart__line" }));
    });
  }
  const v = D("line", { y1: d.t, y2: d.t + h, class: "o-chart__hover", visibility: "hidden" });
  A.append(v);
  const x = t.map((L, N) => {
    const w = D("circle", { r: 4, style: `fill:${j(N)}`, class: "o-chart__dot", visibility: "hidden" });
    return A.append(w), w;
  });
  $.append(A);
  const y = document.createElement("div");
  y.className = "o-chart__tip", y.hidden = !0, $.append(y);
  const q = (L) => {
    y.replaceChildren(tt({ title: s[L], rows: t.map((w, S) => ({ name: w.name, value: w.values[L], color: S })), format: a })), y.hidden = !1;
    const N = g(L) / 600 * $.clientWidth;
    if (y.style.left = `${Math.min(N + 12, $.clientWidth - 210)}px`, e !== "bar") {
      v.setAttribute("x1", g(L)), v.setAttribute("x2", g(L)), v.setAttribute("visibility", "visible");
      let w = 0;
      x.forEach((S, C) => {
        w += t[C].values[L], S.setAttribute("cx", g(L)), S.setAttribute("cy", b(l ? w : t[C].values[L])), S.setAttribute("visibility", "visible");
      });
    }
  }, M = () => {
    y.hidden = !0, v.setAttribute("visibility", "hidden"), x.forEach((L) => L.setAttribute("visibility", "hidden"));
  };
  return $.addEventListener("mousemove", (L) => {
    const N = A.getBoundingClientRect(), w = (L.clientX - N.left) / N.width * 600, S = Math.floor((w - d.l) / u);
    S >= 0 && S < s.length ? q(S) : M();
  }), $.addEventListener("mouseleave", M), f.append($), t.length > 1 && f.append(et({ items: t.map((L) => L.name), shape: e === "line" ? "line" : "square" })), f.append(at(s, t, a)), f;
}
function at(e, s, t) {
  const n = document.createElement("table");
  return n.className = "o-chart__data", n.innerHTML = `<thead><tr><th scope="col">Period</th>${s.map((o) => `<th scope="col">${o.name}</th>`).join("")}</tr></thead><tbody>${e.map((o, a) => `<tr><th scope="row">${o}</th>${s.map((r) => `<td>${t(r.values[a])}</td>`).join("")}</tr>`).join("")}</tbody>`, n;
}
const ae = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], z = { name: "Income", values: [62e5, 71e5, 66e5, 79e5, 88e5, 83e5] }, ne = { name: "Expense", values: [51e5, 54e5, 59e5, 61e5, 64e5, 6e6] };
function Wt({ type: e = "simple", labels: s = ae, series: t = e === "simple" ? [z] : [z, ne], title: n = "", height: o = 240, format: a = O, axisFormat: r = K } = {}) {
  return te({ kind: "bar", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Jt({ labels: e = ae, series: s = [z, ne], title: t = "", height: n = 240, format: o = O, axisFormat: a = K } = {}) {
  return te({ kind: "line", labels: e, series: s, title: t, height: n, format: o, axisFormat: a, stacked: !1, legend: !0 });
}
function Kt({ type: e = "simple", labels: s = ae, series: t = e === "simple" ? [z] : [z, ne], title: n = "", height: o = 240, format: a = O, axisFormat: r = K } = {}) {
  return te({ kind: "area", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Zt({
  data: e = [{ name: "Fabric", value: 42e5 }, { name: "Trims", value: 16e5 }, { name: "Wash", value: 11e5 }, { name: "Print", value: 8e5 }, { name: "Other", value: 5e5 }],
  centerLabel: s = "Total cost",
  title: t = "",
  legend: n = "right",
  format: o = O,
  centerFormat: a = K
} = {}) {
  const r = e.reduce((u, f) => u + f.value, 0), l = document.createElement("figure");
  l.className = `o-chart o-donut o-donut--${n}`, t && (l.innerHTML = `<figcaption class="o-chart__title">${t}</figcaption>`);
  const i = 70, c = 48, m = 80, d = D("svg", { viewBox: "0 0 160 160", role: "img", "aria-label": `${t || s}: ${e.map((u) => `${u.name} ${Math.round(u.value / r * 100)}%`).join(", ")}` });
  let p = -Math.PI / 2;
  e.forEach((u, f) => {
    const $ = u.value / r * Math.PI * 2, A = p + $, g = $ > Math.PI ? 1 : 0, v = (q, M) => `${m + q * Math.cos(M)},${m + q * Math.sin(M)}`, x = D("path", { d: `M${v(i, p)}A${i},${i} 0 ${g} 1 ${v(i, A)}L${v(c, A)}A${c},${c} 0 ${g} 0 ${v(c, p)}Z`, style: `fill:${j(f)}`, class: "o-donut__seg" }), y = D("title");
    y.textContent = `${u.name}: ${o(u.value)} (${Math.round(u.value / r * 100)}%)`, x.append(y), d.append(x), p = A;
  });
  const h = D("text", { x: m, y: m - 4, "text-anchor": "middle", class: "o-donut__label" });
  h.textContent = s;
  const _ = D("text", { x: m, y: m + 16, "text-anchor": "middle", class: "o-donut__value" });
  _.textContent = a(r), d.append(h, _);
  const E = document.createElement("div");
  E.className = "o-donut__body", E.append(d);
  const b = document.createElement("ul");
  return b.className = "o-legend o-legend--list", e.forEach((u, f) => {
    const $ = be({ label: u.name, color: f });
    $.insertAdjacentHTML("beforeend", `<span class="o-legend__value">${Math.round(u.value / r * 100)}%</span>`), b.append($);
  }), E.append(b), l.append(E), l;
}
function Gt({ content: e = "", height: s = 200, width: t = "", orientation: n = "vertical", label: o = "Scrollable content" } = {}) {
  const a = document.createElement("div");
  return a.className = `o-scroll-area o-scroll-area--${n}`, a.tabIndex = 0, a.setAttribute("role", "region"), a.setAttribute("aria-label", o), s && (a.style.maxHeight = typeof s == "number" ? `${s}px` : s), t && (a.style.maxWidth = typeof t == "number" ? `${t}px` : t), typeof e == "string" ? a.innerHTML = e : a.append(e), a;
}
let nt = 0;
const ot = [
  { group: "Go to", items: [{ label: "Journal vouchers", icon: "inbox", description: "Accounts › Vouchers" }, { label: "Fabric booking", icon: "box", description: "Sample booking" }, { label: "Parties", icon: "users", description: "Masters" }] },
  { group: "Actions", items: [{ label: "New journal voucher", icon: "plus", shortcut: "N" }, { label: "Export trial balance", icon: "download" }] }
];
function st({ groups: e = ot, placeholder: s = "Search pages and actions…", onSelect: t, onClose: n } = {}) {
  const o = `o-cmd-${++nt}`, a = document.createElement("div");
  a.className = "o-command", a.innerHTML = `<div class="o-command__search">${k("search")}<input id="${o}" role="combobox" aria-expanded="true" aria-controls="${o}-list" aria-autocomplete="list" autocomplete="off" placeholder="${s}" aria-label="Search"><kbd class="o-kbd">Esc</kbd></div>
    <div class="o-menu__divider"></div><div class="o-command__list" id="${o}-list" role="listbox" aria-label="Results"></div>`;
  const r = a.querySelector("input"), l = a.querySelector(".o-command__list");
  let i = [], c = 0;
  const m = (p) => {
    if (i.forEach((h) => h.classList.remove("is-active")), !i.length) {
      r.removeAttribute("aria-activedescendant");
      return;
    }
    c = (p + i.length) % i.length, i[c].classList.add("is-active"), r.setAttribute("aria-activedescendant", i[c].id), i[c].scrollIntoView({ block: "nearest" });
  }, d = () => {
    const p = r.value.trim().toLowerCase();
    l.innerHTML = "", i = [];
    let h = 0;
    e.forEach((_, E) => {
      const b = _.items.filter((f) => !p || `${f.label} ${f.description || ""}`.toLowerCase().includes(p));
      if (!b.length) return;
      l.children.length && l.insertAdjacentHTML("beforeend", '<div class="o-menu__divider" role="presentation"></div>');
      const u = document.createElement("div");
      u.setAttribute("role", "group"), u.setAttribute("aria-labelledby", `${o}-g${E}`), u.innerHTML = `<div class="o-menu__group" id="${o}-g${E}">${_.group}</div>`, b.forEach((f) => {
        const $ = document.createElement("div");
        $.className = "o-option o-command__item", $.id = `${o}-${h++}`, $.setAttribute("role", "option"), $.setAttribute("aria-selected", "false"), $.innerHTML = `${f.icon ? k(f.icon) : ""}<span class="o-menu__label"><span>${f.label}</span>${f.description ? `<span class="o-menu__desc">${f.description}</span>` : ""}</span>${f.shortcut ? `<kbd class="o-kbd">${f.shortcut}</kbd>` : ""}`, $.addEventListener("mousedown", (A) => A.preventDefault()), $.addEventListener("mousemove", () => m(i.indexOf($))), $.addEventListener("click", () => {
          f.onSelect?.(), t?.(f);
        }), u.append($), i.push($);
      }), l.append(u);
    }), i.length || (l.innerHTML = `<div class="o-command__empty">${k("search")}<span>No results for “${r.value.trim()}”</span><span class="o-menu__desc">Try a page name, like “vouchers”</span></div>`), m(0);
  };
  return r.addEventListener("input", d), r.addEventListener("keydown", (p) => {
    p.key === "ArrowDown" ? (p.preventDefault(), m(c + 1)) : p.key === "ArrowUp" ? (p.preventDefault(), m(c - 1)) : p.key === "Enter" && i[c] ? (p.preventDefault(), i[c].click()) : p.key === "Escape" && n?.();
  }), a.search = (p) => {
    r.value = p, d();
  }, d(), a;
}
function rt({ onSelect: e, ...s } = {}) {
  const t = document.activeElement, n = document.createElement("dialog");
  n.className = "o-command-dialog", n.setAttribute("aria-label", "Command menu");
  const o = () => n.close();
  return n.append(st({ ...s, onClose: o, onSelect: (a) => {
    o(), e?.(a);
  } })), n.addEventListener("close", () => {
    n.remove(), t?.focus?.();
  }), n.addEventListener("click", (a) => {
    a.target === n && o();
  }), document.body.append(n), n.showModal(), n.querySelector("input").focus(), o;
}
function Xt(e = {}) {
  const s = (t) => {
    (t.ctrlKey || t.metaKey) && t.key.toLowerCase() === "k" && !document.querySelector(".o-command-dialog") && (t.preventDefault(), rt(e));
  };
  return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
}
const lt = [
  { title: "Fabric booking PRMK2FB1 is waiting for your approval", description: "Approval 1 of 3", time: "2 min ago", read: !1 },
  { title: "Karim rejected JV-0142", description: "Reason: quantity mismatch", time: "1 h ago", read: !1 },
  { title: "October period was closed", description: "By Accounts", time: "Yesterday", read: !0 },
  { title: "Trial balance export is ready", description: "trial-balance-nov.xlsx", time: "2 days ago", read: !0 }
];
function it({ title: e, description: s = "", time: t = "", read: n = !1, onClick: o } = {}) {
  const a = document.createElement("li");
  return a.innerHTML = `<button type="button" class="o-notice${n ? " is-read" : ""}"><span class="o-notice__dot" aria-hidden="true"></span>
    <span class="o-notice__text"><span class="o-notice__title">${n ? "" : '<span class="o-visually-hidden">Unread: </span>'}${e}</span>${s ? `<span class="o-notice__desc">${s}</span>` : ""}</span>
    <span class="o-notice__time">${t}</span></button>`, a.querySelector("button").addEventListener("click", () => {
    a.querySelector("button").classList.add("is-read"), a.querySelector(".o-visually-hidden")?.remove(), o?.();
  }), a;
}
function Qt({ items: e = lt, onChange: s } = {}) {
  const t = document.createElement("section");
  t.className = "o-notifications", t.setAttribute("aria-label", "Notifications");
  const n = () => t.querySelectorAll(".o-notice:not(.is-read)").length;
  t.innerHTML = '<header class="o-notifications__header"><h2 class="o-notifications__title">Notifications</h2><button type="button" class="o-btn o-btn--link">Mark all as read</button></header><div class="o-menu__divider"></div>';
  const o = t.querySelector("header button");
  if (e.length) {
    const r = document.createElement("ul");
    r.className = "o-notifications__list", e.forEach((l) => r.append(it({ ...l, onClick: () => {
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
const Q = (e, s, t) => `<button type="button" class="o-btn o-btn--outline o-btn--icon ${e}" aria-label="${t}">${k(s)}</button>`;
function ct({ images: e = [], index: s = 0, title: t = "Images", onClose: n } = {}) {
  const o = document.createElement("div");
  o.className = "o-dialog o-lightbox", o.setAttribute("role", "dialog"), o.setAttribute("aria-label", t);
  let a = s;
  const r = e.length > 1;
  o.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text"><h2 class="o-dialog__title">${t}</h2></div>${Q("o-btn--ghost o-lightbox__close", "x", "Close")}</header>
    <div class="o-lightbox__content"><div class="o-lightbox__stage"><img alt="">${r ? Q("o-lightbox__prev", "chevronLeft", "Previous image") + Q("o-lightbox__next", "chevronRight", "Next image") : ""}</div>
    <div class="o-lightbox__info"><span class="o-lightbox__details"></span>${r ? '<span class="o-lightbox__counter" aria-live="polite"></span>' : ""}</div></div>`, o.querySelector(".o-lightbox__close").classList.remove("o-btn--outline");
  const l = o.querySelector("img"), i = (c) => {
    a = (c + e.length) % e.length;
    const m = e[a];
    l.src = m.src, l.alt = m.alt || m.name || "", o.querySelector(".o-lightbox__details").textContent = [m.name, m.details].filter(Boolean).join(" · "), r && (o.querySelector(".o-lightbox__counter").textContent = `${a + 1} of ${e.length}`);
  };
  return o.querySelector(".o-lightbox__prev")?.addEventListener("click", () => i(a - 1)), o.querySelector(".o-lightbox__next")?.addEventListener("click", () => i(a + 1)), o.querySelector(".o-lightbox__close").addEventListener("click", () => n?.()), o.addEventListener("keydown", (c) => {
    r && (c.key === "ArrowLeft" && i(a - 1), c.key === "ArrowRight" && i(a + 1));
  }), e.length && i(a), o;
}
function ea(e = {}) {
  const s = document.activeElement, t = document.createElement("dialog");
  t.className = "o-lightbox-dialog", t.setAttribute("aria-label", e.title || "Images");
  const n = () => t.close(), o = ct({ ...e, onClose: n });
  return o.removeAttribute("role"), t.append(o), t.addEventListener("close", () => {
    t.remove(), s?.focus?.();
  }), t.addEventListener("click", (a) => {
    a.target === t && n();
  }), document.body.append(t), t.showModal(), (t.querySelector(".o-lightbox__next") || t.querySelector(".o-lightbox__close")).focus(), n;
}
export {
  wt as Alert,
  Tt as AlertDialog,
  Kt as AreaChart,
  _t as Avatar,
  R as Badge,
  Wt as BarChart,
  Ve as Breadcrumb,
  T as Button,
  Ze as Calendar,
  vt as Card,
  tt as ChartTooltip,
  ee as Checkbox,
  pt as CheckboxGroup,
  Ut as Combobox,
  st as Command,
  Yt as DatePicker,
  Lt as DescriptionList,
  Nt as Dialog,
  Zt as DonutChart,
  Et as EmptyState,
  It as Fieldset,
  W as FileItem,
  zt as FileUpload,
  Vt as Header,
  ie as ImageThumbnail,
  ge as Input,
  Ae as Kbd,
  et as Legend,
  be as LegendItem,
  ct as Lightbox,
  Jt as LineChart,
  Fe as Menu,
  it as NotificationItem,
  Qt as NotificationPanel,
  ft as NumberInput,
  Be as OptionList,
  Bt as PageHeader,
  Mt as Pagination,
  xt as ProgressBar,
  bt as RadioGroup,
  Gt as ScrollArea,
  ut as Select,
  Ft as Sheet,
  Rt as Sidebar,
  gt as Skeleton,
  yt as Spinner,
  $t as Stat,
  Ht as Stepper,
  ht as Switch,
  At as Table,
  Ue as Tabs,
  mt as Textarea,
  Ot as ThumbnailGroup,
  Pt as Timeline,
  Ce as Toast,
  Ne as Tooltip,
  kt as addTooltip,
  Ct as attachMenu,
  Xt as bindCommandShortcut,
  O as formatBDT,
  B as formatDate,
  k as icon,
  dt as iconNames,
  Dt as openAlertDialog,
  rt as openCommand,
  qt as openDialog,
  ea as openLightbox,
  jt as openSheet,
  Ke as parseDate,
  K as shortBDT,
  St as showToast
};
