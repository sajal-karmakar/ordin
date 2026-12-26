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
}, ct = Object.keys(ie), L = (e, s = "o-icon") => `<svg class="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ie[e] || ""}</svg>`;
function D({ label: e = "Button", variant: s = "primary", startIcon: t = "", endIcon: n = "", disabled: o = !1, loading: a = !1 } = {}) {
  const r = document.createElement("button");
  r.type = "button", r.className = `o-btn o-btn--${s}${a ? " o-btn--loading" : ""}`, r.disabled = o, a && r.setAttribute("aria-busy", "true");
  const l = a ? '<span class="o-spinner" aria-hidden="true"></span>' : t ? L(t) : "";
  return r.innerHTML = `${l}<span>${e}</span>${n && !a ? L(n) : ""}`, r;
}
let $e = 0;
function _e({
  label: e = "Label",
  value: s = "",
  placeholder: t = "Placeholder",
  helper: n = "",
  state: o = "default",
  required: a = !1,
  optional: r = !1,
  leadingIcon: l = "",
  prefix: c = "",
  suffix: i = "",
  type: p = "text"
} = {}) {
  const u = `o-input-${++$e}`, m = document.createElement("div");
  m.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`;
  const h = o === "error" || o === "warning" ? L("alert", "o-icon o-input__status") : "", $ = n ? `${u}-help` : "";
  return m.innerHTML = `
    <label class="o-field__label" for="${u}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? L(l) : ""}${c ? `<span class="o-input__affix">${c}</span>` : ""}
      <input id="${u}" type="${p}" placeholder="${t}"${$ ? ` aria-describedby="${$}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}>
      ${i ? `<span class="o-input__affix">${i}</span>` : ""}${h}
    </div>
    ${n ? `<span class="o-field__helper" id="${$}">${n}</span>` : ""}`, m.querySelector("input").value = s, m;
}
let ge = 0;
function dt({
  label: e = "Bank account",
  options: s = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: t = "",
  placeholder: n = "Select an option",
  helper: o = "",
  state: a = "default",
  required: r = !1
} = {}) {
  const l = `o-select-${++ge}`, c = o ? `${l}-help` : "", i = document.createElement("div");
  if (i.className = `o-field${a !== "default" ? ` o-field--${a}` : ""}`, i.innerHTML = `<label class="o-field__label" for="${l}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${r ? " required" : ""}${a === "disabled" ? " disabled" : ""}${a === "error" ? ' aria-invalid="true"' : ""}${c ? ` aria-describedby="${c}"` : ""}>
      <option value="" disabled>${n}</option>${s.map((m) => `<option>${m}</option>`).join("")}</select>${L("chevronDown")}</div>
    ${o ? `<span class="o-field__helper" id="${c}">${o}</span>` : ""}`, a === "readonly") {
    const m = i.querySelector(".o-select");
    m.querySelector("select").replaceWith(Object.assign(document.createElement("input"), {
      id: l,
      type: "text",
      readOnly: !0,
      value: t || "",
      placeholder: n
    }));
    const h = m.querySelector("input");
    return c && h.setAttribute("aria-describedby", c), m.classList.toggle("o-select--empty", !t), i;
  }
  const p = i.querySelector("select");
  p.value = t;
  const u = () => i.querySelector(".o-select").classList.toggle("o-select--empty", !p.value);
  return p.addEventListener("change", u), u(), i;
}
function Q({ label: e = "Include VAT", description: s = "", checked: t = !1, state: n = "default" } = {}) {
  const o = document.createElement("label");
  o.className = `o-check${n !== "default" ? ` o-check--${n}` : ""}`, o.innerHTML = `<span class="o-check__control"><input type="checkbox"${n === "disabled" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${L("check", "o-icon o-icon--check")}${L("minus", "o-icon o-icon--minus")}</span></span>${e || s ? `<span class="o-check__content">${e ? `<span class="o-check__label">${e}</span>` : ""}${s ? `<span class="o-check__desc">${s}</span>` : ""}</span>` : ""}`;
  const a = o.querySelector("input");
  return a.checked = t === !0, a.indeterminate = t === "indeterminate", n === "readonly" && a.addEventListener("click", (r) => r.preventDefault()), e || a.setAttribute("aria-label", "Select"), o;
}
let ye = 0;
function ut({
  label: e = "Store category",
  options: s = ["Raw material", "Accessories", "Packaging"],
  value: t = [],
  orientation: n = "vertical",
  state: o = "default",
  helper: a = "",
  required: r = !1,
  optional: l = !1,
  onChange: c
} = {}) {
  const i = `o-checkgroup-${++ye}`, p = document.createElement("fieldset");
  p.className = `o-check-group o-check-group--${n}${o !== "default" ? ` o-check-group--${o}` : ""}`, a && p.setAttribute("aria-describedby", `${i}-help`), p.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-check-group__options"></div>${a ? `<span class="o-field__helper" id="${i}-help">${a}</span>` : ""}`;
  const u = p.querySelector(".o-check-group__options"), m = s.map(($) => typeof $ == "string" ? { label: $ } : $), h = new Set(t);
  return m.forEach(($) => {
    const E = Q({ label: $.label, description: $.description || "", checked: h.has($.label), state: o }), b = E.querySelector("input");
    b.value = $.label, b.addEventListener("change", () => {
      b.checked ? h.add($.label) : h.delete($.label), c?.([...h]);
    }), u.append(E);
  }), r && p.setAttribute("aria-required", "true"), p;
}
let Ee = 0;
function pt({ label: e = "Remarks", value: s = "", placeholder: t = "Write remarks", helper: n = "", state: o = "default", required: a = !1, optional: r = !1, maxLength: l = 0, rows: c = 3 } = {}) {
  const i = `o-textarea-${++Ee}`, p = n ? `${i}-help` : "", u = document.createElement("div");
  u.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`, u.innerHTML = `<label class="o-field__label" for="${i}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${i}" rows="${c}" placeholder="${t}"${p ? ` aria-describedby="${p}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}></textarea></div>
    ${n || l ? `<div class="o-field__foot">${n ? `<span class="o-field__helper" id="${p}">${n}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const m = u.querySelector("textarea");
  m.value = s;
  const h = u.querySelector(".o-field__counter"), $ = () => {
    if (!h) return;
    const E = m.value.length;
    h.textContent = `${E}/${l}`, h.classList.toggle("is-over", E > l);
  };
  return m.addEventListener("input", $), $(), u;
}
let ke = 0;
function mt({
  label: e = "Payment method",
  options: s = ["Cash", "Bank transfer", "Cheque"],
  value: t = "Bank transfer",
  orientation: n = "vertical",
  state: o = "default",
  helper: a = "",
  required: r = !1,
  optional: l = !1,
  onChange: c
} = {}) {
  const i = `o-radio-${++ke}`, p = document.createElement("fieldset");
  p.className = `o-radio-group o-radio-group--${n}${o !== "default" ? ` o-radio-group--${o}` : ""}`, a && p.setAttribute("aria-describedby", `${i}-help`);
  const u = s.map((m) => typeof m == "string" ? { label: m } : m);
  return p.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${l ? '<span class="o-field__optional">(optional)</span>' : ""}</legend>
    <div class="o-radio-group__options">${u.map((m) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${i}" value="${m.label}"${m.label === t ? " checked" : ""}${o === "disabled" ? " disabled" : ""}${r ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${m.label}</span>${m.description ? `<span class="o-radio__desc">${m.description}</span>` : ""}</span></label>`).join("")}</div>
    ${a ? `<span class="o-field__helper" id="${i}-help">${a}</span>` : ""}`, p.querySelectorAll("input").forEach((m) => {
    o === "readonly" && (m.setAttribute("aria-readonly", "true"), m.addEventListener("click", (h) => h.preventDefault())), o === "error" && m.setAttribute("aria-invalid", "true"), m.addEventListener("change", () => c?.(m.value));
  }), r && p.setAttribute("aria-required", "true"), p;
}
function bt({ label: e = "Email on approval", description: s = "", checked: t = !1, state: n = "default", labelPosition: o = "right", onChange: a } = {}) {
  const r = document.createElement("label");
  r.className = `o-switch${o === "left" ? " o-switch--left" : ""}${n !== "default" ? ` o-switch--${n}` : ""}`, r.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${t ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${e}</span>${s ? `<span class="o-switch__desc">${s}</span>` : ""}</span>`;
  const l = r.querySelector("input");
  return n === "readonly" && l.addEventListener("click", (c) => c.preventDefault()), l.addEventListener("change", () => a?.(l.checked)), r;
}
let Le = 0;
const oe = (e, s) => Number.isFinite(e) ? e.toLocaleString("en-IN", { minimumFractionDigits: s, maximumFractionDigits: s }) : "", Y = (e) => {
  const s = parseFloat(String(e).replace(/,/g, ""));
  return Number.isFinite(s) ? s : NaN;
};
function ht({
  label: e = "Amount",
  value: s = "",
  placeholder: t = "0.00",
  decimals: n = 2,
  currencies: o = [],
  currency: a = "BDT",
  prefix: r = "",
  suffix: l = "",
  helper: c = "",
  state: i = "default",
  required: p = !1,
  min: u,
  max: m
} = {}) {
  const h = `o-number-${++Le}`, $ = c ? `${h}-help` : "", E = document.createElement("div");
  E.className = `o-field o-number${i !== "default" ? ` o-field--${i}` : ""}`;
  const b = o.length ? `<span class="o-number__prefix"><select aria-label="Currency"${i === "readonly" || i === "disabled" ? " disabled" : ""}>${o.map((g) => `<option${g === a ? " selected" : ""}>${g}</option>`).join("")}</select>${L("chevronDown")}</span>` : "";
  E.innerHTML = `<label class="o-field__label" for="${h}">${e}${p ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${b}${!b && r ? `<span class="o-input__affix">${r}</span>` : ""}<input id="${h}" type="text" inputmode="decimal" autocomplete="off" placeholder="${t}"${$ ? ` aria-describedby="${$}"` : ""}${i === "error" ? ' aria-invalid="true"' : ""}${i === "readonly" ? " readonly" : ""}${i === "disabled" ? " disabled" : ""}${p ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${c ? `<span class="o-field__helper" id="${$}">${c}</span>` : ""}`;
  const d = E.querySelector("input");
  d.value = s === "" ? "" : oe(Y(s), n), d.addEventListener("focus", () => {
    const g = d.value;
    if (/^-?[\d,]*\.?\d*$/.test(g.trim())) {
      const v = Y(g);
      Number.isFinite(v) && (d.value = String(v));
    }
  });
  const f = E.className, _ = c, A = (g) => {
    E.className = g ? `${f.replace(/ o-field--\w+/, "")} o-field--error` : f, g || i === "error" ? d.setAttribute("aria-invalid", "true") : d.removeAttribute("aria-invalid");
    let v = E.querySelector(".o-field__helper");
    const x = g ? "Enter a number, like 450000" : _;
    !v && x && (v = document.createElement("span"), v.className = "o-field__helper", v.id = `${h}-help`, E.append(v), d.setAttribute("aria-describedby", v.id)), v && (v.textContent = x, v.hidden = !x);
  };
  return d.addEventListener("blur", () => {
    const g = d.value.trim();
    let v = Y(g);
    const x = g !== "" && (!Number.isFinite(v) || !/^-?[\d,]*\.?\d*$/.test(g));
    A(x), !(g === "" || x) && (u !== void 0 && (v = Math.max(u, v)), m !== void 0 && (v = Math.min(m, v)), d.value = oe(v, n));
  }), d.addEventListener("keydown", (g) => {
    if (g.key !== "ArrowUp" && g.key !== "ArrowDown") return;
    g.preventDefault();
    const v = (Number.isFinite(Y(d.value)) ? Y(d.value) : 0) + (g.key === "ArrowUp" ? 1 : -1);
    d.value = String(m !== void 0 ? Math.min(m, u !== void 0 ? Math.max(u, v) : v) : u !== void 0 ? Math.max(u, v) : v);
  }), E;
}
function R({ label: e = "Badge", variant: s = "subtle", tone: t = "neutral", size: n = "sm", dot: o = !1, iconName: a = "" } = {}) {
  const r = document.createElement("span");
  return r.className = `o-badge o-badge--${s} o-badge--${t}${n === "md" ? " o-badge--md" : ""}`, r.innerHTML = `${o ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${a ? L(a) : ""}<span>${e}</span>`, r;
}
function ft({
  title: e = "Monthly budget",
  description: s = "Accounts & Finance · Nov 2026",
  body: t = "",
  size: n = "default",
  clickable: o = !1,
  href: a = "#",
  actionIcon: r = "",
  actionLabel: l = "More actions",
  primaryLabel: c = "",
  secondaryLabel: i = ""
} = {}) {
  const p = document.createElement(o ? "a" : "section");
  if (p.className = `o-card${n === "sm" ? " o-card--sm" : ""}${o ? " o-card--clickable" : ""}`, o && (p.href = a), p.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${e}</h3>${s ? `<p class="o-card__desc">${s}</p>` : ""}</div></div>`, r && !o) {
    const u = D({ label: "", variant: "ghost", startIcon: r });
    u.classList.add("o-btn--icon"), u.setAttribute("aria-label", l), u.querySelector("span")?.remove(), p.firstElementChild.append(u);
  }
  if (t) {
    const u = document.createElement("div");
    u.className = "o-card__content", typeof t == "string" ? u.innerHTML = t : u.append(t), p.append(u);
  }
  if ((c || i) && !o) {
    const u = document.createElement("div");
    u.className = "o-card__footer", i && u.append(D({ label: i, variant: "outline" })), c && u.append(D({ label: c })), p.append(u);
  }
  return p;
}
function vt({ value: e = "৳ 12,34,567", delta: s = "12%", trend: t = "up", good: n = !0, compare: o = "vs last month" } = {}) {
  const a = document.createElement("div");
  a.className = "o-stat", a.innerHTML = `<span class="o-stat__value">${e}</span><span class="o-stat__trend"></span>`;
  const r = a.querySelector(".o-stat__trend");
  return r.append(R({ label: `${t === "up" ? "▲" : "▼"} ${s}`, tone: n ? "success" : "error" })), r.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${o}</span>`), a;
}
function $t({ name: e = "Sajal Ahmed", src: s = "", size: t = "md" } = {}) {
  const n = document.createElement("span");
  n.className = `o-avatar o-avatar--${t}${s ? " o-avatar--image" : ""}`;
  const o = e.split(/\s+/).filter(Boolean).map((a) => a[0]).join("").slice(0, 2).toUpperCase();
  if (s) {
    const a = document.createElement("img");
    a.alt = e, a.src = s, a.onerror = () => {
      a.remove(), n.innerHTML = L("user");
    }, n.append(a);
  } else o ? (n.textContent = o, n.setAttribute("role", "img"), n.setAttribute("aria-label", e)) : n.innerHTML = L("user");
  return n;
}
function xe({ keys: e = "Ctrl K", size: s = "md" } = {}) {
  const t = document.createElement("span");
  return t.className = "o-kbd-group", t.innerHTML = e.split(" ").map((n) => `<kbd class="o-kbd${s === "sm" ? " o-kbd--sm" : ""}">${n}</kbd>`).join(""), t;
}
function _t({ shape: e = "line", width: s = "" } = {}) {
  const t = document.createElement("span");
  return t.className = `o-skeleton o-skeleton--${e}`, t.setAttribute("aria-hidden", "true"), s && (t.style.width = typeof s == "number" ? `${s}px` : s), t;
}
function gt({ size: e = "sm", tone: s = "brand", label: t = "Loading" } = {}) {
  const n = document.createElement("span");
  return n.className = `o-spin o-spin--${e} o-spin--${s}`, n.setAttribute("role", "status"), n.setAttribute("aria-label", t), n;
}
const Ae = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function yt({ type: e = "no-data", size: s = "sm", title: t = "No vouchers yet", description: n = "Vouchers you create will appear here.", actionLabel: o = "New voucher", actionIcon: a = "plus", linkLabel: r = "" } = {}) {
  const l = document.createElement("div");
  if (l.className = `o-empty o-empty--${s}${e === "error" ? " o-empty--error" : ""}`, l.innerHTML = `<span class="o-empty__media" aria-hidden="true">${L(Ae[e])}</span><div><p class="o-empty__title">${t}</p>${n ? `<p class="o-empty__desc">${n}</p>` : ""}</div>`, o || r) {
    const c = document.createElement("div");
    c.className = "o-empty__actions", o && c.append(D({ label: o, variant: "outline", startIcon: a })), r && c.append(D({ label: r, variant: "link" })), l.append(c);
  }
  return l;
}
const Me = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function Et({
  items: e = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: s = 1,
  orientation: t = "horizontal",
  size: n = "md"
} = {}) {
  const o = document.createElement("dl");
  return o.className = `o-dl${t === "vertical" ? " o-dl--vertical" : ""}${n === "sm" ? " o-dl--sm" : ""}${s > 1 ? " o-dl--multi" : ""}`, o.style.setProperty("--dl-cols", s), e.forEach((a) => {
    const r = document.createElement("div");
    r.className = "o-dl__item", r.innerHTML = `<dt>${a.label}</dt><dd${a.type === "amount" ? ' class="o-dl__amount"' : ""}>${a.type === "link" ? `<a href="#">${a.value}</a>` : a.type === "badge" ? "" : a.value}</dd>`, a.type === "badge" && r.querySelector("dd").append(R({ label: a.value, tone: Me[a.value] || "neutral" })), o.append(r);
  }), o;
}
let we = 0;
function Se({ text: e = "Edit voucher", shortcut: s = "", side: t = "top" } = {}) {
  const n = document.createElement("span");
  return n.className = "o-tooltip o-tooltip--static", n.dataset.side = t, n.innerHTML = `${e}${s ? `<span class="o-tooltip__shortcut">${s}</span>` : ""}`, n;
}
function kt(e, { text: s, shortcut: t = "", side: n = "top", delay: o = 300 } = {}) {
  const a = Se({ text: s, shortcut: t, side: n });
  a.classList.remove("o-tooltip--static"), a.id = `o-tip-${++we}`, a.setAttribute("role", "tooltip"), e.setAttribute("aria-describedby", a.id);
  let r;
  const l = () => {
    const p = e.getBoundingClientRect(), u = a.getBoundingClientRect(), m = window.scrollX, h = window.scrollY, $ = 8, E = {
      top: [p.top - u.height - $, p.left + p.width / 2 - u.width / 2],
      bottom: [p.bottom + $, p.left + p.width / 2 - u.width / 2],
      left: [p.top + p.height / 2 - u.height / 2, p.left - u.width - $],
      right: [p.top + p.height / 2 - u.height / 2, p.right + $]
    }[n];
    a.style.top = `${E[0] + h}px`, a.style.left = `${Math.max(4, E[1] + m)}px`;
  }, c = () => {
    clearTimeout(r), r = setTimeout(() => {
      document.body.append(a), l();
    }, o);
  }, i = () => {
    clearTimeout(r), a.remove();
  };
  return e.addEventListener("mouseenter", c), e.addEventListener("mouseleave", i), e.addEventListener("focus", c), e.addEventListener("blur", i), e.addEventListener("keydown", (p) => {
    p.key === "Escape" && i();
  }), i;
}
function Lt({ label: e = "Uploading voucher file", value: s = 50, state: t = "active", helper: n = "84 / 168 rows", size: o = "md" } = {}) {
  const a = document.createElement("div");
  a.className = `o-progress o-progress--${t}${o === "sm" ? " o-progress--sm" : ""}`;
  const r = Math.round(Math.min(100, Math.max(0, t === "success" ? 100 : s))), l = t === "success" ? L("checkCircle") : t === "error" ? L("alert") : t === "indeterminate" ? "" : `<span class="o-progress__value">${r}%</span>`;
  return a.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${e}</span>${l}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${e}"${t === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r}"`}><div class="o-progress__fill" style="width:${r}%"></div></div>
    ${n ? `<span class="o-progress__helper">${n}</span>` : ""}`, a;
}
const se = (e) => Number(e).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), Ne = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function xt({ columns: e, rows: s, selectable: t = !1, compact: n = !1, actions: o = !1, footer: a = !1, caption: r = "Journal vouchers" }) {
  let l = [...s], c = { key: null, dir: "asc" };
  const i = /* @__PURE__ */ new Set(), p = document.createElement("div");
  p.className = "o-table-wrap";
  const u = () => {
    const m = document.createElement("table");
    m.className = `o-table${n ? " o-table--compact" : ""}`;
    const h = c.key ? [...l].sort((b, d) => {
      const f = b[c.key], _ = d[c.key], A = typeof f == "number" ? f - _ : String(f).localeCompare(String(_));
      return c.dir === "asc" ? A : -A;
    }) : l, $ = e.map((b) => {
      const d = b.type === "number" ? ' class="o-num"' : "";
      if (!b.sortable) return `<th scope="col"${d}>${b.label}</th>`;
      const f = c.key === b.key, _ = f ? c.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${d} aria-sort="${_}"><button type="button" class="o-sort" data-key="${b.key}" data-active="${f}">${b.label}${L(f ? c.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), E = (b, d) => {
      const f = d[b.key];
      return b.type === "number" ? `<td class="o-num">${se(f)}</td>` : b.type === "link" ? `<td><a href="#">${f}</a></td>` : b.type === "muted" ? `<td class="o-muted">${f}</td>` : b.type === "status" ? `<td data-badge="${f}"></td>` : `<td>${f}</td>`;
    };
    if (m.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${r}</caption>
      <thead><tr>${t ? '<th class="o-cell-check" data-all></th>' : ""}${$}${o ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${h.map((b, d) => `<tr data-i="${l.indexOf(b)}" aria-selected="${i.has(l.indexOf(b))}">${t ? '<td class="o-cell-check" data-check></td>' : ""}${e.map((f) => E(f, b)).join("")}${o ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${b[e[0].key]}">${L("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${b[e[0].key]}">${L("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${b[e[0].key]}">${L("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${a ? `<tfoot><tr>${t ? "<td></td>" : ""}${e.map((b, d) => b.type === "number" ? `<td class="o-num">${se(l.reduce((f, _) => f + _[b.key], 0))}</td>` : `<td>${d === 0 ? "Total" : ""}</td>`).join("")}${o ? "<td></td>" : ""}</tr></tfoot>` : ""}`, m.querySelectorAll("[data-badge]").forEach((b) => b.append(R({ label: b.dataset.badge, tone: Ne[b.dataset.badge] || "neutral" }))), t) {
      const b = Q({ label: "", checked: i.size === 0 ? !1 : i.size === l.length ? !0 : "indeterminate" });
      b.querySelector("input").setAttribute("aria-label", "Select all rows"), b.querySelector("input").addEventListener("change", (d) => {
        l.forEach((f, _) => d.target.checked ? i.add(_) : i.delete(_)), u();
      }), m.querySelector("[data-all]").append(b), m.querySelectorAll("[data-check]").forEach((d) => {
        const f = Number(d.parentElement.dataset.i), _ = Q({ label: "", checked: i.has(f) });
        _.querySelector("input").setAttribute("aria-label", `Select ${l[f][e[0].key]}`), _.querySelector("input").addEventListener("change", (A) => {
          A.target.checked ? i.add(f) : i.delete(f), u();
        }), d.append(_);
      });
    }
    m.querySelectorAll(".o-sort").forEach((b) => b.addEventListener("click", () => {
      const d = b.dataset.key;
      c = { key: d, dir: c.key === d && c.dir === "asc" ? "desc" : "asc" }, u(), p.querySelector(`.o-sort[data-key="${d}"]`).focus();
    })), p.replaceChildren(m);
  };
  return u(), p;
}
let qe = 0;
function At({ total: e = 42, page: s = 1, perPage: t = 10, perPageOptions: n = [10, 20, 50], noun: o = "bookings", onChange: a } = {}) {
  const r = document.createElement("nav");
  r.className = "o-pagination", r.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++qe}`;
  let c = { page: s, perPage: t };
  const i = () => {
    const p = Math.max(1, Math.ceil(e / c.perPage));
    c.page = Math.min(Math.max(1, c.page), p);
    const u = e ? (c.page - 1) * c.perPage + 1 : 0, m = Math.min(e, c.page * c.perPage);
    r.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${u}–${m} of ${e} ${o}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${n.map((h) => `<option${h === c.perPage ? " selected" : ""}>${h}</option>`).join("")}</select>${L("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${c.page} of ${p}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${c.page === 1 ? " disabled" : ""}>${L("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${c.page === p ? " disabled" : ""}>${L("chevronRight")}</button>
      </div>`, r.querySelector("select").addEventListener("change", (h) => {
      c = { page: 1, perPage: Number(h.target.value) }, i(), a?.(c), r.querySelector("select").focus();
    }), r.querySelectorAll("[data-dir]").forEach((h) => h.addEventListener("click", () => {
      c.page += Number(h.dataset.dir), i(), a?.(c);
      const $ = r.querySelector(`[data-dir="${h.dataset.dir}"]`);
      ($.disabled ? r.querySelector("[data-dir]:not([disabled])") : $)?.focus();
    }));
  };
  return i(), r;
}
const De = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function Mt({
  tone: e = "info",
  title: s = "Bank statement imported",
  description: t = "42 entries matched, 3 need review.",
  showIcon: n = !0,
  actionLabel: o = "",
  closable: a = !0
} = {}) {
  const r = document.createElement("div");
  if (r.className = `o-alert o-alert--${e}`, r.setAttribute("role", e === "error" || e === "warning" ? "alert" : "status"), r.innerHTML = `${n ? `<span class="o-alert__icon">${L(De[e])}</span>` : ""}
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
function Te({ type: e = "success", title: s = "Voucher posted", description: t = "JV-0142 was posted to the general ledger.", actionLabel: n = "", onAction: o, onClose: a } = {}) {
  const r = document.createElement("div");
  r.className = `o-toast o-toast--${e}`, r.setAttribute("role", e === "error" ? "alert" : "status");
  const l = e === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : re[e] ? L(re[e]) : "";
  if (r.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${s}</p>${t ? `<p class="o-toast__desc">${t}</p>` : ""}</div>`, n) {
    const i = D({ label: n, variant: "outline" });
    i.classList.add("o-toast__action"), i.addEventListener("click", () => {
      o?.(), a?.();
    }), r.querySelector(".o-toast__content").append(i);
  }
  const c = D({ label: "", variant: "ghost", startIcon: "x" });
  return c.classList.add("o-btn--icon"), c.setAttribute("aria-label", "Close"), c.querySelector("span")?.remove(), c.addEventListener("click", () => a?.()), r.append(c), r;
}
function wt({ duration: e, ...s } = {}) {
  e === void 0 && (e = s.type === "error" || s.actionLabel ? 0 : 5e3);
  let t = document.querySelector(".o-toaster");
  t || (t = document.createElement("section"), t.className = "o-toaster", t.setAttribute("aria-label", "Notifications"), document.body.append(t));
  let n;
  const o = () => {
    clearTimeout(n), a.classList.add("is-leaving"), setTimeout(() => a.remove(), 160);
  }, a = Te({ ...s, onClose: o });
  t.append(a);
  const r = () => {
    s.type !== "loading" && e && (n = setTimeout(o, e));
  };
  return a.addEventListener("mouseenter", () => clearTimeout(n)), a.addEventListener("mouseleave", r), r(), o;
}
let Ce = 0;
const He = () => {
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
  destructive: c = !1,
  footer: i = !0,
  closable: p = !0,
  onPrimary: u,
  onClose: m,
  prefix: h = "o-dialog"
} = {}) {
  const $ = `${h}-${++Ce}`;
  e.setAttribute("aria-labelledby", `${$}-title`), n && e.setAttribute("aria-describedby", `${$}-desc`), e.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${s ? `<p class="o-dialog__label">${s}</p>` : ""}<h2 class="o-dialog__title" id="${$}-title">${t}</h2>${n ? `<p class="o-dialog__desc" id="${$}-desc">${n}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const E = e.querySelector(".o-dialog__body");
  if (typeof o == "string" ? E.innerHTML = o : o && E.append(o), o || E.remove(), p) {
    const b = He();
    b.addEventListener("click", () => m?.()), e.querySelector("header").append(b);
  }
  if (i) {
    const b = document.createElement("footer");
    b.className = "o-dialog__footer", l && b.append(D({ label: l, variant: "ghost" }));
    const d = document.createElement("span");
    if (d.className = "o-dialog__spacer", b.append(d), r) {
      const _ = D({ label: r, variant: "outline" });
      _.addEventListener("click", () => m?.()), b.append(_);
    }
    const f = D({ label: a, variant: c ? "destructive" : "primary" });
    f.addEventListener("click", () => u?.()), b.append(f), e.append(b);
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
function St({ size: e = "md", ...s } = {}) {
  const t = document.createElement("div");
  return t.className = `o-dialog o-dialog--${e}`, t.setAttribute("role", "dialog"), V(t, s);
}
function Nt({ size: e = "md", onPrimary: s, onClose: t, ...n } = {}) {
  const o = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-dialog--${e}`;
  const r = () => {
    a.close();
  };
  return a.addEventListener("close", () => {
    a.remove(), t?.(), o?.focus?.();
  }), V(a, { ...n, onClose: r, onPrimary: de(a, s, r) }), document.body.append(a), a.showModal(), ce(a), r;
}
const Pe = { destructive: "trash", warning: "triangle", info: "info" }, ue = (e, s) => (e.classList.add("o-alert-dialog", `o-alert-dialog--${s}`), e.querySelector(".o-dialog__header").insertAdjacentHTML("afterbegin", `<span class="o-alert-dialog__icon" aria-hidden="true">${L(Pe[s])}</span>`), e);
function qt({ tone: e = "destructive", title: s = "Delete JV-0142?", description: t = "This removes the voucher and its 3 lines. You can't undo this.", actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  const a = document.createElement("div");
  return a.className = "o-dialog", a.setAttribute("role", "alertdialog"), V(a, { title: s, description: t, primaryLabel: n, cancelLabel: o, destructive: e === "destructive", closable: !1 }), ue(a, e);
}
function Dt({ tone: e = "destructive", title: s, description: t, actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  return new Promise((a) => {
    const r = document.activeElement, l = document.createElement("dialog");
    l.className = "o-dialog", l.setAttribute("role", "alertdialog");
    let c = !1;
    V(l, {
      title: s,
      description: t,
      primaryLabel: n,
      cancelLabel: o,
      destructive: e === "destructive",
      closable: !1,
      onClose: () => l.close(),
      onPrimary: () => {
        c = !0, l.close();
      }
    }), ue(l, e), l.addEventListener("close", () => {
      l.remove(), r?.focus?.(), a(c);
    }), document.body.append(l), l.showModal(), l.querySelector(".o-dialog__footer .o-btn--outline")?.focus();
  });
}
function Ie({ items: e = [{ label: "Edit", icon: "pencil" }, { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" }, { label: "Export PDF", icon: "download" }, { divider: !0 }, { label: "Delete", icon: "trash", destructive: !0 }], label: s = "Actions" } = {}) {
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
    if (o.className = `o-menu__item${n.destructive ? " o-menu__item--destructive" : ""}`, o.setAttribute("role", "menuitem"), o.tabIndex = -1, n.disabled && o.setAttribute("aria-disabled", "true"), o.innerHTML = `${n.icon ? L(n.icon) : ""}<span class="o-menu__label"><span>${n.label}</span>${n.description ? `<span class="o-menu__desc">${n.description}</span>` : ""}</span>`, n.shortcut) {
      const a = xe({ keys: n.shortcut, size: "sm" });
      o.append(a);
    }
    o._onSelect = n.onSelect, t.append(o);
  }), t;
}
function Tt(e, s = {}) {
  e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", "false");
  let t = null;
  const n = () => [...t.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')], o = (l = !0) => {
    t && (t.remove(), t = null, e.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", a, !0), l && e.focus());
  }, a = (l) => {
    t && !t.contains(l.target) && !e.contains(l.target) && o(!1);
  }, r = (l = !0) => {
    t = Ie(s), t.classList.add("o-menu--floating"), document.body.append(t);
    const c = e.getBoundingClientRect();
    t.style.top = `${c.bottom + window.scrollY + 4}px`, t.style.left = `${Math.min(c.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - t.offsetWidth - 8)}px`, e.setAttribute("aria-expanded", "true");
    const i = n();
    (l ? i[0] : i.at(-1))?.focus(), t.addEventListener("keydown", (p) => {
      const u = n(), m = u.indexOf(document.activeElement);
      p.key === "ArrowDown" && (p.preventDefault(), u[(m + 1) % u.length].focus()), p.key === "ArrowUp" && (p.preventDefault(), u[(m - 1 + u.length) % u.length].focus()), p.key === "Home" && (p.preventDefault(), u[0].focus()), p.key === "End" && (p.preventDefault(), u.at(-1).focus()), (p.key === "Escape" || p.key === "Tab") && (p.preventDefault(), o()), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), document.activeElement.click());
    }), t.addEventListener("click", (p) => {
      const u = p.target.closest(".o-menu__item");
      if (!u || u.getAttribute("aria-disabled") === "true") return;
      const m = u._onSelect;
      o(), m?.();
    }), setTimeout(() => document.addEventListener("pointerdown", a, !0));
  };
  return e.addEventListener("click", () => t ? o() : r()), e.addEventListener("keydown", (l) => {
    l.key === "ArrowDown" && (l.preventDefault(), t || r(!0)), l.key === "ArrowUp" && (l.preventDefault(), t || r(!1));
  }), { close: o };
}
let Fe = 0;
function je({
  options: e = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging"],
  selection: s = "single",
  selected: t = ["Theta Dye Works"],
  addNewLabel: n = "",
  emptyText: o = "No matches",
  label: a = "Options",
  onChange: r
} = {}) {
  const l = `o-opts-${++Fe}`, c = document.createElement("ul");
  c.className = "o-options", c.id = l, c.setAttribute("role", "listbox"), c.setAttribute("aria-label", a), s === "multiple" && c.setAttribute("aria-multiselectable", "true");
  let i = new Set(t);
  const p = e.map((m) => typeof m == "string" ? { label: m, value: m } : { value: m.label, ...m }), u = () => {
    if (c.innerHTML = "", p.length || (c.innerHTML = `<li class="o-options__empty" role="presentation">${o}</li>`), p.forEach((m, h) => {
      const $ = document.createElement("li");
      $.className = "o-option", $.id = `${l}-${h}`, $.setAttribute("role", "option"), $.setAttribute("aria-selected", String(i.has(m.value))), m.disabled && $.setAttribute("aria-disabled", "true"), $.innerHTML = `<span class="o-menu__label">${m.label}</span>${L("check", "o-icon o-option__check")}`, $.addEventListener("mousedown", (E) => E.preventDefault()), $.addEventListener("click", () => {
        m.disabled || (s === "multiple" ? i.has(m.value) ? i.delete(m.value) : i.add(m.value) : i = /* @__PURE__ */ new Set([m.value]), u(), r?.(s === "multiple" ? [...i] : m.value));
      }), c.append($);
    }), n) {
      const m = document.createElement("li");
      m.className = "o-option o-option--add", m.setAttribute("role", "option"), m.setAttribute("aria-selected", "false"), m.innerHTML = `${L("plus")}<span class="o-menu__label">${n}</span>`, c.append(m);
    }
  };
  return c.setOptions = (m) => {
    p.splice(0, p.length, ...m.map((h) => typeof h == "string" ? { label: h, value: h } : { value: h.label, ...h })), u();
  }, c.setSelected = (m) => {
    i = new Set(m), u();
  }, u(), c;
}
function Ct({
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
    const c = a.state === "complete" ? L("check") : a.state === "error" ? L("x") : a.state === "current" ? "" : String(r + 1);
    l.innerHTML = `<div class="o-step__track"><span class="o-step__dot" aria-hidden="true">${c}</span><span class="o-step__line"></span></div>
      <div class="o-step__text"><span class="o-step__label">${a.label}<span style="position:absolute;left:-9999px">, ${o[a.state]}</span></span>${a.helper ? `<span class="o-step__helper">${a.helper}</span>` : ""}</div>`, n.append(l);
  }), n;
}
const Be = { created: "plus", updated: "pencil", approved: "check", rejected: "x" };
function Ht({
  items: e = [{ type: "approved", title: "Rahim approved the booking", meta: "Approval 1 of 3 · Today, 10:42" }, { type: "updated", title: "Sajal updated the booking · Rev. 1", meta: "Finish qty 10.76 → 12.00 kg · Yesterday, 16:05" }, { type: "rejected", title: "Karim rejected the booking", meta: "Reason: quantity mismatch · Yesterday, 11:20" }, { type: "created", title: "Sajal created the booking", meta: "08 Jul 2024, 09:15" }],
  label: s = "History"
} = {}) {
  const t = document.createElement("ol");
  return t.className = "o-timeline", t.setAttribute("aria-label", s), t.innerHTML = e.map((n) => `<li class="o-tl-item o-tl-item--${n.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${L(Be[n.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${n.title}</span>${n.meta ? `<span class="o-tl-item__meta">${n.meta}</span>` : ""}</div></li>`).join(""), t;
}
function Pt({ title: e = "Bank details", description: s = "Payments are made from this account.", fields: t = [], columns: n = 1 } = {}) {
  const o = document.createElement("fieldset");
  o.className = "o-fieldset", o.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${e}</span>${s ? `<span class="o-fieldset__desc">${s}</span>` : ""}</legend><div class="o-fieldset__content"></div>`;
  const a = o.querySelector(".o-fieldset__content");
  return a.style.setProperty("--fs-cols", n), t.forEach((r) => a.append(r)), o;
}
function pe(e, s, t) {
  if (!s && !t) return e;
  const n = D({ label: "", variant: "ghost", startIcon: "chevronLeft" });
  return n.classList.add("o-btn--icon", "o-sheet__back"), n.setAttribute("aria-label", t || "Back"), n.querySelector("span:not(.o-icon)")?.remove(), n.addEventListener("click", () => s?.()), e.querySelector(".o-dialog__header").prepend(n), e;
}
function It({ size: e = "md", onBack: s, backLabel: t = "", ...n } = {}) {
  const o = document.createElement("div");
  return o.className = `o-dialog o-sheet o-dialog--${e}`, o.setAttribute("role", "dialog"), pe(V(o, { prefix: "o-sheet", ...n }), s, t);
}
function Ft({ size: e = "md", onPrimary: s, onClose: t, onBack: n, backLabel: o = "", ...a } = {}) {
  const r = document.activeElement, l = document.createElement("dialog");
  l.className = `o-dialog o-sheet o-dialog--${e}`;
  const c = () => l.close();
  return l.addEventListener("close", () => {
    l.remove(), t?.(), r?.focus?.();
  }), V(l, { prefix: "o-sheet", ...a, onClose: c, onPrimary: de(l, s, c) }), pe(l, n, o), document.body.append(l), l.showModal(), ce(l), c;
}
function Re({ items: e = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const s = document.createElement("nav");
  return s.className = "o-breadcrumb", s.setAttribute("aria-label", "Breadcrumb"), s.innerHTML = `<ol>${e.map((t, n) => n < e.length - 1 ? `<li><a href="#">${t}</a>${L("chevronRight")}</li>` : `<li><span aria-current="page">${t}</span></li>`).join("")}</ol>`, s;
}
function Ve({ tabs: e = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: s = 0, onChange: t, label: n = "Sections" } = {}) {
  const o = document.createElement("div");
  o.className = "o-tabs", o.setAttribute("role", "tablist"), o.setAttribute("aria-label", n);
  const a = (r, l) => {
    o.querySelectorAll(".o-tab").forEach((c, i) => {
      c.setAttribute("aria-selected", String(r === i)), c.tabIndex = r === i ? 0 : -1, r === i && l && c.focus();
    }), t?.(r);
  };
  return e.forEach((r, l) => {
    const c = document.createElement("button");
    c.type = "button", c.className = "o-tab", c.setAttribute("role", "tab"), c.textContent = r.label, r.count !== void 0 && c.append(R({ label: String(r.count), tone: "neutral" })), c.addEventListener("click", () => a(l)), c.addEventListener("keydown", (i) => {
      const p = e.length;
      i.key === "ArrowRight" && (i.preventDefault(), a((l + 1) % p, !0)), i.key === "ArrowLeft" && (i.preventDefault(), a((l - 1 + p) % p, !0)), i.key === "Home" && (i.preventDefault(), a(0, !0)), i.key === "End" && (i.preventDefault(), a(p - 1, !0));
    }), o.append(c);
  }), o.querySelectorAll(".o-tab").forEach((r, l) => {
    r.setAttribute("aria-selected", String(l === s)), r.tabIndex = l === s ? 0 : -1;
  }), o;
}
function jt({
  breadcrumb: e = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: s = "Journal voucher JV-0142",
  status: t = "Draft",
  statusTone: n = "warning",
  meta: o = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: a = "Save draft",
  primaryLabel: r = "Submit for approval",
  primaryIcon: l = "send",
  showMore: c = !0,
  tabs: i = !0
} = {}) {
  const p = document.createElement("header");
  p.className = `o-page-header${i ? "" : " o-page-header--no-tabs"}`, e?.length && p.append(Re({ items: e }));
  const u = document.createElement("div");
  u.className = "o-page-header__row", u.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${s}</h1></div><div class="o-page-header__actions"></div>`, t && u.firstElementChild.append(R({ label: t, tone: n, size: "md" }));
  const m = u.lastElementChild;
  if (c) {
    const h = D({ label: "", variant: "outline", startIcon: "more" });
    h.classList.add("o-btn--icon"), h.setAttribute("aria-label", "More actions"), h.querySelector("span")?.remove(), m.append(h);
  }
  if (a && m.append(D({ label: a, variant: "outline" })), r && m.append(D({ label: r, startIcon: l })), p.append(u), o) {
    const h = document.createElement("p");
    h.className = "o-page-header__meta", h.textContent = o, p.append(h);
  }
  return i && p.append(Ve(Array.isArray(i) ? { tabs: i } : {})), p;
}
const Ue = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], Ye = [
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
function Bt({ brand: e = "Kestrel", product: s = "ERP", modules: t = Ue, activeModule: n = 1, title: o = "Accounts & Finance", nav: a = Ye, collapsed: r = !1, search: l = !0, onToggle: c } = {}) {
  const i = document.createElement("aside");
  i.className = "o-sidebar", i.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${e[0]}</span><span class="o-sidebar__name">${e} <span>${s}</span></span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${t.map(([d, f], _) => `<button type="button" class="o-rail-item"${_ === n ? ' aria-current="true"' : ""}>${L(d)}<span>${f}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${o}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${o}</h2></div><div data-search></div><div data-nav></div></nav></div>`;
  const p = D({ label: "", variant: "ghost", startIcon: "panel" });
  p.classList.add("o-btn--icon"), p.setAttribute("aria-label", "Collapse sidebar"), p.querySelector("span")?.remove(), i.querySelector(".o-sidebar__head").append(p);
  const u = D({ label: "", variant: "ghost", startIcon: "panel" });
  u.classList.add("o-btn--icon", "o-sidebar__expand"), u.setAttribute("aria-label", "Expand sidebar"), u.querySelector("span")?.remove(), i.querySelector(".o-sidebar__rail").append(u);
  const m = i.querySelector(".o-sidebar__panel");
  m.id = m.id || `o-panel-${Math.random().toString(36).slice(2, 8)}`, [p, u].forEach((d) => d.setAttribute("aria-controls", m.id));
  const h = (d, f) => {
    i.classList.toggle("o-sidebar--collapsed", d), m.hidden = d, p.setAttribute("aria-expanded", String(!d)), u.setAttribute("aria-expanded", String(!d)), f && (d ? u : p).focus(), c?.(d);
  };
  p.addEventListener("click", () => h(!0, !0)), u.addEventListener("click", () => h(!1, !0)), i.setCollapsed = (d) => h(d, !1), h(r, !1);
  const $ = i.querySelector("[data-nav]");
  let E = $;
  const b = [];
  if (a.forEach((d, f) => {
    if (d.group) {
      const g = d.open !== !1, v = document.createElement("button");
      v.type = "button", v.className = "o-sidebar__group", v.setAttribute("aria-expanded", String(g)), v.setAttribute("aria-controls", `o-group-${f}`), v.innerHTML = `<span>${d.group}</span>${L("chevronDown")}`;
      const x = document.createElement("div");
      x.className = "o-sidebar__section", x.id = `o-group-${f}`, x.hidden = !g, v.addEventListener("click", () => {
        const y = v.getAttribute("aria-expanded") !== "true";
        v.setAttribute("aria-expanded", String(y)), x.hidden = !y;
      }), $.append(v, x), E = x, b.push([v, x]);
      return;
    }
    if (!d.items) {
      const g = document.createElement("a");
      g.href = "#", g.className = "o-side-item", g.innerHTML = `<span>${d.label}</span>`, d.current && g.setAttribute("aria-current", "page"), E.append(g);
      return;
    }
    const _ = document.createElement("button");
    _.type = "button", _.className = "o-side-item", _.setAttribute("aria-expanded", String(!!d.open)), _.setAttribute("aria-controls", `o-tree-${f}`), _.innerHTML = `<span>${d.label}</span>${L("chevronDown")}`;
    const A = document.createElement("ul");
    A.className = "o-side-tree", A.id = `o-tree-${f}`, A.hidden = !d.open, d.items.forEach((g) => {
      const v = document.createElement("li");
      v.innerHTML = `<a href="#" class="o-side-sub"${g.current ? ' aria-current="page"' : ""}><span>${g.label}</span></a>`, g.count && v.querySelector("span").append(R({ label: String(g.count), tone: "neutral" })), A.append(v);
    }), _.addEventListener("click", () => {
      const g = _.getAttribute("aria-expanded") !== "true";
      _.setAttribute("aria-expanded", String(g)), A.hidden = !g;
    }), E.append(_, A);
  }), l) {
    const d = _e({ label: "Search menu", placeholder: "Search menu", leadingIcon: "search", type: "search" });
    d.classList.add("o-sidebar__search"), d.querySelector("label").classList.add("o-visually-hidden"), i.querySelector("[data-search]").replaceWith(d);
    const _ = d.querySelector("input"), A = /* @__PURE__ */ new Map(), g = document.createElement("p");
    g.className = "o-sidebar__empty", g.hidden = !0, $.append(g), _.addEventListener("input", () => {
      const v = _.value.trim().toLowerCase(), x = [...$.querySelectorAll("[aria-expanded]")];
      v && !A.size && x.forEach((M) => A.set(M, M.getAttribute("aria-expanded")));
      const y = (M, k) => {
        M.style.display = k ? "" : "none";
      };
      let q = 0;
      $.querySelectorAll(".o-side-item").forEach((M) => {
        const k = M.tagName === "BUTTON" ? M.nextElementSibling : null, N = k ? [...k.querySelectorAll("li")] : [], w = !v || M.textContent.toLowerCase().includes(v);
        let S = !1;
        N.forEach((H) => {
          const P = !v || w || H.textContent.toLowerCase().includes(v);
          y(H, P), P && v && (S = !0);
        });
        const C = w || S;
        y(M, C), k && y(k, C), v && C && (q++, k && S && (M.setAttribute("aria-expanded", "true"), k.hidden = !1));
      }), b.forEach(([M, k]) => {
        const N = [...k.querySelectorAll(".o-side-item")].some((w) => w.style.display !== "none");
        y(M, !v || N), v && N && (M.setAttribute("aria-expanded", "true"), k.hidden = !1);
      }), !v && A.size && (A.forEach((M, k) => {
        k.setAttribute("aria-expanded", M);
        const N = document.getElementById(k.getAttribute("aria-controls"));
        N && (N.hidden = M !== "true");
      }), A.clear()), g.hidden = !v || q > 0, g.textContent = `No menu items match “${_.value.trim()}”`;
    });
  }
  return i.querySelectorAll(".o-rail-item").forEach((d) => d.addEventListener("click", () => {
    i.querySelectorAll(".o-rail-item").forEach((f) => f.removeAttribute("aria-current")), d.setAttribute("aria-current", "true");
  })), i;
}
function Rt({ placeholder: e = "Search vouchers, ledgers, parties…", notifications: s = 12, name: t = "Sajal Ahmed", role: n = "Accountant" } = {}) {
  const o = document.createElement("header");
  o.className = "o-header";
  const a = t.split(" ").map((i) => i[0]).join("").slice(0, 2).toUpperCase();
  o.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${L("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${e}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${a}</span><span class="o-user__text"><span class="o-user__name">${t}</span><span class="o-user__role">${n}</span></span>${L("chevronDown")}</button></div>`;
  const r = D({ label: "", variant: "ghost", startIcon: "bell" });
  r.classList.add("o-btn--icon"), r.querySelector("span")?.remove(), r.setAttribute("aria-label", s ? `Notifications, ${s} unread` : "Notifications");
  const l = o.querySelector(".o-notify");
  if (l.append(r), s) {
    const i = document.createElement("span");
    i.className = "o-notify__badge", i.setAttribute("aria-hidden", "true"), i.textContent = s > 99 ? "99+" : s, l.append(i);
  }
  const c = o.querySelector("input");
  return document.addEventListener("keydown", (i) => {
    (i.ctrlKey || i.metaKey) && i.key.toLowerCase() === "k" && o.isConnected && (i.preventDefault(), c.focus());
  }), o;
}
let ze = 0;
function Vt({
  label: e = "Party",
  options: s = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging", "Mu Trims", "Nu Labels"],
  value: t = "",
  placeholder: n = "Search…",
  helper: o = "",
  state: a = "default",
  required: r = !1,
  addNewLabel: l = "",
  onChange: c,
  onAddNew: i
} = {}) {
  const p = `o-combo-${++ze}`, u = document.createElement("div");
  u.className = `o-field o-combobox${a !== "default" ? ` o-field--${a}` : ""}`;
  const m = a === "disabled" || a === "readonly";
  u.innerHTML = `<label class="o-field__label" for="${p}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input o-combobox__control"><input id="${p}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="${n}" value="${t}"${a === "disabled" ? " disabled" : ""}${a === "readonly" ? " readonly" : ""}${a === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-combobox__toggle" tabindex="-1" aria-label="Show options"${m ? " disabled" : ""}>${L("chevronDown")}</button></div>
    ${o ? `<span class="o-field__helper">${o}</span>` : ""}`;
  const h = u.querySelector("input"), $ = u.querySelector(".o-combobox__control");
  let E = t, b = -1;
  const d = je({ options: s, selected: t ? [t] : [], label: e, addNewLabel: "", onChange: (y) => x(y) });
  d.classList.add("o-options--floating", "o-combobox__list"), d.hidden = !0, h.setAttribute("aria-controls", d.id), u.append(d);
  const f = () => [...d.querySelectorAll(".o-option")], _ = (y) => {
    const q = f();
    q.forEach((M) => M.classList.remove("is-active")), b = q.length ? (y + q.length) % q.length : -1, b >= 0 && (q[b].classList.add("is-active"), h.setAttribute("aria-activedescendant", q[b].id || ""), q[b].scrollIntoView({ block: "nearest" }));
  }, A = () => {
    const y = h.value.trim().toLowerCase(), q = s.filter((M) => M.toLowerCase().includes(y));
    if (d.setOptions(q), d.setSelected(E ? [E] : []), l && y && !s.some((M) => M.toLowerCase() === y)) {
      const M = document.createElement("li");
      M.className = "o-option o-option--add", M.id = `${d.id}-add`, M.setAttribute("role", "option"), M.setAttribute("aria-selected", "false"), M.innerHTML = `${L("plus")}<span class="o-menu__label">${l.replace("{query}", h.value.trim())}</span>`, M.addEventListener("mousedown", (k) => k.preventDefault()), M.addEventListener("click", () => {
        const k = h.value.trim();
        v(), i?.(k);
      }), d.append(M);
    }
    !q.length && !d.querySelector(".o-option--add") && (d.innerHTML = `<li class="o-options__empty" role="presentation">No matches for “${h.value.trim()}”</li>`), _(q.indexOf(E) >= 0 ? q.indexOf(E) : 0);
  }, g = () => {
    m || !d.hidden || (d.hidden = !1, h.setAttribute("aria-expanded", "true"), u.classList.add("is-open"), A());
  }, v = () => {
    d.hidden = !0, h.setAttribute("aria-expanded", "false"), h.removeAttribute("aria-activedescendant"), u.classList.remove("is-open");
  };
  function x(y) {
    E = y, h.value = y, v(), c?.(y);
  }
  return h.addEventListener("focus", g), h.addEventListener("click", g), h.addEventListener("input", () => {
    g(), A();
  }), h.addEventListener("blur", () => {
    v(), s.includes(h.value) || (h.value = E);
  }), h.addEventListener("keydown", (y) => {
    y.key === "ArrowDown" ? (y.preventDefault(), d.hidden ? g() : _(b + 1)) : y.key === "ArrowUp" ? (y.preventDefault(), _(b - 1)) : y.key === "Enter" && !d.hidden && b >= 0 ? (y.preventDefault(), f()[b].click()) : y.key === "Escape" && (v(), h.value = E);
  }), u.querySelector(".o-combobox__toggle").addEventListener("mousedown", (y) => {
    y.preventDefault(), d.hidden ? (h.focus(), g()) : v();
  }), $.addEventListener("mousedown", (y) => {
    y.target === $ && (y.preventDefault(), h.focus());
  }), u;
}
let Oe = 0;
const G = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], We = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], I = (e, s) => e && s && e.toDateString() === s.toDateString(), B = (e) => e ? `${String(e.getDate()).padStart(2, "0")}/${String(e.getMonth() + 1).padStart(2, "0")}/${e.getFullYear()}` : "", Je = (e) => {
  const s = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());
  if (!s) return null;
  const t = new Date(+s[3], +s[2] - 1, +s[1]);
  return t.getMonth() === +s[2] - 1 ? t : null;
};
function Ke({ type: e = "single", value: s = null, month: t = null, min: n = null, max: o = null, today: a = /* @__PURE__ */ new Date(), showFooter: r = !0, onChange: l } = {}) {
  const c = document.createElement("div");
  c.className = "o-calendar";
  let i = e === "range" ? s || [null, null] : s;
  const p = t || (e === "range" ? i[0] : i) || a;
  let u = new Date(p.getFullYear(), p.getMonth(), 1), m = (e === "range" ? i[0] : i) || a;
  const h = (b) => n && b < new Date(n.toDateString()) || o && b > o, $ = (b) => {
    const d = u.getFullYear(), f = u.getMonth(), _ = new Date(d, f, 1 - new Date(d, f, 1).getDay()), A = Array.from({ length: 42 }, (x, y) => new Date(_.getFullYear(), _.getMonth(), _.getDate() + y)), [g, v] = e === "range" ? i : [i, null];
    c.innerHTML = `<div class="o-calendar__body"><div class="o-calendar__head">
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="-1" aria-label="Previous month">${L("chevronLeft")}</button>
      <span class="o-calendar__title" aria-live="polite">${G[f]} ${d}</span>
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="1" aria-label="Next month">${L("chevronRight")}</button></div>
      <table class="o-calendar__grid" role="grid" aria-label="${G[f]} ${d}"><thead><tr>${We.map((x) => `<th scope="col" abbr="${x}">${x}</th>`).join("")}</tr></thead><tbody>
      ${[0, 1, 2, 3, 4, 5].map((x) => `<tr>${A.slice(x * 7, x * 7 + 7).map((y) => {
      const q = I(y, g) || I(y, v), M = g && v && y > g && y < v, k = ["o-calendar__day", y.getMonth() !== f && "is-outside", q && "is-selected", M && "is-in-range", I(y, g) && v && "is-range-start", I(y, v) && "is-range-end", I(y, a) && "is-today"].filter(Boolean).join(" ");
      return `<td role="gridcell" class="${M || v && (I(y, g) || I(y, v)) ? "o-calendar__cell--range" : ""}${I(y, g) && v ? " is-start" : ""}${I(y, v) ? " is-end" : ""}"><button type="button" class="${k}" data-date="${y.toISOString()}" tabindex="${I(y, m) ? 0 : -1}" aria-pressed="${q}"${h(y) ? " disabled" : ""} aria-label="${y.getDate()} ${G[y.getMonth()]} ${y.getFullYear()}">${y.getDate()}</button></td>`;
    }).join("")}</tr>`).join("")}</tbody></table></div>
      ${r ? '<div class="o-calendar__footer"><button type="button" class="o-btn o-btn--ghost" data-act="today">Today</button><button type="button" class="o-btn o-btn--ghost" data-act="clear">Clear</button></div>' : ""}`, b && c.querySelector('.o-calendar__day[tabindex="0"]')?.focus();
  }, E = (b) => {
    if (e === "range") {
      const [d, f] = i;
      i = !d || f || b < d ? [b, null] : [d, b];
    } else i = b;
    m = b, $(!0), l?.(i);
  };
  return c.addEventListener("click", (b) => {
    const d = b.target.closest("[data-nav]"), f = b.target.closest(".o-calendar__day"), _ = b.target.closest("[data-act]");
    d ? (u = new Date(u.getFullYear(), u.getMonth() + +d.dataset.nav, 1), $()) : f ? E(new Date(f.dataset.date)) : _?.dataset.act === "today" ? (u = new Date(a.getFullYear(), a.getMonth(), 1), E(new Date(a.toDateString()))) : _?.dataset.act === "clear" && (i = e === "range" ? [null, null] : null, $(), l?.(i));
  }), c.addEventListener("keydown", (b) => {
    if (!b.target.classList.contains("o-calendar__day")) return;
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[b.key];
    if (!d && b.key !== "PageUp" && b.key !== "PageDown") return;
    b.preventDefault();
    const f = new Date(b.target.dataset.date);
    m = d ? new Date(f.getFullYear(), f.getMonth(), f.getDate() + d) : new Date(f.getFullYear(), f.getMonth() + (b.key === "PageUp" ? -1 : 1), f.getDate()), u = new Date(m.getFullYear(), m.getMonth(), 1), $(!0);
  }), c.setValue = (b) => {
    i = b, $();
  }, $(), c;
}
function Ut({ label: e = "Date", value: s = null, placeholder: t = "DD/MM/YYYY", helper: n = "", state: o = "default", required: a = !1, min: r = null, max: l = null, today: c, onChange: i } = {}) {
  const p = `o-date-${++Oe}`, u = document.createElement("div");
  u.className = `o-field o-date-picker${o !== "default" ? ` o-field--${o}` : ""}`;
  const m = o === "disabled" || o === "readonly";
  u.innerHTML = `<label class="o-field__label" for="${p}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input"><input id="${p}" inputmode="numeric" placeholder="${t}" value="${B(s)}"${o === "disabled" ? " disabled" : ""}${o === "readonly" ? " readonly" : ""}${o === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-date-picker__toggle" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false"${m ? " disabled" : ""}>${L("calendar")}</button></div>
    <span class="o-field__helper"${n ? "" : " hidden"}>${n}</span>`;
  const h = u.querySelector("input"), $ = u.querySelector(".o-date-picker__toggle"), E = u.querySelector(".o-field__helper");
  let b = s;
  const d = document.createElement("div");
  d.className = "o-date-picker__popover", d.setAttribute("role", "dialog"), d.setAttribute("aria-label", `Choose ${e.toLowerCase()}`), d.hidden = !0;
  const f = Ke({ value: b, min: r, max: l, today: c, onChange: (x) => {
    _(x), x && (g(), h.focus());
  } });
  d.append(f), u.append(d);
  const _ = (x) => {
    b = x, h.value = B(x), i?.(x);
  }, A = () => {
    d.hidden = !1, $.setAttribute("aria-expanded", "true"), f.setValue(b), (f.querySelector(".o-calendar__day.is-selected") || f.querySelector('.o-calendar__day[tabindex="0"]'))?.focus();
  }, g = () => {
    d.hidden = !0, $.setAttribute("aria-expanded", "false");
  };
  $.addEventListener("click", () => d.hidden ? A() : g()), d.addEventListener("keydown", (x) => {
    x.key === "Escape" && (g(), $.focus());
  }), document.addEventListener("mousedown", (x) => {
    !d.hidden && !u.contains(x.target) && g();
  });
  const v = () => r && l ? `Pick a date between ${B(r)} and ${B(l)}` : r ? `Pick a date on or after ${B(r)}` : `Pick a date on or before ${B(l)}`;
  return h.addEventListener("blur", () => {
    if (!h.value.trim()) {
      _(null);
      return;
    }
    const x = Je(h.value), y = !x || r && x < r || l && x > l;
    u.classList.toggle("o-field--error", !!y), h.toggleAttribute("aria-invalid", !!y), E.hidden = !y && !n, E.textContent = y ? x ? v() : "Use DD/MM/YYYY, for example 05/11/2026" : n, y || _(x);
  }), u;
}
let Ze = 0;
const J = (e) => e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
function W({ name: e = "Rahman_invoice_Nov.pdf", bytes: s = 2097152, progress: t = 50, state: n = "uploading", error: o = "Upload failed. Check your connection and try again.", retry: a = !0, onRemove: r, onRetry: l } = {}) {
  const c = document.createElement("li");
  c.className = `o-file-item o-file-item--${n}`;
  const i = n === "uploading" ? `${J(s * t / 100)} of ${J(s)} · ${t}%` : n === "error" ? o : J(s);
  return c.innerHTML = `${L(n === "error" ? "alert" : "file", "o-icon o-file-item__icon")}
    <div class="o-file-item__body"><span class="o-file-item__name">${e}</span>
      ${n === "uploading" ? `<div class="o-progress" role="progressbar" aria-label="Uploading ${e}" aria-valuenow="${t}" aria-valuemin="0" aria-valuemax="100"><div class="o-progress__track"><div class="o-progress__fill" style="width:${t}%"></div></div></div>` : ""}
      <span class="o-file-item__meta"${n === "error" ? ' role="alert"' : ""}>${i}</span></div>
    <div class="o-file-item__actions">
      ${n === "error" && a ? '<button type="button" class="o-btn o-btn--ghost" data-act="retry">Retry</button>' : ""}
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-act="remove" aria-label="${n === "uploading" ? "Cancel upload of" : "Remove"} ${e}">${L(n === "uploading" ? "x" : "trash")}</button></div>`, c.querySelector('[data-act="remove"]').addEventListener("click", () => {
    r?.(), c.remove();
  }), c.querySelector('[data-act="retry"]')?.addEventListener("click", () => l?.()), c;
}
function Yt({ label: e = "Attachments", helper: s = "PDF, JPG, PNG, XLSX up to 10 MB each", accept: t = ".pdf,.jpg,.jpeg,.png,.xlsx", maxBytes: n = 10485760, multiple: o = !0, state: a = "default", error: r = "", files: l = [], onFiles: c } = {}) {
  const i = `o-upload-${++Ze}`, p = document.createElement("div");
  p.className = "o-file-upload", p.innerHTML = `${e ? `<span class="o-field__label" id="${i}-label">${e}</span>` : ""}
    <label class="o-drop-zone o-drop-zone--${a}" for="${i}">
      <input id="${i}" type="file" class="o-drop-zone__input" accept="${t}"${o ? " multiple" : ""}${a === "disabled" ? " disabled" : ""}${e ? ` aria-labelledby="${i}-label ${i}-text"` : ""} aria-describedby="${i}-help">
      ${L("upload", "o-icon o-drop-zone__icon")}
      <span class="o-drop-zone__title" id="${i}-text">Drag files here or <span class="o-drop-zone__link">browse</span></span>
      <span class="o-drop-zone__helper" id="${i}-help">${a === "error" && r ? r : s}</span>
    </label><ul class="o-file-upload__list" aria-label="Uploaded files"></ul>`;
  const u = p.querySelector(".o-drop-zone"), m = p.querySelector("input"), h = p.querySelector("ul");
  l.forEach((E) => h.append(W(E)));
  const $ = (E) => {
    const b = t.split(",").map((d) => d.trim().toLowerCase());
    [...E].forEach((d) => {
      const f = `.${d.name.split(".").pop().toLowerCase()}`;
      b.includes(f) ? d.size > n ? h.append(W({ name: d.name, bytes: d.size, state: "error", retry: !1, error: `Larger than ${J(n)}` })) : h.append(W({ name: d.name, bytes: d.size, state: "uploaded" })) : h.append(W({ name: d.name, bytes: d.size, state: "error", retry: !1, error: `${f.toUpperCase().slice(1)} files aren't allowed` }));
    }), c?.([...E]);
  };
  return m.addEventListener("change", () => {
    $(m.files), m.value = "";
  }), ["dragenter", "dragover"].forEach((E) => u.addEventListener(E, (b) => {
    a !== "disabled" && (b.preventDefault(), u.classList.add("is-dragging"));
  })), ["dragleave", "drop"].forEach((E) => u.addEventListener(E, () => u.classList.remove("is-dragging"))), u.addEventListener("drop", (E) => {
    a !== "disabled" && (E.preventDefault(), $(E.dataTransfer.files));
  }), p;
}
function le({ size: e = "md", type: s = "image", src: t = "", alt: n = "Fabric swatch", count: o = 3, selected: a = !1, onClick: r } = {}) {
  const l = document.createElement(r ? "button" : "span");
  return l.className = `o-thumb o-thumb--${e} o-thumb--${s}${a ? " is-selected" : ""}`, r && (l.type = "button", l.addEventListener("click", r), l.setAttribute("aria-pressed", String(a))), s === "image" ? l.innerHTML = `<img src="${t}" alt="${n}" loading="lazy">` : s === "count" ? (l.innerHTML = `<span>+${o}</span>`, l.setAttribute("aria-label", `${o} more images`)) : (l.innerHTML = L("image"), l.setAttribute("aria-label", "No image"), r || l.setAttribute("role", "img")), l;
}
function zt({ images: e = [], max: s = 4, size: t = "md", onOpen: n } = {}) {
  const o = document.createElement("div");
  return o.className = "o-thumb-group", e.slice(0, s).forEach((a, r) => o.append(le({ size: t, src: a.src, alt: a.alt, onClick: n ? () => n(r) : void 0 }))), e.length > s && o.append(le({ size: t, type: "count", count: e.length - s, onClick: n ? () => n(s) : void 0 })), o;
}
const Ge = "http://www.w3.org/2000/svg", j = (e) => `var(--chart-${e % 5 + 1})`, O = (e) => `৳ ${Math.round(e).toLocaleString("en-IN")}`, K = (e) => Math.abs(e) >= 1e7 ? `৳ ${+(e / 1e7).toFixed(1)}Cr` : Math.abs(e) >= 1e5 ? `৳ ${+(e / 1e5).toFixed(0)}L` : Math.abs(e) >= 1e3 ? `৳ ${+(e / 1e3).toFixed(0)}K` : `৳ ${e}`, Xe = (e) => {
  if (e <= 0) return 1;
  const s = 10 ** Math.floor(Math.log10(e)), t = e / s;
  return (t <= 1 ? 1 : t <= 2 ? 2 : t <= 2.5 ? 2.5 : t <= 5 ? 5 : 10) * s;
};
function me({ label: e = "Income", color: s = 0, shape: t = "square" } = {}) {
  const n = document.createElement("li");
  return n.className = "o-legend__item", n.innerHTML = `<span class="o-legend__mark o-legend__mark--${t}" style="background:${j(s)}" aria-hidden="true"></span>${e}`, n;
}
function Qe({ items: e = [], shape: s = "square" } = {}) {
  const t = document.createElement("ul");
  return t.className = "o-legend", e.forEach((n, o) => t.append(me({ label: n, color: o, shape: s }))), t;
}
function et({ title: e = "Nov 2026", rows: s = [{ name: "Income", value: 88e5 }, { name: "Expense", value: 64e5 }], format: t = O } = {}) {
  const n = document.createElement("div");
  return n.className = "o-chart-tooltip", n.innerHTML = `<span class="o-chart-tooltip__title">${e}</span>${s.map((o, a) => `<span class="o-chart-tooltip__row"><span class="o-chart-tooltip__dot" style="background:${j(o.color ?? a)}"></span><span class="o-chart-tooltip__name">${o.name}</span><span class="o-chart-tooltip__value">${t(o.value)}</span></span>`).join("")}`, n;
}
const T = (e, s = {}) => {
  const t = document.createElementNS(Ge, e);
  return Object.entries(s).forEach(([n, o]) => t.setAttribute(n, o)), t;
};
function ee({ kind: e, labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: l, legend: c }) {
  const p = o, u = { t: 12, r: 12, b: 28, l: 56 }, m = 600 - u.l - u.r, h = p - u.t - u.b, $ = s.map((k, N) => t.reduce((w, S) => w + S.values[N], 0)), E = Xe(Math.max(...l ? $ : t.flatMap((k) => k.values))), b = (k) => u.t + h - k / E * h, d = m / s.length, f = document.createElement("figure");
  f.className = "o-chart", n && (f.innerHTML = `<figcaption class="o-chart__title">${n}</figcaption>`);
  const _ = document.createElement("div");
  _.className = "o-chart__plot";
  const A = T("svg", { viewBox: `0 0 600 ${p}`, role: "img", "aria-label": `${n || "Chart"}: ${t.map((k) => k.name).join(", ")} by ${s[0]} to ${s[s.length - 1]}` });
  for (let k = 0; k <= 4; k++) {
    const N = E / 4 * k, w = b(N);
    A.append(T("line", { x1: u.l, x2: 600 - u.r, y1: w, y2: w, class: k ? "o-chart__grid" : "o-chart__axis" }));
    const S = T("text", { x: u.l - 8, y: w + 4, "text-anchor": "end", class: "o-chart__label" });
    S.textContent = r(N), A.append(S);
  }
  s.forEach((k, N) => {
    const w = T("text", { x: u.l + d * N + d / 2, y: p - 8, "text-anchor": "middle", class: "o-chart__label" });
    w.textContent = k, A.append(w);
  });
  const g = (k) => u.l + d * k + d / 2;
  if (e === "bar") {
    const k = Math.min(d * 0.6, l || t.length === 1 ? 32 : 18 * t.length);
    s.forEach((N, w) => {
      let S = 0;
      t.forEach((C, H) => {
        const P = C.values[w], U = l ? k : k / t.length, be = l ? g(w) - k / 2 : g(w) - k / 2 + H * U, ne = b(l ? S + P : P), Z = b(l ? S : 0), he = !l || H === t.length - 1, fe = Math.max(0, Z - ne), F = he ? Math.min(3, fe) : 0, ve = l ? U : U - 2;
        A.append(T("path", { d: `M${be},${Z}V${ne + F}q0,-${F} ${F},-${F}h${ve - 2 * F}q${F},0 ${F},${F}V${Z}Z`, style: `fill:${j(H)}`, class: "o-chart__bar" })), S += P;
      });
    });
  } else {
    const k = s.map(() => 0), N = t.map((w) => w.values.map((S, C) => l ? k[C] += S : S));
    N.forEach((w, S) => {
      const C = w.map((H, P) => `${g(P)},${b(H)}`);
      if (e === "area") {
        const H = l && S ? N[S - 1].map((P, U) => `${g(U)},${b(P)}`).reverse() : [`${g(w.length - 1)},${b(0)}`, `${g(0)},${b(0)}`];
        A.append(T("polygon", { points: [...C, ...H].join(" "), style: `fill:${j(S)}`, class: "o-chart__area" }));
      }
      A.append(T("polyline", { points: C.join(" "), style: `stroke:${j(S)}`, class: "o-chart__line" }));
    });
  }
  const v = T("line", { y1: u.t, y2: u.t + h, class: "o-chart__hover", visibility: "hidden" });
  A.append(v);
  const x = t.map((k, N) => {
    const w = T("circle", { r: 4, style: `fill:${j(N)}`, class: "o-chart__dot", visibility: "hidden" });
    return A.append(w), w;
  });
  _.append(A);
  const y = document.createElement("div");
  y.className = "o-chart__tip", y.hidden = !0, _.append(y);
  const q = (k) => {
    y.replaceChildren(et({ title: s[k], rows: t.map((w, S) => ({ name: w.name, value: w.values[k], color: S })), format: a })), y.hidden = !1;
    const N = g(k) / 600 * _.clientWidth;
    if (y.style.left = `${Math.min(N + 12, _.clientWidth - 210)}px`, e !== "bar") {
      v.setAttribute("x1", g(k)), v.setAttribute("x2", g(k)), v.setAttribute("visibility", "visible");
      let w = 0;
      x.forEach((S, C) => {
        w += t[C].values[k], S.setAttribute("cx", g(k)), S.setAttribute("cy", b(l ? w : t[C].values[k])), S.setAttribute("visibility", "visible");
      });
    }
  }, M = () => {
    y.hidden = !0, v.setAttribute("visibility", "hidden"), x.forEach((k) => k.setAttribute("visibility", "hidden"));
  };
  return _.addEventListener("mousemove", (k) => {
    const N = A.getBoundingClientRect(), w = (k.clientX - N.left) / N.width * 600, S = Math.floor((w - u.l) / d);
    S >= 0 && S < s.length ? q(S) : M();
  }), _.addEventListener("mouseleave", M), f.append(_), t.length > 1 && f.append(Qe({ items: t.map((k) => k.name), shape: e === "line" ? "line" : "square" })), f.append(tt(s, t, a)), f;
}
function tt(e, s, t) {
  const n = document.createElement("table");
  return n.className = "o-chart__data", n.innerHTML = `<thead><tr><th scope="col">Period</th>${s.map((o) => `<th scope="col">${o.name}</th>`).join("")}</tr></thead><tbody>${e.map((o, a) => `<tr><th scope="row">${o}</th>${s.map((r) => `<td>${t(r.values[a])}</td>`).join("")}</tr>`).join("")}</tbody>`, n;
}
const te = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], z = { name: "Income", values: [62e5, 71e5, 66e5, 79e5, 88e5, 83e5] }, ae = { name: "Expense", values: [51e5, 54e5, 59e5, 61e5, 64e5, 6e6] };
function Ot({ type: e = "simple", labels: s = te, series: t = e === "simple" ? [z] : [z, ae], title: n = "", height: o = 240, format: a = O, axisFormat: r = K } = {}) {
  return ee({ kind: "bar", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Wt({ labels: e = te, series: s = [z, ae], title: t = "", height: n = 240, format: o = O, axisFormat: a = K } = {}) {
  return ee({ kind: "line", labels: e, series: s, title: t, height: n, format: o, axisFormat: a, stacked: !1, legend: !0 });
}
function Jt({ type: e = "simple", labels: s = te, series: t = e === "simple" ? [z] : [z, ae], title: n = "", height: o = 240, format: a = O, axisFormat: r = K } = {}) {
  return ee({ kind: "area", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Kt({
  data: e = [{ name: "Fabric", value: 42e5 }, { name: "Trims", value: 16e5 }, { name: "Wash", value: 11e5 }, { name: "Print", value: 8e5 }, { name: "Other", value: 5e5 }],
  centerLabel: s = "Total cost",
  title: t = "",
  legend: n = "right",
  format: o = O,
  centerFormat: a = K
} = {}) {
  const r = e.reduce((d, f) => d + f.value, 0), l = document.createElement("figure");
  l.className = `o-chart o-donut o-donut--${n}`, t && (l.innerHTML = `<figcaption class="o-chart__title">${t}</figcaption>`);
  const c = 70, i = 48, p = 80, u = T("svg", { viewBox: "0 0 160 160", role: "img", "aria-label": `${t || s}: ${e.map((d) => `${d.name} ${Math.round(d.value / r * 100)}%`).join(", ")}` });
  let m = -Math.PI / 2;
  e.forEach((d, f) => {
    const _ = d.value / r * Math.PI * 2, A = m + _, g = _ > Math.PI ? 1 : 0, v = (q, M) => `${p + q * Math.cos(M)},${p + q * Math.sin(M)}`, x = T("path", { d: `M${v(c, m)}A${c},${c} 0 ${g} 1 ${v(c, A)}L${v(i, A)}A${i},${i} 0 ${g} 0 ${v(i, m)}Z`, style: `fill:${j(f)}`, class: "o-donut__seg" }), y = T("title");
    y.textContent = `${d.name}: ${o(d.value)} (${Math.round(d.value / r * 100)}%)`, x.append(y), u.append(x), m = A;
  });
  const h = T("text", { x: p, y: p - 4, "text-anchor": "middle", class: "o-donut__label" });
  h.textContent = s;
  const $ = T("text", { x: p, y: p + 16, "text-anchor": "middle", class: "o-donut__value" });
  $.textContent = a(r), u.append(h, $);
  const E = document.createElement("div");
  E.className = "o-donut__body", E.append(u);
  const b = document.createElement("ul");
  return b.className = "o-legend o-legend--list", e.forEach((d, f) => {
    const _ = me({ label: d.name, color: f });
    _.insertAdjacentHTML("beforeend", `<span class="o-legend__value">${Math.round(d.value / r * 100)}%</span>`), b.append(_);
  }), E.append(b), l.append(E), l;
}
function Zt({ content: e = "", height: s = 200, width: t = "", orientation: n = "vertical", label: o = "Scrollable content" } = {}) {
  const a = document.createElement("div");
  return a.className = `o-scroll-area o-scroll-area--${n}`, a.tabIndex = 0, a.setAttribute("role", "region"), a.setAttribute("aria-label", o), s && (a.style.maxHeight = typeof s == "number" ? `${s}px` : s), t && (a.style.maxWidth = typeof t == "number" ? `${t}px` : t), typeof e == "string" ? a.innerHTML = e : a.append(e), a;
}
let at = 0;
const nt = [
  { group: "Go to", items: [{ label: "Journal vouchers", icon: "inbox", description: "Accounts › Vouchers" }, { label: "Fabric booking", icon: "box", description: "Sample booking" }, { label: "Parties", icon: "users", description: "Masters" }] },
  { group: "Actions", items: [{ label: "New journal voucher", icon: "plus", shortcut: "N" }, { label: "Export trial balance", icon: "download" }] }
];
function ot({ groups: e = nt, placeholder: s = "Search pages and actions…", onSelect: t, onClose: n } = {}) {
  const o = `o-cmd-${++at}`, a = document.createElement("div");
  a.className = "o-command", a.innerHTML = `<div class="o-command__search">${L("search")}<input id="${o}" role="combobox" aria-expanded="true" aria-controls="${o}-list" aria-autocomplete="list" autocomplete="off" placeholder="${s}" aria-label="Search"><kbd class="o-kbd">Esc</kbd></div>
    <div class="o-menu__divider"></div><div class="o-command__list" id="${o}-list" role="listbox" aria-label="Results"></div>`;
  const r = a.querySelector("input"), l = a.querySelector(".o-command__list");
  let c = [], i = 0;
  const p = (m) => {
    if (c.forEach((h) => h.classList.remove("is-active")), !c.length) {
      r.removeAttribute("aria-activedescendant");
      return;
    }
    i = (m + c.length) % c.length, c[i].classList.add("is-active"), r.setAttribute("aria-activedescendant", c[i].id), c[i].scrollIntoView({ block: "nearest" });
  }, u = () => {
    const m = r.value.trim().toLowerCase();
    l.innerHTML = "", c = [];
    let h = 0;
    e.forEach(($, E) => {
      const b = $.items.filter((f) => !m || `${f.label} ${f.description || ""}`.toLowerCase().includes(m));
      if (!b.length) return;
      l.children.length && l.insertAdjacentHTML("beforeend", '<div class="o-menu__divider" role="presentation"></div>');
      const d = document.createElement("div");
      d.setAttribute("role", "group"), d.setAttribute("aria-labelledby", `${o}-g${E}`), d.innerHTML = `<div class="o-menu__group" id="${o}-g${E}">${$.group}</div>`, b.forEach((f) => {
        const _ = document.createElement("div");
        _.className = "o-option o-command__item", _.id = `${o}-${h++}`, _.setAttribute("role", "option"), _.setAttribute("aria-selected", "false"), _.innerHTML = `${f.icon ? L(f.icon) : ""}<span class="o-menu__label"><span>${f.label}</span>${f.description ? `<span class="o-menu__desc">${f.description}</span>` : ""}</span>${f.shortcut ? `<kbd class="o-kbd">${f.shortcut}</kbd>` : ""}`, _.addEventListener("mousedown", (A) => A.preventDefault()), _.addEventListener("mousemove", () => p(c.indexOf(_))), _.addEventListener("click", () => {
          f.onSelect?.(), t?.(f);
        }), d.append(_), c.push(_);
      }), l.append(d);
    }), c.length || (l.innerHTML = `<div class="o-command__empty">${L("search")}<span>No results for “${r.value.trim()}”</span><span class="o-menu__desc">Try a page name, like “vouchers”</span></div>`), p(0);
  };
  return r.addEventListener("input", u), r.addEventListener("keydown", (m) => {
    m.key === "ArrowDown" ? (m.preventDefault(), p(i + 1)) : m.key === "ArrowUp" ? (m.preventDefault(), p(i - 1)) : m.key === "Enter" && c[i] ? (m.preventDefault(), c[i].click()) : m.key === "Escape" && n?.();
  }), a.search = (m) => {
    r.value = m, u();
  }, u(), a;
}
function st({ onSelect: e, ...s } = {}) {
  const t = document.activeElement, n = document.createElement("dialog");
  n.className = "o-command-dialog", n.setAttribute("aria-label", "Command menu");
  const o = () => n.close();
  return n.append(ot({ ...s, onClose: o, onSelect: (a) => {
    o(), e?.(a);
  } })), n.addEventListener("close", () => {
    n.remove(), t?.focus?.();
  }), n.addEventListener("click", (a) => {
    a.target === n && o();
  }), document.body.append(n), n.showModal(), n.querySelector("input").focus(), o;
}
function Gt(e = {}) {
  const s = (t) => {
    (t.ctrlKey || t.metaKey) && t.key.toLowerCase() === "k" && !document.querySelector(".o-command-dialog") && (t.preventDefault(), st(e));
  };
  return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
}
const rt = [
  { title: "Fabric booking PRMK2FB1 is waiting for your approval", description: "Approval 1 of 3", time: "2 min ago", read: !1 },
  { title: "Karim rejected JV-0142", description: "Reason: quantity mismatch", time: "1 h ago", read: !1 },
  { title: "October period was closed", description: "By Accounts", time: "Yesterday", read: !0 },
  { title: "Trial balance export is ready", description: "trial-balance-nov.xlsx", time: "2 days ago", read: !0 }
];
function lt({ title: e, description: s = "", time: t = "", read: n = !1, onClick: o } = {}) {
  const a = document.createElement("li");
  return a.innerHTML = `<button type="button" class="o-notice${n ? " is-read" : ""}"><span class="o-notice__dot" aria-hidden="true"></span>
    <span class="o-notice__text"><span class="o-notice__title">${n ? "" : '<span class="o-visually-hidden">Unread: </span>'}${e}</span>${s ? `<span class="o-notice__desc">${s}</span>` : ""}</span>
    <span class="o-notice__time">${t}</span></button>`, a.querySelector("button").addEventListener("click", () => {
    a.querySelector("button").classList.add("is-read"), a.querySelector(".o-visually-hidden")?.remove(), o?.();
  }), a;
}
function Xt({ items: e = rt, onChange: s } = {}) {
  const t = document.createElement("section");
  t.className = "o-notifications", t.setAttribute("aria-label", "Notifications");
  const n = () => t.querySelectorAll(".o-notice:not(.is-read)").length;
  t.innerHTML = '<header class="o-notifications__header"><h2 class="o-notifications__title">Notifications</h2><button type="button" class="o-btn o-btn--link">Mark all as read</button></header><div class="o-menu__divider"></div>';
  const o = t.querySelector("header button");
  if (e.length) {
    const r = document.createElement("ul");
    r.className = "o-notifications__list", e.forEach((l) => r.append(lt({ ...l, onClick: () => {
      l.onClick?.(), a();
    } }))), t.append(r);
  } else
    t.insertAdjacentHTML("beforeend", `<div class="o-notifications__empty">${L("bell")}<span class="o-notifications__empty-title">You're all caught up</span><span class="o-notice__desc">Approvals and updates will show here.</span></div>`);
  const a = () => {
    o.disabled = !n(), s?.(n());
  };
  return o.addEventListener("click", () => {
    t.querySelectorAll(".o-notice").forEach((r) => r.classList.add("is-read")), t.querySelectorAll(".o-notice .o-visually-hidden").forEach((r) => r.remove()), a();
  }), a(), t;
}
const X = (e, s, t) => `<button type="button" class="o-btn o-btn--outline o-btn--icon ${e}" aria-label="${t}">${L(s)}</button>`;
function it({ images: e = [], index: s = 0, title: t = "Images", onClose: n } = {}) {
  const o = document.createElement("div");
  o.className = "o-dialog o-lightbox", o.setAttribute("role", "dialog"), o.setAttribute("aria-label", t);
  let a = s;
  const r = e.length > 1;
  o.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text"><h2 class="o-dialog__title">${t}</h2></div>${X("o-btn--ghost o-lightbox__close", "x", "Close")}</header>
    <div class="o-lightbox__content"><div class="o-lightbox__stage"><img alt="">${r ? X("o-lightbox__prev", "chevronLeft", "Previous image") + X("o-lightbox__next", "chevronRight", "Next image") : ""}</div>
    <div class="o-lightbox__info"><span class="o-lightbox__details"></span>${r ? '<span class="o-lightbox__counter" aria-live="polite"></span>' : ""}</div></div>`, o.querySelector(".o-lightbox__close").classList.remove("o-btn--outline");
  const l = o.querySelector("img"), c = (i) => {
    a = (i + e.length) % e.length;
    const p = e[a];
    l.src = p.src, l.alt = p.alt || p.name || "", o.querySelector(".o-lightbox__details").textContent = [p.name, p.details].filter(Boolean).join(" · "), r && (o.querySelector(".o-lightbox__counter").textContent = `${a + 1} of ${e.length}`);
  };
  return o.querySelector(".o-lightbox__prev")?.addEventListener("click", () => c(a - 1)), o.querySelector(".o-lightbox__next")?.addEventListener("click", () => c(a + 1)), o.querySelector(".o-lightbox__close").addEventListener("click", () => n?.()), o.addEventListener("keydown", (i) => {
    r && (i.key === "ArrowLeft" && c(a - 1), i.key === "ArrowRight" && c(a + 1));
  }), e.length && c(a), o;
}
function Qt(e = {}) {
  const s = document.activeElement, t = document.createElement("dialog");
  t.className = "o-lightbox-dialog", t.setAttribute("aria-label", e.title || "Images");
  const n = () => t.close(), o = it({ ...e, onClose: n });
  return o.removeAttribute("role"), t.append(o), t.addEventListener("close", () => {
    t.remove(), s?.focus?.();
  }), t.addEventListener("click", (a) => {
    a.target === t && n();
  }), document.body.append(t), t.showModal(), (t.querySelector(".o-lightbox__next") || t.querySelector(".o-lightbox__close")).focus(), n;
}
export {
  Mt as Alert,
  qt as AlertDialog,
  Jt as AreaChart,
  $t as Avatar,
  R as Badge,
  Ot as BarChart,
  Re as Breadcrumb,
  D as Button,
  Ke as Calendar,
  ft as Card,
  et as ChartTooltip,
  Q as Checkbox,
  ut as CheckboxGroup,
  Vt as Combobox,
  ot as Command,
  Ut as DatePicker,
  Et as DescriptionList,
  St as Dialog,
  Kt as DonutChart,
  yt as EmptyState,
  Pt as Fieldset,
  W as FileItem,
  Yt as FileUpload,
  Rt as Header,
  le as ImageThumbnail,
  _e as Input,
  xe as Kbd,
  Qe as Legend,
  me as LegendItem,
  it as Lightbox,
  Wt as LineChart,
  Ie as Menu,
  lt as NotificationItem,
  Xt as NotificationPanel,
  ht as NumberInput,
  je as OptionList,
  jt as PageHeader,
  At as Pagination,
  Lt as ProgressBar,
  mt as RadioGroup,
  Zt as ScrollArea,
  dt as Select,
  It as Sheet,
  Bt as Sidebar,
  _t as Skeleton,
  gt as Spinner,
  vt as Stat,
  Ct as Stepper,
  bt as Switch,
  xt as Table,
  Ve as Tabs,
  pt as Textarea,
  zt as ThumbnailGroup,
  Ht as Timeline,
  Te as Toast,
  Se as Tooltip,
  kt as addTooltip,
  Tt as attachMenu,
  Gt as bindCommandShortcut,
  O as formatBDT,
  B as formatDate,
  L as icon,
  ct as iconNames,
  Dt as openAlertDialog,
  st as openCommand,
  Nt as openDialog,
  Qt as openLightbox,
  Ft as openSheet,
  Je as parseDate,
  K as shortBDT,
  wt as showToast
};
