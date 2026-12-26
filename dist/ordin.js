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
}, ot = Object.keys(ie), y = (e, s = "o-icon") => `<svg class="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ie[e] || ""}</svg>`;
function D({ label: e = "Button", variant: s = "primary", startIcon: t = "", endIcon: n = "", disabled: o = !1, loading: a = !1 } = {}) {
  const r = document.createElement("button");
  r.type = "button", r.className = `o-btn o-btn--${s}${a ? " o-btn--loading" : ""}`, r.disabled = o, a && r.setAttribute("aria-busy", "true");
  const l = a ? '<span class="o-spinner" aria-hidden="true"></span>' : t ? y(t) : "";
  return r.innerHTML = `${l}<span>${e}</span>${n && !a ? y(n) : ""}`, r;
}
let be = 0;
function st({
  label: e = "Label",
  value: s = "",
  placeholder: t = "Placeholder",
  helper: n = "",
  state: o = "default",
  required: a = !1,
  optional: r = !1,
  leadingIcon: l = "",
  prefix: d = "",
  suffix: c = "",
  type: u = "text"
} = {}) {
  const i = `o-input-${++be}`, m = document.createElement("div");
  m.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`;
  const b = o === "error" || o === "warning" ? y("alert", "o-icon o-input__status") : "", v = n ? `${i}-help` : "";
  return m.innerHTML = `
    <label class="o-field__label" for="${i}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? y(l) : ""}${d ? `<span class="o-input__affix">${d}</span>` : ""}
      <input id="${i}" type="${u}" placeholder="${t}"${v ? ` aria-describedby="${v}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}>
      ${c ? `<span class="o-input__affix">${c}</span>` : ""}${b}
    </div>
    ${n ? `<span class="o-field__helper" id="${v}">${n}</span>` : ""}`, m.querySelector("input").value = s, m;
}
let fe = 0;
function rt({
  label: e = "Bank account",
  options: s = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: t = "",
  placeholder: n = "Select an option",
  helper: o = "",
  state: a = "default",
  required: r = !1
} = {}) {
  const l = `o-select-${++fe}`, d = o ? `${l}-help` : "", c = document.createElement("div");
  c.className = `o-field${a !== "default" ? ` o-field--${a}` : ""}`, c.innerHTML = `<label class="o-field__label" for="${l}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${r ? " required" : ""}${a === "disabled" || a === "readonly" ? " disabled" : ""}${a === "error" ? ' aria-invalid="true"' : ""}${d ? ` aria-describedby="${d}"` : ""}>
      <option value="" disabled>${n}</option>${s.map((m) => `<option>${m}</option>`).join("")}</select>${y("chevronDown")}</div>
    ${o ? `<span class="o-field__helper" id="${d}">${o}</span>` : ""}`;
  const u = c.querySelector("select");
  u.value = t;
  const i = () => c.querySelector(".o-select").classList.toggle("o-select--empty", !u.value);
  return u.addEventListener("change", i), i(), c;
}
function ae({ label: e = "Include VAT", description: s = "", checked: t = !1, state: n = "default" } = {}) {
  const o = document.createElement("label");
  o.className = `o-check${n !== "default" ? ` o-check--${n}` : ""}`, o.innerHTML = `<span class="o-check__control"><input type="checkbox"${n === "disabled" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${y("check", "o-icon o-icon--check")}${y("minus", "o-icon o-icon--minus")}</span></span>${e || s ? `<span class="o-check__content">${e ? `<span class="o-check__label">${e}</span>` : ""}${s ? `<span class="o-check__desc">${s}</span>` : ""}</span>` : ""}`;
  const a = o.querySelector("input");
  return a.checked = t === !0, a.indeterminate = t === "indeterminate", n === "readonly" && a.addEventListener("click", (r) => r.preventDefault()), e || a.setAttribute("aria-label", "Select"), o;
}
let ve = 0;
function lt({ label: e = "Remarks", value: s = "", placeholder: t = "Write remarks", helper: n = "", state: o = "default", required: a = !1, optional: r = !1, maxLength: l = 0, rows: d = 3 } = {}) {
  const c = `o-textarea-${++ve}`, u = n ? `${c}-help` : "", i = document.createElement("div");
  i.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`, i.innerHTML = `<label class="o-field__label" for="${c}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${r ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${c}" rows="${d}" placeholder="${t}"${u ? ` aria-describedby="${u}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${a ? " required" : ""}></textarea></div>
    ${n || l ? `<div class="o-field__foot">${n ? `<span class="o-field__helper" id="${u}">${n}</span>` : ""}${l ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const m = i.querySelector("textarea");
  m.value = s;
  const b = i.querySelector(".o-field__counter"), v = () => {
    if (!b) return;
    const g = m.value.length;
    b.textContent = `${g}/${l}`, b.classList.toggle("is-over", g > l);
  };
  return m.addEventListener("input", v), v(), i;
}
let $e = 0;
function it({
  label: e = "Payment method",
  options: s = ["Cash", "Bank transfer", "Cheque"],
  value: t = "Bank transfer",
  orientation: n = "vertical",
  state: o = "default",
  helper: a = "",
  required: r = !1,
  onChange: l
} = {}) {
  const d = `o-radio-${++$e}`, c = document.createElement("fieldset");
  c.className = `o-radio-group o-radio-group--${n}${o !== "default" ? ` o-radio-group--${o}` : ""}`, a && c.setAttribute("aria-describedby", `${d}-help`);
  const u = s.map((i) => typeof i == "string" ? { label: i } : i);
  return c.innerHTML = `<legend>${e}${r ? '<span class="o-field__required" aria-hidden="true"> *</span>' : ""}</legend>
    <div class="o-radio-group__options">${u.map((i) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${d}" value="${i.label}"${i.label === t ? " checked" : ""}${o === "disabled" ? " disabled" : ""}${r ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${i.label}</span>${i.description ? `<span class="o-radio__desc">${i.description}</span>` : ""}</span></label>`).join("")}</div>
    ${a ? `<span class="o-field__helper" id="${d}-help">${a}</span>` : ""}`, c.querySelectorAll("input").forEach((i) => {
    o === "readonly" && (i.setAttribute("aria-readonly", "true"), i.addEventListener("click", (m) => m.preventDefault())), o === "error" && i.setAttribute("aria-invalid", "true"), i.addEventListener("change", () => l?.(i.value));
  }), c;
}
function ct({ label: e = "Email on approval", description: s = "", checked: t = !1, state: n = "default", labelPosition: o = "right", onChange: a } = {}) {
  const r = document.createElement("label");
  r.className = `o-switch${o === "left" ? " o-switch--left" : ""}${n !== "default" ? ` o-switch--${n}` : ""}`, r.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${t ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${n === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${e}</span>${s ? `<span class="o-switch__desc">${s}</span>` : ""}</span>`;
  const l = r.querySelector("input");
  return n === "readonly" && l.addEventListener("click", (d) => d.preventDefault()), l.addEventListener("change", () => a?.(l.checked)), r;
}
let _e = 0;
const ne = (e, s) => Number.isFinite(e) ? e.toLocaleString("en-IN", { minimumFractionDigits: s, maximumFractionDigits: s }) : "", U = (e) => {
  const s = parseFloat(String(e).replace(/,/g, ""));
  return Number.isFinite(s) ? s : NaN;
};
function dt({
  label: e = "Amount",
  value: s = "",
  placeholder: t = "0.00",
  decimals: n = 2,
  currencies: o = [],
  currency: a = "BDT",
  prefix: r = "",
  suffix: l = "",
  helper: d = "",
  state: c = "default",
  required: u = !1,
  min: i,
  max: m
} = {}) {
  const b = `o-number-${++_e}`, v = d ? `${b}-help` : "", g = document.createElement("div");
  g.className = `o-field o-number${c !== "default" ? ` o-field--${c}` : ""}`;
  const h = o.length ? `<span class="o-number__prefix"><select aria-label="Currency"${c === "readonly" || c === "disabled" ? " disabled" : ""}>${o.map((f) => `<option${f === a ? " selected" : ""}>${f}</option>`).join("")}</select>${y("chevronDown")}</span>` : "";
  g.innerHTML = `<label class="o-field__label" for="${b}">${e}${u ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${h}${!h && r ? `<span class="o-input__affix">${r}</span>` : ""}<input id="${b}" type="text" inputmode="decimal" autocomplete="off" placeholder="${t}"${v ? ` aria-describedby="${v}"` : ""}${c === "error" ? ' aria-invalid="true"' : ""}${c === "readonly" ? " readonly" : ""}${c === "disabled" ? " disabled" : ""}${u ? " required" : ""}>${l ? `<span class="o-input__affix">${l}</span>` : ""}</div>
    ${d ? `<span class="o-field__helper" id="${v}">${d}</span>` : ""}`;
  const p = g.querySelector("input");
  return p.value = s === "" ? "" : ne(U(s), n), p.addEventListener("focus", () => {
    const f = U(p.value);
    Number.isFinite(f) && (p.value = String(f));
  }), p.addEventListener("blur", () => {
    let f = U(p.value);
    if (!Number.isFinite(f)) {
      p.value = "";
      return;
    }
    i !== void 0 && (f = Math.max(i, f)), m !== void 0 && (f = Math.min(m, f)), p.value = ne(f, n);
  }), p.addEventListener("keydown", (f) => {
    if (f.key !== "ArrowUp" && f.key !== "ArrowDown") return;
    f.preventDefault();
    const $ = (Number.isFinite(U(p.value)) ? U(p.value) : 0) + (f.key === "ArrowUp" ? 1 : -1);
    p.value = String(m !== void 0 ? Math.min(m, i !== void 0 ? Math.max(i, $) : $) : i !== void 0 ? Math.max(i, $) : $);
  }), g;
}
function B({ label: e = "Badge", variant: s = "subtle", tone: t = "neutral", size: n = "sm", dot: o = !1, iconName: a = "" } = {}) {
  const r = document.createElement("span");
  return r.className = `o-badge o-badge--${s} o-badge--${t}${n === "md" ? " o-badge--md" : ""}`, r.innerHTML = `${o ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${a ? y(a) : ""}<span>${e}</span>`, r;
}
function ut({
  title: e = "Monthly budget",
  description: s = "Accounts & Finance · Nov 2026",
  body: t = "",
  size: n = "default",
  clickable: o = !1,
  href: a = "#",
  actionIcon: r = "",
  actionLabel: l = "More actions",
  primaryLabel: d = "",
  secondaryLabel: c = ""
} = {}) {
  const u = document.createElement(o ? "a" : "section");
  if (u.className = `o-card${n === "sm" ? " o-card--sm" : ""}${o ? " o-card--clickable" : ""}`, o && (u.href = a), u.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${e}</h3>${s ? `<p class="o-card__desc">${s}</p>` : ""}</div></div>`, r && !o) {
    const i = D({ label: "", variant: "ghost", startIcon: r });
    i.classList.add("o-btn--icon"), i.setAttribute("aria-label", l), i.querySelector("span")?.remove(), u.firstElementChild.append(i);
  }
  if (t) {
    const i = document.createElement("div");
    i.className = "o-card__content", typeof t == "string" ? i.innerHTML = t : i.append(t), u.append(i);
  }
  if ((d || c) && !o) {
    const i = document.createElement("div");
    i.className = "o-card__footer", c && i.append(D({ label: c, variant: "outline" })), d && i.append(D({ label: d })), u.append(i);
  }
  return u;
}
function pt({ value: e = "৳ 12,34,567", delta: s = "12%", trend: t = "up", good: n = !0, compare: o = "vs last month" } = {}) {
  const a = document.createElement("div");
  a.className = "o-stat", a.innerHTML = `<span class="o-stat__value">${e}</span><span class="o-stat__trend"></span>`;
  const r = a.querySelector(".o-stat__trend");
  return r.append(B({ label: `${t === "up" ? "▲" : "▼"} ${s}`, tone: n ? "success" : "error" })), r.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${o}</span>`), a;
}
function mt({ name: e = "Sajal Ahmed", src: s = "", size: t = "md" } = {}) {
  const n = document.createElement("span");
  n.className = `o-avatar o-avatar--${t}${s ? " o-avatar--image" : ""}`;
  const o = e.split(/\s+/).filter(Boolean).map((a) => a[0]).join("").slice(0, 2).toUpperCase();
  if (s) {
    const a = document.createElement("img");
    a.alt = e, a.src = s, a.onerror = () => {
      a.remove(), n.innerHTML = y("user");
    }, n.append(a);
  } else o ? (n.textContent = o, n.setAttribute("role", "img"), n.setAttribute("aria-label", e)) : n.innerHTML = y("user");
  return n;
}
function ge({ keys: e = "Ctrl K", size: s = "md" } = {}) {
  const t = document.createElement("span");
  return t.className = "o-kbd-group", t.innerHTML = e.split(" ").map((n) => `<kbd class="o-kbd${s === "sm" ? " o-kbd--sm" : ""}">${n}</kbd>`).join(""), t;
}
function ht({ shape: e = "line", width: s = "" } = {}) {
  const t = document.createElement("span");
  return t.className = `o-skeleton o-skeleton--${e}`, t.setAttribute("aria-hidden", "true"), s && (t.style.width = typeof s == "number" ? `${s}px` : s), t;
}
function bt({ size: e = "sm", tone: s = "brand", label: t = "Loading" } = {}) {
  const n = document.createElement("span");
  return n.className = `o-spin o-spin--${e} o-spin--${s}`, n.setAttribute("role", "status"), n.setAttribute("aria-label", t), n;
}
const ye = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function ft({ type: e = "no-data", size: s = "sm", title: t = "No vouchers yet", description: n = "Vouchers you create will appear here.", actionLabel: o = "New voucher", actionIcon: a = "plus", linkLabel: r = "" } = {}) {
  const l = document.createElement("div");
  if (l.className = `o-empty o-empty--${s}${e === "error" ? " o-empty--error" : ""}`, l.innerHTML = `<span class="o-empty__media" aria-hidden="true">${y(ye[e])}</span><div><p class="o-empty__title">${t}</p>${n ? `<p class="o-empty__desc">${n}</p>` : ""}</div>`, o || r) {
    const d = document.createElement("div");
    d.className = "o-empty__actions", o && d.append(D({ label: o, variant: "outline", startIcon: a })), r && d.append(D({ label: r, variant: "link" })), l.append(d);
  }
  return l;
}
const Ee = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function vt({
  items: e = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: s = 1,
  orientation: t = "horizontal",
  size: n = "md"
} = {}) {
  const o = document.createElement("dl");
  return o.className = `o-dl${t === "vertical" ? " o-dl--vertical" : ""}${n === "sm" ? " o-dl--sm" : ""}${s > 1 ? " o-dl--multi" : ""}`, o.style.setProperty("--dl-cols", s), e.forEach((a) => {
    const r = document.createElement("div");
    r.className = "o-dl__item", r.innerHTML = `<dt>${a.label}</dt><dd${a.type === "amount" ? ' class="o-dl__amount"' : ""}>${a.type === "link" ? `<a href="#">${a.value}</a>` : a.type === "badge" ? "" : a.value}</dd>`, a.type === "badge" && r.querySelector("dd").append(B({ label: a.value, tone: Ee[a.value] || "neutral" })), o.append(r);
  }), o;
}
let Me = 0;
function Le({ text: e = "Edit voucher", shortcut: s = "", side: t = "top" } = {}) {
  const n = document.createElement("span");
  return n.className = "o-tooltip o-tooltip--static", n.dataset.side = t, n.innerHTML = `${e}${s ? `<span class="o-tooltip__shortcut">${s}</span>` : ""}`, n;
}
function $t(e, { text: s, shortcut: t = "", side: n = "top", delay: o = 300 } = {}) {
  const a = Le({ text: s, shortcut: t, side: n });
  a.classList.remove("o-tooltip--static"), a.id = `o-tip-${++Me}`, a.setAttribute("role", "tooltip"), e.setAttribute("aria-describedby", a.id);
  let r;
  const l = () => {
    const u = e.getBoundingClientRect(), i = a.getBoundingClientRect(), m = window.scrollX, b = window.scrollY, v = 8, g = {
      top: [u.top - i.height - v, u.left + u.width / 2 - i.width / 2],
      bottom: [u.bottom + v, u.left + u.width / 2 - i.width / 2],
      left: [u.top + u.height / 2 - i.height / 2, u.left - i.width - v],
      right: [u.top + u.height / 2 - i.height / 2, u.right + v]
    }[n];
    a.style.top = `${g[0] + b}px`, a.style.left = `${Math.max(4, g[1] + m)}px`;
  }, d = () => {
    clearTimeout(r), r = setTimeout(() => {
      document.body.append(a), l();
    }, o);
  }, c = () => {
    clearTimeout(r), a.remove();
  };
  return e.addEventListener("mouseenter", d), e.addEventListener("mouseleave", c), e.addEventListener("focus", d), e.addEventListener("blur", c), e.addEventListener("keydown", (u) => {
    u.key === "Escape" && c();
  }), c;
}
function _t({ label: e = "Uploading voucher file", value: s = 50, state: t = "active", helper: n = "84 / 168 rows", size: o = "md" } = {}) {
  const a = document.createElement("div");
  a.className = `o-progress o-progress--${t}${o === "sm" ? " o-progress--sm" : ""}`;
  const r = Math.round(Math.min(100, Math.max(0, t === "success" ? 100 : s))), l = t === "success" ? y("checkCircle") : t === "error" ? y("alert") : t === "indeterminate" ? "" : `<span class="o-progress__value">${r}%</span>`;
  return a.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${e}</span>${l}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${e}"${t === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r}"`}><div class="o-progress__fill" style="width:${r}%"></div></div>
    ${n ? `<span class="o-progress__helper">${n}</span>` : ""}`, a;
}
const oe = (e) => Number(e).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), ke = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function gt({ columns: e, rows: s, selectable: t = !1, compact: n = !1, actions: o = !1, footer: a = !1, caption: r = "Journal vouchers" }) {
  let l = [...s], d = { key: null, dir: "asc" };
  const c = /* @__PURE__ */ new Set(), u = document.createElement("div");
  u.className = "o-table-wrap";
  const i = () => {
    const m = document.createElement("table");
    m.className = `o-table${n ? " o-table--compact" : ""}`;
    const b = d.key ? [...l].sort((h, p) => {
      const f = h[d.key], $ = p[d.key], k = typeof f == "number" ? f - $ : String(f).localeCompare(String($));
      return d.dir === "asc" ? k : -k;
    }) : l, v = e.map((h) => {
      const p = h.type === "number" ? ' class="o-num"' : "";
      if (!h.sortable) return `<th scope="col"${p}>${h.label}</th>`;
      const f = d.key === h.key, $ = f ? d.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${p} aria-sort="${$}"><button type="button" class="o-sort" data-key="${h.key}" data-active="${f}">${h.label}${y(f ? d.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), g = (h, p) => {
      const f = p[h.key];
      return h.type === "number" ? `<td class="o-num">${oe(f)}</td>` : h.type === "link" ? `<td><a href="#">${f}</a></td>` : h.type === "muted" ? `<td class="o-muted">${f}</td>` : h.type === "status" ? `<td data-badge="${f}"></td>` : `<td>${f}</td>`;
    };
    if (m.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${r}</caption>
      <thead><tr>${t ? '<th class="o-cell-check" data-all></th>' : ""}${v}${o ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${b.map((h, p) => `<tr data-i="${l.indexOf(h)}" aria-selected="${c.has(l.indexOf(h))}">${t ? '<td class="o-cell-check" data-check></td>' : ""}${e.map((f) => g(f, h)).join("")}${o ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${h[e[0].key]}">${y("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${h[e[0].key]}">${y("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${h[e[0].key]}">${y("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${a ? `<tfoot><tr>${t ? "<td></td>" : ""}${e.map((h, p) => h.type === "number" ? `<td class="o-num">${oe(l.reduce((f, $) => f + $[h.key], 0))}</td>` : `<td>${p === 0 ? "Total" : ""}</td>`).join("")}${o ? "<td></td>" : ""}</tr></tfoot>` : ""}`, m.querySelectorAll("[data-badge]").forEach((h) => h.append(B({ label: h.dataset.badge, tone: ke[h.dataset.badge] || "neutral" }))), t) {
      const h = ae({ label: "", checked: c.size === 0 ? !1 : c.size === l.length ? !0 : "indeterminate" });
      h.querySelector("input").setAttribute("aria-label", "Select all rows"), h.querySelector("input").addEventListener("change", (p) => {
        l.forEach((f, $) => p.target.checked ? c.add($) : c.delete($)), i();
      }), m.querySelector("[data-all]").append(h), m.querySelectorAll("[data-check]").forEach((p) => {
        const f = Number(p.parentElement.dataset.i), $ = ae({ label: "", checked: c.has(f) });
        $.querySelector("input").setAttribute("aria-label", `Select ${l[f][e[0].key]}`), $.querySelector("input").addEventListener("change", (k) => {
          k.target.checked ? c.add(f) : c.delete(f), i();
        }), p.append($);
      });
    }
    m.querySelectorAll(".o-sort").forEach((h) => h.addEventListener("click", () => {
      const p = h.dataset.key;
      d = { key: p, dir: d.key === p && d.dir === "asc" ? "desc" : "asc" }, i(), u.querySelector(`.o-sort[data-key="${p}"]`).focus();
    })), u.replaceChildren(m);
  };
  return i(), u;
}
let xe = 0;
function yt({ total: e = 42, page: s = 1, perPage: t = 10, perPageOptions: n = [10, 20, 50], noun: o = "bookings", onChange: a } = {}) {
  const r = document.createElement("nav");
  r.className = "o-pagination", r.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++xe}`;
  let d = { page: s, perPage: t };
  const c = () => {
    const u = Math.max(1, Math.ceil(e / d.perPage));
    d.page = Math.min(Math.max(1, d.page), u);
    const i = e ? (d.page - 1) * d.perPage + 1 : 0, m = Math.min(e, d.page * d.perPage);
    r.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${i}–${m} of ${e} ${o}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${n.map((b) => `<option${b === d.perPage ? " selected" : ""}>${b}</option>`).join("")}</select>${y("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${d.page} of ${u}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${d.page === 1 ? " disabled" : ""}>${y("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${d.page === u ? " disabled" : ""}>${y("chevronRight")}</button>
      </div>`, r.querySelector("select").addEventListener("change", (b) => {
      d = { page: 1, perPage: Number(b.target.value) }, c(), a?.(d), r.querySelector("select").focus();
    }), r.querySelectorAll("[data-dir]").forEach((b) => b.addEventListener("click", () => {
      d.page += Number(b.dataset.dir), c(), a?.(d);
      const v = r.querySelector(`[data-dir="${b.dataset.dir}"]`);
      (v.disabled ? r.querySelector("[data-dir]:not([disabled])") : v)?.focus();
    }));
  };
  return c(), r;
}
const we = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function Et({
  tone: e = "info",
  title: s = "Bank statement imported",
  description: t = "42 entries matched, 3 need review.",
  showIcon: n = !0,
  actionLabel: o = "",
  closable: a = !0
} = {}) {
  const r = document.createElement("div");
  if (r.className = `o-alert o-alert--${e}`, r.setAttribute("role", e === "error" || e === "warning" ? "alert" : "status"), r.innerHTML = `${n ? `<span class="o-alert__icon">${y(we[e])}</span>` : ""}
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
const se = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function Ae({ type: e = "success", title: s = "Voucher posted", description: t = "JV-0142 was posted to the general ledger.", actionLabel: n = "", onAction: o, onClose: a } = {}) {
  const r = document.createElement("div");
  r.className = `o-toast o-toast--${e}`, r.setAttribute("role", e === "error" ? "alert" : "status");
  const l = e === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : se[e] ? y(se[e]) : "";
  if (r.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${s}</p>${t ? `<p class="o-toast__desc">${t}</p>` : ""}</div>`, n) {
    const c = D({ label: n, variant: "outline" });
    c.classList.add("o-toast__action"), c.addEventListener("click", () => {
      o?.(), a?.();
    }), r.querySelector(".o-toast__content").append(c);
  }
  const d = D({ label: "", variant: "ghost", startIcon: "x" });
  return d.classList.add("o-btn--icon"), d.setAttribute("aria-label", "Close"), d.querySelector("span")?.remove(), d.addEventListener("click", () => a?.()), r.append(d), r;
}
function Mt({ duration: e = 5e3, ...s } = {}) {
  let t = document.querySelector(".o-toaster");
  t || (t = document.createElement("section"), t.className = "o-toaster", t.setAttribute("aria-label", "Notifications"), document.body.append(t));
  let n;
  const o = () => {
    clearTimeout(n), a.classList.add("is-leaving"), setTimeout(() => a.remove(), 160);
  }, a = Ae({ ...s, onClose: o });
  t.append(a);
  const r = () => {
    s.type !== "loading" && e && (n = setTimeout(o, e));
  };
  return a.addEventListener("mouseenter", () => clearTimeout(n)), a.addEventListener("mouseleave", r), r(), o;
}
let Se = 0;
const Ne = () => {
  const e = D({ label: "", variant: "ghost", startIcon: "x" });
  return e.classList.add("o-btn--icon"), e.setAttribute("aria-label", "Close"), e.querySelector("span")?.remove(), e;
};
function R(e, {
  label: s = "",
  title: t = "Dialog title",
  description: n = "",
  body: o = "",
  primaryLabel: a = "Save",
  cancelLabel: r = "Cancel",
  tertiaryLabel: l = "",
  destructive: d = !1,
  footer: c = !0,
  closable: u = !0,
  onPrimary: i,
  onClose: m,
  prefix: b = "o-dialog"
} = {}) {
  const v = `${b}-${++Se}`;
  e.setAttribute("aria-labelledby", `${v}-title`), n && e.setAttribute("aria-describedby", `${v}-desc`), e.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${s ? `<p class="o-dialog__label">${s}</p>` : ""}<h2 class="o-dialog__title" id="${v}-title">${t}</h2>${n ? `<p class="o-dialog__desc" id="${v}-desc">${n}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const g = e.querySelector(".o-dialog__body");
  if (typeof o == "string" ? g.innerHTML = o : o && g.append(o), o || g.remove(), u) {
    const h = Ne();
    h.addEventListener("click", () => m?.()), e.querySelector("header").append(h);
  }
  if (c) {
    const h = document.createElement("footer");
    h.className = "o-dialog__footer", l && h.append(D({ label: l, variant: "ghost" }));
    const p = document.createElement("span");
    if (p.className = "o-dialog__spacer", h.append(p), r) {
      const $ = D({ label: r, variant: "outline" });
      $.addEventListener("click", () => m?.()), h.append($);
    }
    const f = D({ label: a, variant: d ? "destructive" : "primary" });
    f.addEventListener("click", () => i?.()), h.append(f), e.append(h);
  }
  return e;
}
function Lt({ size: e = "md", ...s } = {}) {
  const t = document.createElement("div");
  return t.className = `o-dialog o-dialog--${e}`, t.setAttribute("role", "dialog"), R(t, s);
}
function kt({ size: e = "md", onPrimary: s, onClose: t, ...n } = {}) {
  const o = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-dialog--${e}`;
  const r = () => {
    a.close();
  };
  return a.addEventListener("close", () => {
    a.remove(), t?.(), o?.focus?.();
  }), R(a, { ...n, onClose: r, onPrimary: () => {
    s?.(), r();
  } }), document.body.append(a), a.showModal(), r;
}
const De = { destructive: "trash", warning: "triangle", info: "info" }, ce = (e, s) => (e.classList.add("o-alert-dialog", `o-alert-dialog--${s}`), e.querySelector(".o-dialog__header").insertAdjacentHTML("afterbegin", `<span class="o-alert-dialog__icon" aria-hidden="true">${y(De[s])}</span>`), e);
function xt({ tone: e = "destructive", title: s = "Delete JV-0142?", description: t = "This removes the voucher and its 3 lines. You can't undo this.", actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  const a = document.createElement("div");
  return a.className = "o-dialog", a.setAttribute("role", "alertdialog"), R(a, { title: s, description: t, primaryLabel: n, cancelLabel: o, destructive: e === "destructive", closable: !1 }), ce(a, e);
}
function wt({ tone: e = "destructive", title: s, description: t, actionLabel: n = "Delete", cancelLabel: o = "Cancel" } = {}) {
  return new Promise((a) => {
    const r = document.activeElement, l = document.createElement("dialog");
    l.className = "o-dialog", l.setAttribute("role", "alertdialog");
    let d = !1;
    R(l, {
      title: s,
      description: t,
      primaryLabel: n,
      cancelLabel: o,
      destructive: e === "destructive",
      closable: !1,
      onClose: () => l.close(),
      onPrimary: () => {
        d = !0, l.close();
      }
    }), ce(l, e), l.addEventListener("close", () => {
      l.remove(), r?.focus?.(), a(d);
    }), document.body.append(l), l.showModal(), l.querySelector(".o-dialog__footer .o-btn--outline")?.focus();
  });
}
function Te({ items: e = [{ label: "Edit", icon: "pencil" }, { label: "Duplicate", icon: "copy", shortcut: "Ctrl D" }, { label: "Export PDF", icon: "download" }, { divider: !0 }, { label: "Delete", icon: "trash", destructive: !0 }], label: s = "Actions" } = {}) {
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
    if (o.className = `o-menu__item${n.destructive ? " o-menu__item--destructive" : ""}`, o.setAttribute("role", "menuitem"), o.tabIndex = -1, n.disabled && o.setAttribute("aria-disabled", "true"), o.innerHTML = `${n.icon ? y(n.icon) : ""}<span class="o-menu__label"><span>${n.label}</span>${n.description ? `<span class="o-menu__desc">${n.description}</span>` : ""}</span>`, n.shortcut) {
      const a = ge({ keys: n.shortcut, size: "sm" });
      o.append(a);
    }
    o._onSelect = n.onSelect, t.append(o);
  }), t;
}
function At(e, s = {}) {
  e.setAttribute("aria-haspopup", "menu"), e.setAttribute("aria-expanded", "false");
  let t = null;
  const n = () => [...t.querySelectorAll('.o-menu__item:not([aria-disabled="true"])')], o = (l = !0) => {
    t && (t.remove(), t = null, e.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", a, !0), l && e.focus());
  }, a = (l) => {
    t && !t.contains(l.target) && !e.contains(l.target) && o(!1);
  }, r = (l = !0) => {
    t = Te(s), t.classList.add("o-menu--floating"), document.body.append(t);
    const d = e.getBoundingClientRect();
    t.style.top = `${d.bottom + window.scrollY + 4}px`, t.style.left = `${Math.min(d.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - t.offsetWidth - 8)}px`, e.setAttribute("aria-expanded", "true");
    const c = n();
    (l ? c[0] : c.at(-1))?.focus(), t.addEventListener("keydown", (u) => {
      const i = n(), m = i.indexOf(document.activeElement);
      u.key === "ArrowDown" && (u.preventDefault(), i[(m + 1) % i.length].focus()), u.key === "ArrowUp" && (u.preventDefault(), i[(m - 1 + i.length) % i.length].focus()), u.key === "Home" && (u.preventDefault(), i[0].focus()), u.key === "End" && (u.preventDefault(), i.at(-1).focus()), (u.key === "Escape" || u.key === "Tab") && (u.preventDefault(), o()), (u.key === "Enter" || u.key === " ") && (u.preventDefault(), document.activeElement.click());
    }), t.addEventListener("click", (u) => {
      const i = u.target.closest(".o-menu__item");
      if (!i || i.getAttribute("aria-disabled") === "true") return;
      const m = i._onSelect;
      o(), m?.();
    }), setTimeout(() => document.addEventListener("pointerdown", a, !0));
  };
  return e.addEventListener("click", () => t ? o() : r()), e.addEventListener("keydown", (l) => {
    l.key === "ArrowDown" && (l.preventDefault(), t || r(!0)), l.key === "ArrowUp" && (l.preventDefault(), t || r(!1));
  }), { close: o };
}
let qe = 0;
function Ce({
  options: e = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging"],
  selection: s = "single",
  selected: t = ["Theta Dye Works"],
  addNewLabel: n = "",
  emptyText: o = "No matches",
  label: a = "Options",
  onChange: r
} = {}) {
  const l = `o-opts-${++qe}`, d = document.createElement("ul");
  d.className = "o-options", d.id = l, d.setAttribute("role", "listbox"), d.setAttribute("aria-label", a), s === "multiple" && d.setAttribute("aria-multiselectable", "true");
  let c = new Set(t);
  const u = e.map((m) => typeof m == "string" ? { label: m, value: m } : { value: m.label, ...m }), i = () => {
    if (d.innerHTML = "", u.length || (d.innerHTML = `<li class="o-options__empty" role="presentation">${o}</li>`), u.forEach((m, b) => {
      const v = document.createElement("li");
      v.className = "o-option", v.id = `${l}-${b}`, v.setAttribute("role", "option"), v.setAttribute("aria-selected", String(c.has(m.value))), m.disabled && v.setAttribute("aria-disabled", "true"), v.innerHTML = `<span class="o-menu__label">${m.label}</span>${y("check", "o-icon o-option__check")}`, v.addEventListener("mousedown", (g) => g.preventDefault()), v.addEventListener("click", () => {
        m.disabled || (s === "multiple" ? c.has(m.value) ? c.delete(m.value) : c.add(m.value) : c = /* @__PURE__ */ new Set([m.value]), i(), r?.(s === "multiple" ? [...c] : m.value));
      }), d.append(v);
    }), n) {
      const m = document.createElement("li");
      m.className = "o-option o-option--add", m.setAttribute("role", "option"), m.setAttribute("aria-selected", "false"), m.innerHTML = `${y("plus")}<span class="o-menu__label">${n}</span>`, d.append(m);
    }
  };
  return d.setOptions = (m) => {
    u.splice(0, u.length, ...m.map((b) => typeof b == "string" ? { label: b, value: b } : { value: b.label, ...b })), i();
  }, d.setSelected = (m) => {
    c = new Set(m), i();
  }, i(), d;
}
function St({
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
    const d = a.state === "complete" ? y("check") : a.state === "error" ? y("x") : a.state === "current" ? "" : String(r + 1);
    l.innerHTML = `<div class="o-step__track"><span class="o-step__dot" aria-hidden="true">${d}</span><span class="o-step__line"></span></div>
      <div class="o-step__text"><span class="o-step__label">${a.label}<span style="position:absolute;left:-9999px">, ${o[a.state]}</span></span>${a.helper ? `<span class="o-step__helper">${a.helper}</span>` : ""}</div>`, n.append(l);
  }), n;
}
const He = { created: "plus", updated: "pencil", approved: "check", rejected: "x" };
function Nt({
  items: e = [{ type: "approved", title: "Rahim approved the booking", meta: "Approval 1 of 3 · Today, 10:42" }, { type: "updated", title: "Sajal updated the booking · Rev. 1", meta: "Finish qty 10.76 → 12.00 kg · Yesterday, 16:05" }, { type: "rejected", title: "Karim rejected the booking", meta: "Reason: quantity mismatch · Yesterday, 11:20" }, { type: "created", title: "Sajal created the booking", meta: "08 Jul 2024, 09:15" }],
  label: s = "History"
} = {}) {
  const t = document.createElement("ol");
  return t.className = "o-timeline", t.setAttribute("aria-label", s), t.innerHTML = e.map((n) => `<li class="o-tl-item o-tl-item--${n.type}"><div class="o-tl-item__track"><span class="o-tl-item__dot" aria-hidden="true">${y(He[n.type])}</span><span class="o-tl-item__line"></span></div>
    <div class="o-tl-item__text"><span class="o-tl-item__title">${n.title}</span>${n.meta ? `<span class="o-tl-item__meta">${n.meta}</span>` : ""}</div></li>`).join(""), t;
}
function Dt({ title: e = "Bank details", description: s = "Payments are made from this account.", fields: t = [], columns: n = 1 } = {}) {
  const o = document.createElement("fieldset");
  o.className = "o-fieldset", o.innerHTML = `<legend class="o-fieldset__legend"><span class="o-fieldset__title">${e}</span>${s ? `<span class="o-fieldset__desc">${s}</span>` : ""}</legend><div class="o-fieldset__content"></div>`;
  const a = o.querySelector(".o-fieldset__content");
  return a.style.setProperty("--fs-cols", n), t.forEach((r) => a.append(r)), o;
}
function Tt({ size: e = "md", ...s } = {}) {
  const t = document.createElement("div");
  return t.className = `o-dialog o-sheet o-dialog--${e}`, t.setAttribute("role", "dialog"), R(t, { prefix: "o-sheet", ...s });
}
function qt({ size: e = "md", onPrimary: s, onClose: t, ...n } = {}) {
  const o = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-sheet o-dialog--${e}`;
  const r = () => a.close();
  return a.addEventListener("close", () => {
    a.remove(), t?.(), o?.focus?.();
  }), R(a, { prefix: "o-sheet", ...n, onClose: r, onPrimary: () => {
    s?.(), r();
  } }), document.body.append(a), a.showModal(), r;
}
function Pe({ items: e = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const s = document.createElement("nav");
  return s.className = "o-breadcrumb", s.setAttribute("aria-label", "Breadcrumb"), s.innerHTML = `<ol>${e.map((t, n) => n < e.length - 1 ? `<li><a href="#">${t}</a>${y("chevronRight")}</li>` : `<li><span aria-current="page">${t}</span></li>`).join("")}</ol>`, s;
}
function Fe({ tabs: e = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: s = 0, onChange: t, label: n = "Sections" } = {}) {
  const o = document.createElement("div");
  o.className = "o-tabs", o.setAttribute("role", "tablist"), o.setAttribute("aria-label", n);
  const a = (r, l) => {
    o.querySelectorAll(".o-tab").forEach((d, c) => {
      d.setAttribute("aria-selected", String(r === c)), d.tabIndex = r === c ? 0 : -1, r === c && l && d.focus();
    }), t?.(r);
  };
  return e.forEach((r, l) => {
    const d = document.createElement("button");
    d.type = "button", d.className = "o-tab", d.setAttribute("role", "tab"), d.textContent = r.label, r.count !== void 0 && d.append(B({ label: String(r.count), tone: "neutral" })), d.addEventListener("click", () => a(l)), d.addEventListener("keydown", (c) => {
      const u = e.length;
      c.key === "ArrowRight" && (c.preventDefault(), a((l + 1) % u, !0)), c.key === "ArrowLeft" && (c.preventDefault(), a((l - 1 + u) % u, !0)), c.key === "Home" && (c.preventDefault(), a(0, !0)), c.key === "End" && (c.preventDefault(), a(u - 1, !0));
    }), o.append(d);
  }), o.querySelectorAll(".o-tab").forEach((r, l) => {
    r.setAttribute("aria-selected", String(l === s)), r.tabIndex = l === s ? 0 : -1;
  }), o;
}
function Ct({
  breadcrumb: e = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: s = "Journal voucher JV-0142",
  status: t = "Draft",
  statusTone: n = "warning",
  meta: o = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: a = "Save draft",
  primaryLabel: r = "Submit for approval",
  primaryIcon: l = "send",
  showMore: d = !0,
  tabs: c = !0
} = {}) {
  const u = document.createElement("header");
  u.className = `o-page-header${c ? "" : " o-page-header--no-tabs"}`, e?.length && u.append(Pe({ items: e }));
  const i = document.createElement("div");
  i.className = "o-page-header__row", i.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${s}</h1></div><div class="o-page-header__actions"></div>`, t && i.firstElementChild.append(B({ label: t, tone: n, size: "md" }));
  const m = i.lastElementChild;
  if (d) {
    const b = D({ label: "", variant: "outline", startIcon: "more" });
    b.classList.add("o-btn--icon"), b.setAttribute("aria-label", "More actions"), b.querySelector("span")?.remove(), m.append(b);
  }
  if (a && m.append(D({ label: a, variant: "outline" })), r && m.append(D({ label: r, startIcon: l })), u.append(i), o) {
    const b = document.createElement("p");
    b.className = "o-page-header__meta", b.textContent = o, u.append(b);
  }
  return c && u.append(Fe(Array.isArray(c) ? { tabs: c } : {})), u;
}
const Ie = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], je = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger" },
  { group: "Reports" }
];
function Ht({ brand: e = "Kestrel", product: s = "ERP", modules: t = Ie, activeModule: n = 1, title: o = "Accounts & Finance", nav: a = je } = {}) {
  const r = document.createElement("aside");
  r.className = "o-sidebar", r.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${e[0]}</span>${e} <span>${s}</span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${t.map(([c, u], i) => `<button type="button" class="o-rail-item"${i === n ? ' aria-current="true"' : ""}>${y(c)}<span>${u}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${o}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${o}</h2></div><div data-nav></div></nav></div>`;
  const l = D({ label: "", variant: "ghost", startIcon: "panel" });
  l.classList.add("o-btn--icon"), l.setAttribute("aria-label", "Collapse sidebar"), l.querySelector("span")?.remove(), r.querySelector(".o-sidebar__head").append(l);
  const d = r.querySelector("[data-nav]");
  return a.forEach((c, u) => {
    if (c.group) {
      const b = document.createElement("p");
      b.className = "o-sidebar__group", b.textContent = c.group, d.append(b);
      return;
    }
    if (!c.items) {
      const b = document.createElement("a");
      b.href = "#", b.className = "o-side-item", b.innerHTML = `<span>${c.label}</span>`, c.current && b.setAttribute("aria-current", "page"), d.append(b);
      return;
    }
    const i = document.createElement("button");
    i.type = "button", i.className = "o-side-item", i.setAttribute("aria-expanded", String(!!c.open)), i.setAttribute("aria-controls", `o-tree-${u}`), i.innerHTML = `<span>${c.label}</span>${y("chevronDown")}`;
    const m = document.createElement("ul");
    m.className = "o-side-tree", m.id = `o-tree-${u}`, m.hidden = !c.open, c.items.forEach((b) => {
      const v = document.createElement("li");
      v.innerHTML = `<a href="#" class="o-side-sub"${b.current ? ' aria-current="page"' : ""}><span>${b.label}</span></a>`, b.count && v.querySelector("span").append(B({ label: String(b.count), tone: "neutral" })), m.append(v);
    }), i.addEventListener("click", () => {
      const b = i.getAttribute("aria-expanded") !== "true";
      i.setAttribute("aria-expanded", String(b)), m.hidden = !b;
    }), d.append(i, m);
  }), r.querySelectorAll(".o-rail-item").forEach((c) => c.addEventListener("click", () => {
    r.querySelectorAll(".o-rail-item").forEach((u) => u.removeAttribute("aria-current")), c.setAttribute("aria-current", "true");
  })), r;
}
function Pt({ placeholder: e = "Search vouchers, ledgers, parties…", notifications: s = 12, name: t = "Sajal Ahmed", role: n = "Accountant" } = {}) {
  const o = document.createElement("header");
  o.className = "o-header";
  const a = t.split(" ").map((c) => c[0]).join("").slice(0, 2).toUpperCase();
  o.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${y("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${e}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${a}</span><span class="o-user__text"><span class="o-user__name">${t}</span><span class="o-user__role">${n}</span></span>${y("chevronDown")}</button></div>`;
  const r = D({ label: "", variant: "ghost", startIcon: "bell" });
  r.classList.add("o-btn--icon"), r.querySelector("span")?.remove(), r.setAttribute("aria-label", s ? `Notifications, ${s} unread` : "Notifications");
  const l = o.querySelector(".o-notify");
  if (l.append(r), s) {
    const c = document.createElement("span");
    c.className = "o-notify__badge", c.setAttribute("aria-hidden", "true"), c.textContent = s > 99 ? "99+" : s, l.append(c);
  }
  const d = o.querySelector("input");
  return document.addEventListener("keydown", (c) => {
    (c.ctrlKey || c.metaKey) && c.key.toLowerCase() === "k" && o.isConnected && (c.preventDefault(), d.focus());
  }), o;
}
let Be = 0;
function Ft({
  label: e = "Party",
  options: s = ["Zeta Fabrics", "Theta Dye Works", "Iota Textiles", "Kappa Accessories", "Lambda Packaging", "Mu Trims", "Nu Labels"],
  value: t = "",
  placeholder: n = "Search…",
  helper: o = "",
  state: a = "default",
  required: r = !1,
  addNewLabel: l = "",
  onChange: d,
  onAddNew: c
} = {}) {
  const u = `o-combo-${++Be}`, i = document.createElement("div");
  i.className = `o-field o-combobox${a !== "default" ? ` o-field--${a}` : ""}`;
  const m = a === "disabled" || a === "readonly";
  i.innerHTML = `<label class="o-field__label" for="${u}">${e}${r ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input o-combobox__control"><input id="${u}" role="combobox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" placeholder="${n}" value="${t}"${a === "disabled" ? " disabled" : ""}${a === "readonly" ? " readonly" : ""}${a === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-combobox__toggle" tabindex="-1" aria-label="Show options"${m ? " disabled" : ""}>${y("chevronDown")}</button></div>
    ${o ? `<span class="o-field__helper">${o}</span>` : ""}`;
  const b = i.querySelector("input"), v = i.querySelector(".o-combobox__control");
  let g = t, h = -1;
  const p = Ce({ options: s, selected: t ? [t] : [], label: e, addNewLabel: "", onChange: (_) => S(_) });
  p.classList.add("o-options--floating", "o-combobox__list"), p.hidden = !0, b.setAttribute("aria-controls", p.id), i.append(p);
  const f = () => [...p.querySelectorAll(".o-option")], $ = (_) => {
    const N = f();
    N.forEach((A) => A.classList.remove("is-active")), h = N.length ? (_ + N.length) % N.length : -1, h >= 0 && (N[h].classList.add("is-active"), b.setAttribute("aria-activedescendant", N[h].id || ""), N[h].scrollIntoView({ block: "nearest" }));
  }, k = () => {
    const _ = b.value.trim().toLowerCase(), N = s.filter((A) => A.toLowerCase().includes(_));
    if (p.setOptions(N), p.setSelected(g ? [g] : []), l && _ && !s.some((A) => A.toLowerCase() === _)) {
      const A = document.createElement("li");
      A.className = "o-option o-option--add", A.id = `${p.id}-add`, A.setAttribute("role", "option"), A.setAttribute("aria-selected", "false"), A.innerHTML = `${y("plus")}<span class="o-menu__label">${l.replace("{query}", b.value.trim())}</span>`, A.addEventListener("mousedown", (E) => E.preventDefault()), A.addEventListener("click", () => {
        const E = b.value.trim();
        M(), c?.(E);
      }), p.append(A);
    }
    !N.length && !p.querySelector(".o-option--add") && (p.innerHTML = `<li class="o-options__empty" role="presentation">No matches for “${b.value.trim()}”</li>`), $(N.indexOf(g) >= 0 ? N.indexOf(g) : 0);
  }, L = () => {
    m || !p.hidden || (p.hidden = !1, b.setAttribute("aria-expanded", "true"), i.classList.add("is-open"), k());
  }, M = () => {
    p.hidden = !0, b.setAttribute("aria-expanded", "false"), b.removeAttribute("aria-activedescendant"), i.classList.remove("is-open");
  };
  function S(_) {
    g = _, b.value = _, M(), d?.(_);
  }
  return b.addEventListener("focus", L), b.addEventListener("click", L), b.addEventListener("input", () => {
    L(), k();
  }), b.addEventListener("blur", () => {
    M(), s.includes(b.value) || (b.value = g);
  }), b.addEventListener("keydown", (_) => {
    _.key === "ArrowDown" ? (_.preventDefault(), p.hidden ? L() : $(h + 1)) : _.key === "ArrowUp" ? (_.preventDefault(), $(h - 1)) : _.key === "Enter" && !p.hidden && h >= 0 ? (_.preventDefault(), f()[h].click()) : _.key === "Escape" && (M(), b.value = g);
  }), i.querySelector(".o-combobox__toggle").addEventListener("mousedown", (_) => {
    _.preventDefault(), p.hidden ? (b.focus(), L()) : M();
  }), v.addEventListener("mousedown", (_) => {
    _.target === v && (_.preventDefault(), b.focus());
  }), i;
}
let Re = 0;
const Z = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], Ve = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], C = (e, s) => e && s && e.toDateString() === s.toDateString(), re = (e) => e ? `${String(e.getDate()).padStart(2, "0")}/${String(e.getMonth() + 1).padStart(2, "0")}/${e.getFullYear()}` : "", Ue = (e) => {
  const s = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());
  if (!s) return null;
  const t = new Date(+s[3], +s[2] - 1, +s[1]);
  return t.getMonth() === +s[2] - 1 ? t : null;
};
function Ye({ type: e = "single", value: s = null, month: t = null, min: n = null, max: o = null, today: a = /* @__PURE__ */ new Date(), showFooter: r = !0, onChange: l } = {}) {
  const d = document.createElement("div");
  d.className = "o-calendar";
  let c = e === "range" ? s || [null, null] : s;
  const u = t || (e === "range" ? c[0] : c) || a;
  let i = new Date(u.getFullYear(), u.getMonth(), 1), m = (e === "range" ? c[0] : c) || a;
  const b = (h) => n && h < new Date(n.toDateString()) || o && h > o, v = (h) => {
    const p = i.getFullYear(), f = i.getMonth(), $ = new Date(p, f, 1 - new Date(p, f, 1).getDay()), k = Array.from({ length: 42 }, (S, _) => new Date($.getFullYear(), $.getMonth(), $.getDate() + _)), [L, M] = e === "range" ? c : [c, null];
    d.innerHTML = `<div class="o-calendar__body"><div class="o-calendar__head">
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="-1" aria-label="Previous month">${y("chevronLeft")}</button>
      <span class="o-calendar__title" aria-live="polite">${Z[f]} ${p}</span>
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-nav="1" aria-label="Next month">${y("chevronRight")}</button></div>
      <table class="o-calendar__grid" role="grid" aria-label="${Z[f]} ${p}"><thead><tr>${Ve.map((S) => `<th scope="col" abbr="${S}">${S}</th>`).join("")}</tr></thead><tbody>
      ${[0, 1, 2, 3, 4, 5].map((S) => `<tr>${k.slice(S * 7, S * 7 + 7).map((_) => {
      const N = C(_, L) || C(_, M), A = L && M && _ > L && _ < M, E = ["o-calendar__day", _.getMonth() !== f && "is-outside", N && "is-selected", A && "is-in-range", C(_, L) && M && "is-range-start", C(_, M) && "is-range-end", C(_, a) && "is-today"].filter(Boolean).join(" ");
      return `<td role="gridcell" class="${A || M && (C(_, L) || C(_, M)) ? "o-calendar__cell--range" : ""}${C(_, L) && M ? " is-start" : ""}${C(_, M) ? " is-end" : ""}"><button type="button" class="${E}" data-date="${_.toISOString()}" tabindex="${C(_, m) ? 0 : -1}" aria-pressed="${N}"${b(_) ? " disabled" : ""} aria-label="${_.getDate()} ${Z[_.getMonth()]} ${_.getFullYear()}">${_.getDate()}</button></td>`;
    }).join("")}</tr>`).join("")}</tbody></table></div>
      ${r ? '<div class="o-calendar__footer"><button type="button" class="o-btn o-btn--ghost" data-act="today">Today</button><button type="button" class="o-btn o-btn--ghost" data-act="clear">Clear</button></div>' : ""}`, h && d.querySelector('.o-calendar__day[tabindex="0"]')?.focus();
  }, g = (h) => {
    if (e === "range") {
      const [p, f] = c;
      c = !p || f || h < p ? [h, null] : [p, h];
    } else c = h;
    m = h, v(!0), l?.(c);
  };
  return d.addEventListener("click", (h) => {
    const p = h.target.closest("[data-nav]"), f = h.target.closest(".o-calendar__day"), $ = h.target.closest("[data-act]");
    p ? (i = new Date(i.getFullYear(), i.getMonth() + +p.dataset.nav, 1), v()) : f ? g(new Date(f.dataset.date)) : $?.dataset.act === "today" ? (i = new Date(a.getFullYear(), a.getMonth(), 1), g(new Date(a.toDateString()))) : $?.dataset.act === "clear" && (c = e === "range" ? [null, null] : null, v(), l?.(c));
  }), d.addEventListener("keydown", (h) => {
    if (!h.target.classList.contains("o-calendar__day")) return;
    const p = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[h.key];
    if (!p && h.key !== "PageUp" && h.key !== "PageDown") return;
    h.preventDefault();
    const f = new Date(h.target.dataset.date);
    m = p ? new Date(f.getFullYear(), f.getMonth(), f.getDate() + p) : new Date(f.getFullYear(), f.getMonth() + (h.key === "PageUp" ? -1 : 1), f.getDate()), i = new Date(m.getFullYear(), m.getMonth(), 1), v(!0);
  }), d.setValue = (h) => {
    c = h, v();
  }, v(), d;
}
function It({ label: e = "Date", value: s = null, placeholder: t = "DD/MM/YYYY", helper: n = "", state: o = "default", required: a = !1, min: r = null, max: l = null, today: d, onChange: c } = {}) {
  const u = `o-date-${++Re}`, i = document.createElement("div");
  i.className = `o-field o-date-picker${o !== "default" ? ` o-field--${o}` : ""}`;
  const m = o === "disabled" || o === "readonly";
  i.innerHTML = `<label class="o-field__label" for="${u}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input"><input id="${u}" inputmode="numeric" placeholder="${t}" value="${re(s)}"${o === "disabled" ? " disabled" : ""}${o === "readonly" ? " readonly" : ""}${o === "error" ? ' aria-invalid="true"' : ""}>
      <button type="button" class="o-date-picker__toggle" aria-label="Choose date" aria-haspopup="dialog" aria-expanded="false"${m ? " disabled" : ""}>${y("calendar")}</button></div>
    <span class="o-field__helper"${n ? "" : " hidden"}>${n}</span>`;
  const b = i.querySelector("input"), v = i.querySelector(".o-date-picker__toggle"), g = i.querySelector(".o-field__helper");
  let h = s;
  const p = document.createElement("div");
  p.className = "o-date-picker__popover", p.setAttribute("role", "dialog"), p.setAttribute("aria-label", `Choose ${e.toLowerCase()}`), p.hidden = !0;
  const f = Ye({ value: h, min: r, max: l, today: d, onChange: (M) => {
    $(M), M && (L(), b.focus());
  } });
  p.append(f), i.append(p);
  const $ = (M) => {
    h = M, b.value = re(M), c?.(M);
  }, k = () => {
    p.hidden = !1, v.setAttribute("aria-expanded", "true"), f.setValue(h), (f.querySelector(".o-calendar__day.is-selected") || f.querySelector('.o-calendar__day[tabindex="0"]'))?.focus();
  }, L = () => {
    p.hidden = !0, v.setAttribute("aria-expanded", "false");
  };
  return v.addEventListener("click", () => p.hidden ? k() : L()), p.addEventListener("keydown", (M) => {
    M.key === "Escape" && (L(), v.focus());
  }), document.addEventListener("mousedown", (M) => {
    !p.hidden && !i.contains(M.target) && L();
  }), b.addEventListener("blur", () => {
    if (!b.value.trim()) {
      $(null);
      return;
    }
    const M = Ue(b.value), S = !M || r && M < r || l && M > l;
    i.classList.toggle("o-field--error", !!S), b.toggleAttribute("aria-invalid", !!S), g.hidden = !S && !n, g.textContent = S ? M ? "This date is outside the allowed range" : "Use DD/MM/YYYY, for example 05/11/2026" : n, S || $(M);
  }), i;
}
let ze = 0;
const O = (e) => e >= 1048576 ? `${(e / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
function J({ name: e = "Rahman_invoice_Nov.pdf", bytes: s = 2097152, progress: t = 50, state: n = "uploading", error: o = "Upload failed. Check your connection and try again.", onRemove: a, onRetry: r } = {}) {
  const l = document.createElement("li");
  l.className = `o-file-item o-file-item--${n}`;
  const d = n === "uploading" ? `${O(s * t / 100)} of ${O(s)} · ${t}%` : n === "error" ? o : O(s);
  return l.innerHTML = `${y(n === "error" ? "alert" : "file", "o-icon o-file-item__icon")}
    <div class="o-file-item__body"><span class="o-file-item__name">${e}</span>
      ${n === "uploading" ? `<div class="o-progress" role="progressbar" aria-label="Uploading ${e}" aria-valuenow="${t}" aria-valuemin="0" aria-valuemax="100"><div class="o-progress__track"><div class="o-progress__fill" style="width:${t}%"></div></div></div>` : ""}
      <span class="o-file-item__meta"${n === "error" ? ' role="alert"' : ""}>${d}</span></div>
    <div class="o-file-item__actions">
      ${n === "error" ? '<button type="button" class="o-btn o-btn--ghost" data-act="retry">Retry</button>' : ""}
      <button type="button" class="o-btn o-btn--ghost o-btn--icon" data-act="remove" aria-label="${n === "uploading" ? "Cancel upload of" : "Remove"} ${e}">${y(n === "uploading" ? "x" : "trash")}</button></div>`, l.querySelector('[data-act="remove"]').addEventListener("click", () => {
    a?.(), l.remove();
  }), l.querySelector('[data-act="retry"]')?.addEventListener("click", () => r?.()), l;
}
function jt({ label: e = "Attachments", helper: s = "PDF, JPG, PNG, XLSX up to 10 MB each", accept: t = ".pdf,.jpg,.jpeg,.png,.xlsx", maxBytes: n = 10485760, multiple: o = !0, state: a = "default", error: r = "", files: l = [], onFiles: d } = {}) {
  const c = `o-upload-${++ze}`, u = document.createElement("div");
  u.className = "o-file-upload", u.innerHTML = `${e ? `<span class="o-field__label" id="${c}-label">${e}</span>` : ""}
    <label class="o-drop-zone o-drop-zone--${a}" for="${c}">
      <input id="${c}" type="file" class="o-drop-zone__input" accept="${t}"${o ? " multiple" : ""}${a === "disabled" ? " disabled" : ""}${e ? ` aria-labelledby="${c}-label ${c}-text"` : ""} aria-describedby="${c}-help">
      ${y("upload", "o-icon o-drop-zone__icon")}
      <span class="o-drop-zone__title" id="${c}-text">Drag files here or <span class="o-drop-zone__link">browse</span></span>
      <span class="o-drop-zone__helper" id="${c}-help">${a === "error" && r ? r : s}</span>
    </label><ul class="o-file-upload__list" aria-label="Uploaded files"></ul>`;
  const i = u.querySelector(".o-drop-zone"), m = u.querySelector("input"), b = u.querySelector("ul");
  l.forEach((g) => b.append(J(g)));
  const v = (g) => {
    const h = t.split(",").map((p) => p.trim().toLowerCase());
    [...g].forEach((p) => {
      const f = `.${p.name.split(".").pop().toLowerCase()}`;
      h.includes(f) ? p.size > n ? b.append(J({ name: p.name, bytes: p.size, state: "error", error: `Larger than ${O(n)}` })) : b.append(J({ name: p.name, bytes: p.size, state: "uploaded" })) : b.append(J({ name: p.name, bytes: p.size, state: "error", error: `${f.toUpperCase().slice(1)} files aren't allowed` }));
    }), d?.([...g]);
  };
  return m.addEventListener("change", () => {
    v(m.files), m.value = "";
  }), ["dragenter", "dragover"].forEach((g) => i.addEventListener(g, (h) => {
    a !== "disabled" && (h.preventDefault(), i.classList.add("is-dragging"));
  })), ["dragleave", "drop"].forEach((g) => i.addEventListener(g, () => i.classList.remove("is-dragging"))), i.addEventListener("drop", (g) => {
    a !== "disabled" && (g.preventDefault(), v(g.dataTransfer.files));
  }), u;
}
function le({ size: e = "md", type: s = "image", src: t = "", alt: n = "Fabric swatch", count: o = 3, selected: a = !1, onClick: r } = {}) {
  const l = document.createElement(r ? "button" : "span");
  return l.className = `o-thumb o-thumb--${e} o-thumb--${s}${a ? " is-selected" : ""}`, r && (l.type = "button", l.addEventListener("click", r), l.setAttribute("aria-pressed", String(a))), s === "image" ? l.innerHTML = `<img src="${t}" alt="${n}" loading="lazy">` : s === "count" ? (l.innerHTML = `<span>+${o}</span>`, l.setAttribute("aria-label", `${o} more images`)) : (l.innerHTML = y("image"), l.setAttribute("aria-label", "No image"), r || l.setAttribute("role", "img")), l;
}
function Bt({ images: e = [], max: s = 4, size: t = "md", onOpen: n } = {}) {
  const o = document.createElement("div");
  return o.className = "o-thumb-group", e.slice(0, s).forEach((a, r) => o.append(le({ size: t, src: a.src, alt: a.alt, onClick: n ? () => n(r) : void 0 }))), e.length > s && o.append(le({ size: t, type: "count", count: e.length - s, onClick: n ? () => n(s) : void 0 })), o;
}
const Je = "http://www.w3.org/2000/svg", j = (e) => `var(--chart-${e % 5 + 1})`, z = (e) => `৳ ${Math.round(e).toLocaleString("en-IN")}`, W = (e) => Math.abs(e) >= 1e7 ? `৳ ${+(e / 1e7).toFixed(1)}Cr` : Math.abs(e) >= 1e5 ? `৳ ${+(e / 1e5).toFixed(0)}L` : Math.abs(e) >= 1e3 ? `৳ ${+(e / 1e3).toFixed(0)}K` : `৳ ${e}`, Oe = (e) => {
  if (e <= 0) return 1;
  const s = 10 ** Math.floor(Math.log10(e)), t = e / s;
  return (t <= 1 ? 1 : t <= 2 ? 2 : t <= 2.5 ? 2.5 : t <= 5 ? 5 : 10) * s;
};
function de({ label: e = "Income", color: s = 0, shape: t = "square" } = {}) {
  const n = document.createElement("li");
  return n.className = "o-legend__item", n.innerHTML = `<span class="o-legend__mark o-legend__mark--${t}" style="background:${j(s)}" aria-hidden="true"></span>${e}`, n;
}
function We({ items: e = [], shape: s = "square" } = {}) {
  const t = document.createElement("ul");
  return t.className = "o-legend", e.forEach((n, o) => t.append(de({ label: n, color: o, shape: s }))), t;
}
function Ke({ title: e = "Nov 2026", rows: s = [{ name: "Income", value: 88e5 }, { name: "Expense", value: 64e5 }], format: t = z } = {}) {
  const n = document.createElement("div");
  return n.className = "o-chart-tooltip", n.innerHTML = `<span class="o-chart-tooltip__title">${e}</span>${s.map((o, a) => `<span class="o-chart-tooltip__row"><span class="o-chart-tooltip__dot" style="background:${j(o.color ?? a)}"></span><span class="o-chart-tooltip__name">${o.name}</span><span class="o-chart-tooltip__value">${t(o.value)}</span></span>`).join("")}`, n;
}
const q = (e, s = {}) => {
  const t = document.createElementNS(Je, e);
  return Object.entries(s).forEach(([n, o]) => t.setAttribute(n, o)), t;
};
function G({ kind: e, labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: l, legend: d }) {
  const u = o, i = { t: 12, r: 12, b: 28, l: 56 }, m = 600 - i.l - i.r, b = u - i.t - i.b, v = s.map((E, T) => t.reduce((x, w) => x + w.values[T], 0)), g = Oe(Math.max(...l ? v : t.flatMap((E) => E.values))), h = (E) => i.t + b - E / g * b, p = m / s.length, f = document.createElement("figure");
  f.className = "o-chart", n && (f.innerHTML = `<figcaption class="o-chart__title">${n}</figcaption>`);
  const $ = document.createElement("div");
  $.className = "o-chart__plot";
  const k = q("svg", { viewBox: `0 0 600 ${u}`, role: "img", "aria-label": `${n || "Chart"}: ${t.map((E) => E.name).join(", ")} by ${s[0]} to ${s[s.length - 1]}` });
  for (let E = 0; E <= 4; E++) {
    const T = g / 4 * E, x = h(T);
    k.append(q("line", { x1: i.l, x2: 600 - i.r, y1: x, y2: x, class: E ? "o-chart__grid" : "o-chart__axis" }));
    const w = q("text", { x: i.l - 8, y: x + 4, "text-anchor": "end", class: "o-chart__label" });
    w.textContent = r(T), k.append(w);
  }
  s.forEach((E, T) => {
    const x = q("text", { x: i.l + p * T + p / 2, y: u - 8, "text-anchor": "middle", class: "o-chart__label" });
    x.textContent = E, k.append(x);
  });
  const L = (E) => i.l + p * E + p / 2;
  if (e === "bar") {
    const E = Math.min(p * 0.6, l || t.length === 1 ? 32 : 18 * t.length);
    s.forEach((T, x) => {
      let w = 0;
      t.forEach((H, F) => {
        const I = H.values[x], V = l ? E : E / t.length, ue = l ? L(x) - E / 2 : L(x) - E / 2 + F * V, te = h(l ? w + I : I), K = h(l ? w : 0), pe = !l || F === t.length - 1, me = Math.max(0, K - te), P = pe ? Math.min(3, me) : 0, he = l ? V : V - 2;
        k.append(q("path", { d: `M${ue},${K}V${te + P}q0,-${P} ${P},-${P}h${he - 2 * P}q${P},0 ${P},${P}V${K}Z`, style: `fill:${j(F)}`, class: "o-chart__bar" })), w += I;
      });
    });
  } else {
    const E = s.map(() => 0), T = t.map((x) => x.values.map((w, H) => l ? E[H] += w : w));
    T.forEach((x, w) => {
      const H = x.map((F, I) => `${L(I)},${h(F)}`);
      if (e === "area") {
        const F = l && w ? T[w - 1].map((I, V) => `${L(V)},${h(I)}`).reverse() : [`${L(x.length - 1)},${h(0)}`, `${L(0)},${h(0)}`];
        k.append(q("polygon", { points: [...H, ...F].join(" "), style: `fill:${j(w)}`, class: "o-chart__area" }));
      }
      k.append(q("polyline", { points: H.join(" "), style: `stroke:${j(w)}`, class: "o-chart__line" }));
    });
  }
  const M = q("line", { y1: i.t, y2: i.t + b, class: "o-chart__hover", visibility: "hidden" });
  k.append(M);
  const S = t.map((E, T) => {
    const x = q("circle", { r: 4, style: `fill:${j(T)}`, class: "o-chart__dot", visibility: "hidden" });
    return k.append(x), x;
  });
  $.append(k);
  const _ = document.createElement("div");
  _.className = "o-chart__tip", _.hidden = !0, $.append(_);
  const N = (E) => {
    _.replaceChildren(Ke({ title: s[E], rows: t.map((x, w) => ({ name: x.name, value: x.values[E], color: w })), format: a })), _.hidden = !1;
    const T = L(E) / 600 * $.clientWidth;
    if (_.style.left = `${Math.min(T + 12, $.clientWidth - 210)}px`, e !== "bar") {
      M.setAttribute("x1", L(E)), M.setAttribute("x2", L(E)), M.setAttribute("visibility", "visible");
      let x = 0;
      S.forEach((w, H) => {
        x += t[H].values[E], w.setAttribute("cx", L(E)), w.setAttribute("cy", h(l ? x : t[H].values[E])), w.setAttribute("visibility", "visible");
      });
    }
  }, A = () => {
    _.hidden = !0, M.setAttribute("visibility", "hidden"), S.forEach((E) => E.setAttribute("visibility", "hidden"));
  };
  return $.addEventListener("mousemove", (E) => {
    const T = k.getBoundingClientRect(), x = (E.clientX - T.left) / T.width * 600, w = Math.floor((x - i.l) / p);
    w >= 0 && w < s.length ? N(w) : A();
  }), $.addEventListener("mouseleave", A), f.append($), t.length > 1 && f.append(We({ items: t.map((E) => E.name), shape: e === "line" ? "line" : "square" })), f.append(Ze(s, t, a)), f;
}
function Ze(e, s, t) {
  const n = document.createElement("table");
  return n.className = "o-chart__data", n.innerHTML = `<thead><tr><th scope="col">Period</th>${s.map((o) => `<th scope="col">${o.name}</th>`).join("")}</tr></thead><tbody>${e.map((o, a) => `<tr><th scope="row">${o}</th>${s.map((r) => `<td>${t(r.values[a])}</td>`).join("")}</tr>`).join("")}</tbody>`, n;
}
const Q = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], Y = { name: "Income", values: [62e5, 71e5, 66e5, 79e5, 88e5, 83e5] }, ee = { name: "Expense", values: [51e5, 54e5, 59e5, 61e5, 64e5, 6e6] };
function Rt({ type: e = "simple", labels: s = Q, series: t = e === "simple" ? [Y] : [Y, ee], title: n = "", height: o = 240, format: a = z, axisFormat: r = W } = {}) {
  return G({ kind: "bar", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Vt({ labels: e = Q, series: s = [Y, ee], title: t = "", height: n = 240, format: o = z, axisFormat: a = W } = {}) {
  return G({ kind: "line", labels: e, series: s, title: t, height: n, format: o, axisFormat: a, stacked: !1, legend: !0 });
}
function Ut({ type: e = "simple", labels: s = Q, series: t = e === "simple" ? [Y] : [Y, ee], title: n = "", height: o = 240, format: a = z, axisFormat: r = W } = {}) {
  return G({ kind: "area", labels: s, series: t, title: n, height: o, format: a, axisFormat: r, stacked: e === "stacked", legend: !0 });
}
function Yt({
  data: e = [{ name: "Fabric", value: 42e5 }, { name: "Trims", value: 16e5 }, { name: "Wash", value: 11e5 }, { name: "Print", value: 8e5 }, { name: "Other", value: 5e5 }],
  centerLabel: s = "Total cost",
  title: t = "",
  legend: n = "right",
  format: o = z,
  centerFormat: a = W
} = {}) {
  const r = e.reduce((p, f) => p + f.value, 0), l = document.createElement("figure");
  l.className = `o-chart o-donut o-donut--${n}`, t && (l.innerHTML = `<figcaption class="o-chart__title">${t}</figcaption>`);
  const d = 70, c = 48, u = 80, i = q("svg", { viewBox: "0 0 160 160", role: "img", "aria-label": `${t || s}: ${e.map((p) => `${p.name} ${Math.round(p.value / r * 100)}%`).join(", ")}` });
  let m = -Math.PI / 2;
  e.forEach((p, f) => {
    const $ = p.value / r * Math.PI * 2, k = m + $, L = $ > Math.PI ? 1 : 0, M = (N, A) => `${u + N * Math.cos(A)},${u + N * Math.sin(A)}`, S = q("path", { d: `M${M(d, m)}A${d},${d} 0 ${L} 1 ${M(d, k)}L${M(c, k)}A${c},${c} 0 ${L} 0 ${M(c, m)}Z`, style: `fill:${j(f)}`, class: "o-donut__seg" }), _ = q("title");
    _.textContent = `${p.name}: ${o(p.value)} (${Math.round(p.value / r * 100)}%)`, S.append(_), i.append(S), m = k;
  });
  const b = q("text", { x: u, y: u - 4, "text-anchor": "middle", class: "o-donut__label" });
  b.textContent = s;
  const v = q("text", { x: u, y: u + 16, "text-anchor": "middle", class: "o-donut__value" });
  v.textContent = a(r), i.append(b, v);
  const g = document.createElement("div");
  g.className = "o-donut__body", g.append(i);
  const h = document.createElement("ul");
  return h.className = "o-legend o-legend--list", e.forEach((p, f) => {
    const $ = de({ label: p.name, color: f });
    $.insertAdjacentHTML("beforeend", `<span class="o-legend__value">${Math.round(p.value / r * 100)}%</span>`), h.append($);
  }), g.append(h), l.append(g), l;
}
function zt({ content: e = "", height: s = 200, width: t = "", orientation: n = "vertical", label: o = "Scrollable content" } = {}) {
  const a = document.createElement("div");
  return a.className = `o-scroll-area o-scroll-area--${n}`, a.tabIndex = 0, a.setAttribute("role", "region"), a.setAttribute("aria-label", o), s && (a.style.maxHeight = typeof s == "number" ? `${s}px` : s), t && (a.style.maxWidth = typeof t == "number" ? `${t}px` : t), typeof e == "string" ? a.innerHTML = e : a.append(e), a;
}
let Xe = 0;
const Ge = [
  { group: "Go to", items: [{ label: "Journal vouchers", icon: "inbox", description: "Accounts › Vouchers" }, { label: "Fabric booking", icon: "box", description: "Sample booking" }, { label: "Parties", icon: "users", description: "Masters" }] },
  { group: "Actions", items: [{ label: "New journal voucher", icon: "plus", shortcut: "N" }, { label: "Export trial balance", icon: "download" }] }
];
function Qe({ groups: e = Ge, placeholder: s = "Search pages and actions…", onSelect: t, onClose: n } = {}) {
  const o = `o-cmd-${++Xe}`, a = document.createElement("div");
  a.className = "o-command", a.innerHTML = `<div class="o-command__search">${y("search")}<input id="${o}" role="combobox" aria-expanded="true" aria-controls="${o}-list" aria-autocomplete="list" autocomplete="off" placeholder="${s}" aria-label="Search"><kbd class="o-kbd">Esc</kbd></div>
    <div class="o-menu__divider"></div><div class="o-command__list" id="${o}-list" role="listbox" aria-label="Results"></div>`;
  const r = a.querySelector("input"), l = a.querySelector(".o-command__list");
  let d = [], c = 0;
  const u = (m) => {
    if (d.forEach((b) => b.classList.remove("is-active")), !d.length) {
      r.removeAttribute("aria-activedescendant");
      return;
    }
    c = (m + d.length) % d.length, d[c].classList.add("is-active"), r.setAttribute("aria-activedescendant", d[c].id), d[c].scrollIntoView({ block: "nearest" });
  }, i = () => {
    const m = r.value.trim().toLowerCase();
    l.innerHTML = "", d = [];
    let b = 0;
    e.forEach((v, g) => {
      const h = v.items.filter((f) => !m || `${f.label} ${f.description || ""}`.toLowerCase().includes(m));
      if (!h.length) return;
      l.children.length && l.insertAdjacentHTML("beforeend", '<div class="o-menu__divider" role="presentation"></div>');
      const p = document.createElement("div");
      p.setAttribute("role", "group"), p.setAttribute("aria-labelledby", `${o}-g${g}`), p.innerHTML = `<div class="o-menu__group" id="${o}-g${g}">${v.group}</div>`, h.forEach((f) => {
        const $ = document.createElement("div");
        $.className = "o-option o-command__item", $.id = `${o}-${b++}`, $.setAttribute("role", "option"), $.setAttribute("aria-selected", "false"), $.innerHTML = `${f.icon ? y(f.icon) : ""}<span class="o-menu__label"><span>${f.label}</span>${f.description ? `<span class="o-menu__desc">${f.description}</span>` : ""}</span>${f.shortcut ? `<kbd class="o-kbd">${f.shortcut}</kbd>` : ""}`, $.addEventListener("mousedown", (k) => k.preventDefault()), $.addEventListener("mousemove", () => u(d.indexOf($))), $.addEventListener("click", () => {
          f.onSelect?.(), t?.(f);
        }), p.append($), d.push($);
      }), l.append(p);
    }), d.length || (l.innerHTML = `<div class="o-command__empty">${y("search")}<span>No results for “${r.value.trim()}”</span><span class="o-menu__desc">Try a page name, like “vouchers”</span></div>`), u(0);
  };
  return r.addEventListener("input", i), r.addEventListener("keydown", (m) => {
    m.key === "ArrowDown" ? (m.preventDefault(), u(c + 1)) : m.key === "ArrowUp" ? (m.preventDefault(), u(c - 1)) : m.key === "Enter" && d[c] ? (m.preventDefault(), d[c].click()) : m.key === "Escape" && n?.();
  }), a.search = (m) => {
    r.value = m, i();
  }, i(), a;
}
function et({ onSelect: e, ...s } = {}) {
  const t = document.activeElement, n = document.createElement("dialog");
  n.className = "o-command-dialog", n.setAttribute("aria-label", "Command menu");
  const o = () => n.close();
  return n.append(Qe({ ...s, onClose: o, onSelect: (a) => {
    o(), e?.(a);
  } })), n.addEventListener("close", () => {
    n.remove(), t?.focus?.();
  }), n.addEventListener("click", (a) => {
    a.target === n && o();
  }), document.body.append(n), n.showModal(), n.querySelector("input").focus(), o;
}
function Jt(e = {}) {
  const s = (t) => {
    (t.ctrlKey || t.metaKey) && t.key.toLowerCase() === "k" && !document.querySelector(".o-command-dialog") && (t.preventDefault(), et(e));
  };
  return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
}
const tt = [
  { title: "Fabric booking PRMK2FB1 is waiting for your approval", description: "Approval 1 of 3", time: "2 min ago", read: !1 },
  { title: "Karim rejected JV-0142", description: "Reason: quantity mismatch", time: "1 h ago", read: !1 },
  { title: "October period was closed", description: "By Accounts", time: "Yesterday", read: !0 },
  { title: "Trial balance export is ready", description: "trial-balance-nov.xlsx", time: "2 days ago", read: !0 }
];
function at({ title: e, description: s = "", time: t = "", read: n = !1, onClick: o } = {}) {
  const a = document.createElement("li");
  return a.innerHTML = `<button type="button" class="o-notice${n ? " is-read" : ""}"><span class="o-notice__dot" aria-hidden="true"></span>
    <span class="o-notice__text"><span class="o-notice__title">${n ? "" : '<span class="o-visually-hidden">Unread: </span>'}${e}</span>${s ? `<span class="o-notice__desc">${s}</span>` : ""}</span>
    <span class="o-notice__time">${t}</span></button>`, a.querySelector("button").addEventListener("click", () => {
    a.querySelector("button").classList.add("is-read"), a.querySelector(".o-visually-hidden")?.remove(), o?.();
  }), a;
}
function Ot({ items: e = tt, onChange: s } = {}) {
  const t = document.createElement("section");
  t.className = "o-notifications", t.setAttribute("aria-label", "Notifications");
  const n = () => t.querySelectorAll(".o-notice:not(.is-read)").length;
  t.innerHTML = '<header class="o-notifications__header"><h2 class="o-notifications__title">Notifications</h2><button type="button" class="o-btn o-btn--link">Mark all as read</button></header><div class="o-menu__divider"></div>';
  const o = t.querySelector("header button");
  if (e.length) {
    const r = document.createElement("ul");
    r.className = "o-notifications__list", e.forEach((l) => r.append(at({ ...l, onClick: () => {
      l.onClick?.(), a();
    } }))), t.append(r);
  } else
    t.insertAdjacentHTML("beforeend", `<div class="o-notifications__empty">${y("bell")}<span class="o-notifications__empty-title">You're all caught up</span><span class="o-notice__desc">Approvals and updates will show here.</span></div>`);
  const a = () => {
    o.disabled = !n(), s?.(n());
  };
  return o.addEventListener("click", () => {
    t.querySelectorAll(".o-notice").forEach((r) => r.classList.add("is-read")), t.querySelectorAll(".o-notice .o-visually-hidden").forEach((r) => r.remove()), a();
  }), a(), t;
}
const X = (e, s, t) => `<button type="button" class="o-btn o-btn--outline o-btn--icon ${e}" aria-label="${t}">${y(s)}</button>`;
function nt({ images: e = [], index: s = 0, title: t = "Images", onClose: n } = {}) {
  const o = document.createElement("div");
  o.className = "o-dialog o-lightbox", o.setAttribute("role", "dialog"), o.setAttribute("aria-label", t);
  let a = s;
  const r = e.length > 1;
  o.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text"><h2 class="o-dialog__title">${t}</h2></div>${X("o-btn--ghost o-lightbox__close", "x", "Close")}</header>
    <div class="o-lightbox__content"><div class="o-lightbox__stage"><img alt="">${r ? X("o-lightbox__prev", "chevronLeft", "Previous image") + X("o-lightbox__next", "chevronRight", "Next image") : ""}</div>
    <div class="o-lightbox__info"><span class="o-lightbox__details"></span>${r ? '<span class="o-lightbox__counter" aria-live="polite"></span>' : ""}</div></div>`, o.querySelector(".o-lightbox__close").classList.remove("o-btn--outline");
  const l = o.querySelector("img"), d = (c) => {
    a = (c + e.length) % e.length;
    const u = e[a];
    l.src = u.src, l.alt = u.alt || u.name || "", o.querySelector(".o-lightbox__details").textContent = [u.name, u.details].filter(Boolean).join(" · "), r && (o.querySelector(".o-lightbox__counter").textContent = `${a + 1} of ${e.length}`);
  };
  return o.querySelector(".o-lightbox__prev")?.addEventListener("click", () => d(a - 1)), o.querySelector(".o-lightbox__next")?.addEventListener("click", () => d(a + 1)), o.querySelector(".o-lightbox__close").addEventListener("click", () => n?.()), o.addEventListener("keydown", (c) => {
    r && (c.key === "ArrowLeft" && d(a - 1), c.key === "ArrowRight" && d(a + 1));
  }), e.length && d(a), o;
}
function Wt(e = {}) {
  const s = document.activeElement, t = document.createElement("dialog");
  t.className = "o-lightbox-dialog", t.setAttribute("aria-label", e.title || "Images");
  const n = () => t.close(), o = nt({ ...e, onClose: n });
  return o.removeAttribute("role"), t.append(o), t.addEventListener("close", () => {
    t.remove(), s?.focus?.();
  }), t.addEventListener("click", (a) => {
    a.target === t && n();
  }), document.body.append(t), t.showModal(), (t.querySelector(".o-lightbox__next") || t.querySelector(".o-lightbox__close")).focus(), n;
}
export {
  Et as Alert,
  xt as AlertDialog,
  Ut as AreaChart,
  mt as Avatar,
  B as Badge,
  Rt as BarChart,
  Pe as Breadcrumb,
  D as Button,
  Ye as Calendar,
  ut as Card,
  Ke as ChartTooltip,
  ae as Checkbox,
  Ft as Combobox,
  Qe as Command,
  It as DatePicker,
  vt as DescriptionList,
  Lt as Dialog,
  Yt as DonutChart,
  ft as EmptyState,
  Dt as Fieldset,
  J as FileItem,
  jt as FileUpload,
  Pt as Header,
  le as ImageThumbnail,
  st as Input,
  ge as Kbd,
  We as Legend,
  de as LegendItem,
  nt as Lightbox,
  Vt as LineChart,
  Te as Menu,
  at as NotificationItem,
  Ot as NotificationPanel,
  dt as NumberInput,
  Ce as OptionList,
  Ct as PageHeader,
  yt as Pagination,
  _t as ProgressBar,
  it as RadioGroup,
  zt as ScrollArea,
  rt as Select,
  Tt as Sheet,
  Ht as Sidebar,
  ht as Skeleton,
  bt as Spinner,
  pt as Stat,
  St as Stepper,
  ct as Switch,
  gt as Table,
  Fe as Tabs,
  lt as Textarea,
  Bt as ThumbnailGroup,
  Nt as Timeline,
  Ae as Toast,
  Le as Tooltip,
  $t as addTooltip,
  At as attachMenu,
  Jt as bindCommandShortcut,
  z as formatBDT,
  re as formatDate,
  y as icon,
  ot as iconNames,
  wt as openAlertDialog,
  et as openCommand,
  kt as openDialog,
  Wt as openLightbox,
  qt as openSheet,
  Ue as parseDate,
  W as shortBDT,
  Mt as showToast
};
