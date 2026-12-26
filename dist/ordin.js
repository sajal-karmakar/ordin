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
}, W = Object.keys(N), f = (e, s = "o-icon") => `<svg class="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${N[e] || ""}</svg>`;
function g({ label: e = "Button", variant: s = "primary", startIcon: o = "", endIcon: r = "", disabled: n = !1, loading: a = !1 } = {}) {
  const t = document.createElement("button");
  t.type = "button", t.className = `o-btn o-btn--${s}${a ? " o-btn--loading" : ""}`, t.disabled = n, a && t.setAttribute("aria-busy", "true");
  const d = a ? '<span class="o-spinner" aria-hidden="true"></span>' : o ? f(o) : "";
  return t.innerHTML = `${d}<span>${e}</span>${r && !a ? f(r) : ""}`, t;
}
let q = 0;
function X({
  label: e = "Label",
  value: s = "",
  placeholder: o = "Placeholder",
  helper: r = "",
  state: n = "default",
  required: a = !1,
  optional: t = !1,
  leadingIcon: d = "",
  prefix: i = "",
  suffix: l = "",
  type: u = "text"
} = {}) {
  const c = `o-input-${++q}`, b = document.createElement("div");
  b.className = `o-field${n !== "default" ? ` o-field--${n}` : ""}`;
  const p = n === "error" || n === "warning" ? f("alert", "o-icon o-input__status") : "", v = r ? `${c}-help` : "";
  return b.innerHTML = `
    <label class="o-field__label" for="${c}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${t ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${d ? f(d) : ""}${i ? `<span class="o-input__affix">${i}</span>` : ""}
      <input id="${c}" type="${u}" placeholder="${o}"${v ? ` aria-describedby="${v}"` : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? " readonly" : ""}${n === "disabled" ? " disabled" : ""}${a ? " required" : ""}>
      ${l ? `<span class="o-input__affix">${l}</span>` : ""}${p}
    </div>
    ${r ? `<span class="o-field__helper" id="${v}">${r}</span>` : ""}`, b.querySelector("input").value = s, b;
}
let T = 0;
function Y({
  label: e = "Bank account",
  options: s = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: o = "",
  placeholder: r = "Select an option",
  helper: n = "",
  state: a = "default",
  required: t = !1
} = {}) {
  const d = `o-select-${++T}`, i = n ? `${d}-help` : "", l = document.createElement("div");
  l.className = `o-field${a !== "default" ? ` o-field--${a}` : ""}`, l.innerHTML = `<label class="o-field__label" for="${d}">${e}${t ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${d}"${t ? " required" : ""}${a === "disabled" || a === "readonly" ? " disabled" : ""}${a === "error" ? ' aria-invalid="true"' : ""}${i ? ` aria-describedby="${i}"` : ""}>
      <option value="" disabled>${r}</option>${s.map((b) => `<option>${b}</option>`).join("")}</select>${f("chevronDown")}</div>
    ${n ? `<span class="o-field__helper" id="${i}">${n}</span>` : ""}`;
  const u = l.querySelector("select");
  u.value = o;
  const c = () => l.querySelector(".o-select").classList.toggle("o-select--empty", !u.value);
  return u.addEventListener("change", c), c(), l;
}
function w({ label: e = "Include VAT", description: s = "", checked: o = !1, state: r = "default" } = {}) {
  const n = document.createElement("label");
  n.className = `o-check${r !== "default" ? ` o-check--${r}` : ""}`, n.innerHTML = `<span class="o-check__control"><input type="checkbox"${r === "disabled" ? " disabled" : ""}${r === "error" ? ' aria-invalid="true"' : ""}${r === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${f("check", "o-icon o-icon--check")}${f("minus", "o-icon o-icon--minus")}</span></span>${e || s ? `<span class="o-check__content">${e ? `<span class="o-check__label">${e}</span>` : ""}${s ? `<span class="o-check__desc">${s}</span>` : ""}</span>` : ""}`;
  const a = n.querySelector("input");
  return a.checked = o === !0, a.indeterminate = o === "indeterminate", r === "readonly" && a.addEventListener("click", (t) => t.preventDefault()), e || a.setAttribute("aria-label", "Select"), n;
}
let C = 0;
function Q({ label: e = "Remarks", value: s = "", placeholder: o = "Write remarks", helper: r = "", state: n = "default", required: a = !1, optional: t = !1, maxLength: d = 0, rows: i = 3 } = {}) {
  const l = `o-textarea-${++C}`, u = r ? `${l}-help` : "", c = document.createElement("div");
  c.className = `o-field${n !== "default" ? ` o-field--${n}` : ""}`, c.innerHTML = `<label class="o-field__label" for="${l}">${e}${a ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${t ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-textarea"><textarea id="${l}" rows="${i}" placeholder="${o}"${u ? ` aria-describedby="${u}"` : ""}${n === "error" ? ' aria-invalid="true"' : ""}${n === "readonly" ? " readonly" : ""}${n === "disabled" ? " disabled" : ""}${a ? " required" : ""}></textarea></div>
    ${r || d ? `<div class="o-field__foot">${r ? `<span class="o-field__helper" id="${u}">${r}</span>` : ""}${d ? '<span class="o-field__counter" aria-live="polite"></span>' : ""}</div>` : ""}`;
  const b = c.querySelector("textarea");
  b.value = s;
  const p = c.querySelector(".o-field__counter"), v = () => {
    if (!p) return;
    const y = b.value.length;
    p.textContent = `${y}/${d}`, p.classList.toggle("is-over", y > d);
  };
  return b.addEventListener("input", v), v(), c;
}
let H = 0;
function ee({
  label: e = "Payment method",
  options: s = ["Cash", "Bank transfer", "Cheque"],
  value: o = "Bank transfer",
  orientation: r = "vertical",
  state: n = "default",
  helper: a = "",
  required: t = !1,
  onChange: d
} = {}) {
  const i = `o-radio-${++H}`, l = document.createElement("fieldset");
  l.className = `o-radio-group o-radio-group--${r}${n !== "default" ? ` o-radio-group--${n}` : ""}`, a && l.setAttribute("aria-describedby", `${i}-help`);
  const u = s.map((c) => typeof c == "string" ? { label: c } : c);
  return l.innerHTML = `<legend>${e}${t ? '<span class="o-field__required" aria-hidden="true"> *</span>' : ""}</legend>
    <div class="o-radio-group__options">${u.map((c) => `<label class="o-radio"><span class="o-radio__control"><input type="radio" name="${i}" value="${c.label}"${c.label === o ? " checked" : ""}${n === "disabled" ? " disabled" : ""}${t ? " required" : ""}><span class="o-radio__box" aria-hidden="true"></span></span>
      <span class="o-radio__content"><span class="o-radio__label">${c.label}</span>${c.description ? `<span class="o-radio__desc">${c.description}</span>` : ""}</span></label>`).join("")}</div>
    ${a ? `<span class="o-field__helper" id="${i}-help">${a}</span>` : ""}`, l.querySelectorAll("input").forEach((c) => {
    n === "readonly" && (c.setAttribute("aria-readonly", "true"), c.addEventListener("click", (b) => b.preventDefault())), n === "error" && c.setAttribute("aria-invalid", "true"), c.addEventListener("change", () => d?.(c.value));
  }), l;
}
function te({ label: e = "Email on approval", description: s = "", checked: o = !1, state: r = "default", labelPosition: n = "right", onChange: a } = {}) {
  const t = document.createElement("label");
  t.className = `o-switch${n === "left" ? " o-switch--left" : ""}${r !== "default" ? ` o-switch--${r}` : ""}`, t.innerHTML = `<span class="o-switch__control"><input type="checkbox" role="switch"${o ? " checked" : ""}${r === "disabled" ? " disabled" : ""}${r === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-switch__track" aria-hidden="true"><span class="o-switch__thumb"></span></span></span>
    <span class="o-switch__content"><span class="o-switch__label">${e}</span>${s ? `<span class="o-switch__desc">${s}</span>` : ""}</span>`;
  const d = t.querySelector("input");
  return r === "readonly" && d.addEventListener("click", (i) => i.preventDefault()), d.addEventListener("change", () => a?.(d.checked)), t;
}
let D = 0;
const L = (e, s) => Number.isFinite(e) ? e.toLocaleString("en-IN", { minimumFractionDigits: s, maximumFractionDigits: s }) : "", M = (e) => {
  const s = parseFloat(String(e).replace(/,/g, ""));
  return Number.isFinite(s) ? s : NaN;
};
function ae({
  label: e = "Amount",
  value: s = "",
  placeholder: o = "0.00",
  decimals: r = 2,
  currencies: n = [],
  currency: a = "BDT",
  prefix: t = "",
  suffix: d = "",
  helper: i = "",
  state: l = "default",
  required: u = !1,
  min: c,
  max: b
} = {}) {
  const p = `o-number-${++D}`, v = i ? `${p}-help` : "", y = document.createElement("div");
  y.className = `o-field o-number${l !== "default" ? ` o-field--${l}` : ""}`;
  const m = n.length ? `<span class="o-number__prefix"><select aria-label="Currency"${l === "readonly" || l === "disabled" ? " disabled" : ""}>${n.map((h) => `<option${h === a ? " selected" : ""}>${h}</option>`).join("")}</select>${f("chevronDown")}</span>` : "";
  y.innerHTML = `<label class="o-field__label" for="${p}">${e}${u ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-input">${m}${!m && t ? `<span class="o-input__affix">${t}</span>` : ""}<input id="${p}" type="text" inputmode="decimal" autocomplete="off" placeholder="${o}"${v ? ` aria-describedby="${v}"` : ""}${l === "error" ? ' aria-invalid="true"' : ""}${l === "readonly" ? " readonly" : ""}${l === "disabled" ? " disabled" : ""}${u ? " required" : ""}>${d ? `<span class="o-input__affix">${d}</span>` : ""}</div>
    ${i ? `<span class="o-field__helper" id="${v}">${i}</span>` : ""}`;
  const $ = y.querySelector("input");
  return $.value = s === "" ? "" : L(M(s), r), $.addEventListener("focus", () => {
    const h = M($.value);
    Number.isFinite(h) && ($.value = String(h));
  }), $.addEventListener("blur", () => {
    let h = M($.value);
    if (!Number.isFinite(h)) {
      $.value = "";
      return;
    }
    c !== void 0 && (h = Math.max(c, h)), b !== void 0 && (h = Math.min(b, h)), $.value = L(h, r);
  }), $.addEventListener("keydown", (h) => {
    if (h.key !== "ArrowUp" && h.key !== "ArrowDown") return;
    h.preventDefault();
    const _ = (Number.isFinite(M($.value)) ? M($.value) : 0) + (h.key === "ArrowUp" ? 1 : -1);
    $.value = String(b !== void 0 ? Math.min(b, c !== void 0 ? Math.max(c, _) : _) : c !== void 0 ? Math.max(c, _) : _);
  }), y;
}
function E({ label: e = "Badge", variant: s = "subtle", tone: o = "neutral", size: r = "sm", dot: n = !1, iconName: a = "" } = {}) {
  const t = document.createElement("span");
  return t.className = `o-badge o-badge--${s} o-badge--${o}${r === "md" ? " o-badge--md" : ""}`, t.innerHTML = `${n ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${a ? f(a) : ""}<span>${e}</span>`, t;
}
function ne({
  title: e = "Monthly budget",
  description: s = "Accounts & Finance · Nov 2026",
  body: o = "",
  size: r = "default",
  clickable: n = !1,
  href: a = "#",
  actionIcon: t = "",
  actionLabel: d = "More actions",
  primaryLabel: i = "",
  secondaryLabel: l = ""
} = {}) {
  const u = document.createElement(n ? "a" : "section");
  if (u.className = `o-card${r === "sm" ? " o-card--sm" : ""}${n ? " o-card--clickable" : ""}`, n && (u.href = a), u.innerHTML = `<div class="o-card__header"><div class="o-card__text"><h3 class="o-card__title">${e}</h3>${s ? `<p class="o-card__desc">${s}</p>` : ""}</div></div>`, t && !n) {
    const c = g({ label: "", variant: "ghost", startIcon: t });
    c.classList.add("o-btn--icon"), c.setAttribute("aria-label", d), c.querySelector("span")?.remove(), u.firstElementChild.append(c);
  }
  if (o) {
    const c = document.createElement("div");
    c.className = "o-card__content", typeof o == "string" ? c.innerHTML = o : c.append(o), u.append(c);
  }
  if ((i || l) && !n) {
    const c = document.createElement("div");
    c.className = "o-card__footer", l && c.append(g({ label: l, variant: "outline" })), i && c.append(g({ label: i })), u.append(c);
  }
  return u;
}
function oe({ value: e = "৳ 12,34,567", delta: s = "12%", trend: o = "up", good: r = !0, compare: n = "vs last month" } = {}) {
  const a = document.createElement("div");
  a.className = "o-stat", a.innerHTML = `<span class="o-stat__value">${e}</span><span class="o-stat__trend"></span>`;
  const t = a.querySelector(".o-stat__trend");
  return t.append(E({ label: `${o === "up" ? "▲" : "▼"} ${s}`, tone: r ? "success" : "error" })), t.insertAdjacentHTML("beforeend", `<span class="o-stat__compare">${n}</span>`), a;
}
function re({ name: e = "Sajal Ahmed", src: s = "", size: o = "md" } = {}) {
  const r = document.createElement("span");
  r.className = `o-avatar o-avatar--${o}${s ? " o-avatar--image" : ""}`;
  const n = e.split(/\s+/).filter(Boolean).map((a) => a[0]).join("").slice(0, 2).toUpperCase();
  if (s) {
    const a = document.createElement("img");
    a.alt = e, a.src = s, a.onerror = () => {
      a.remove(), r.innerHTML = f("user");
    }, r.append(a);
  } else n ? (r.textContent = n, r.setAttribute("role", "img"), r.setAttribute("aria-label", e)) : r.innerHTML = f("user");
  return r;
}
function se({ keys: e = "Ctrl K", size: s = "md" } = {}) {
  const o = document.createElement("span");
  return o.className = "o-kbd-group", o.innerHTML = e.split(" ").map((r) => `<kbd class="o-kbd${s === "sm" ? " o-kbd--sm" : ""}">${r}</kbd>`).join(""), o;
}
function le({ shape: e = "line", width: s = "" } = {}) {
  const o = document.createElement("span");
  return o.className = `o-skeleton o-skeleton--${e}`, o.setAttribute("aria-hidden", "true"), s && (o.style.width = typeof s == "number" ? `${s}px` : s), o;
}
function ie({ size: e = "sm", tone: s = "brand", label: o = "Loading" } = {}) {
  const r = document.createElement("span");
  return r.className = `o-spin o-spin--${e} o-spin--${s}`, r.setAttribute("role", "status"), r.setAttribute("aria-label", o), r;
}
const P = { "no-data": "inbox", "no-results": "searchOff", error: "alert" };
function ce({ type: e = "no-data", size: s = "sm", title: o = "No vouchers yet", description: r = "Vouchers you create will appear here.", actionLabel: n = "New voucher", actionIcon: a = "plus", linkLabel: t = "" } = {}) {
  const d = document.createElement("div");
  if (d.className = `o-empty o-empty--${s}${e === "error" ? " o-empty--error" : ""}`, d.innerHTML = `<span class="o-empty__media" aria-hidden="true">${f(P[e])}</span><div><p class="o-empty__title">${o}</p>${r ? `<p class="o-empty__desc">${r}</p>` : ""}</div>`, n || t) {
    const i = document.createElement("div");
    i.className = "o-empty__actions", n && i.append(g({ label: n, variant: "outline", startIcon: a })), t && i.append(g({ label: t, variant: "link" })), d.append(i);
  }
  return d;
}
const B = { Draft: "neutral", "In review": "info", Approved: "success", Posted: "success", Pending: "warning", Rejected: "error" };
function de({
  items: e = [{ label: "Voucher no.", value: "JV-2026-01187" }, { label: "Date", value: "22/11/2026" }, { label: "Party", value: "Rahim Textiles Ltd.", type: "link" }, { label: "Amount", value: "৳ 12,40,000.00", type: "amount" }, { label: "Status", value: "Posted", type: "badge" }],
  columns: s = 1,
  orientation: o = "horizontal",
  size: r = "md"
} = {}) {
  const n = document.createElement("dl");
  return n.className = `o-dl${o === "vertical" ? " o-dl--vertical" : ""}${r === "sm" ? " o-dl--sm" : ""}${s > 1 ? " o-dl--multi" : ""}`, n.style.setProperty("--dl-cols", s), e.forEach((a) => {
    const t = document.createElement("div");
    t.className = "o-dl__item", t.innerHTML = `<dt>${a.label}</dt><dd${a.type === "amount" ? ' class="o-dl__amount"' : ""}>${a.type === "link" ? `<a href="#">${a.value}</a>` : a.type === "badge" ? "" : a.value}</dd>`, a.type === "badge" && t.querySelector("dd").append(E({ label: a.value, tone: B[a.value] || "neutral" })), n.append(t);
  }), n;
}
let I = 0;
function V({ text: e = "Edit voucher", shortcut: s = "", side: o = "top" } = {}) {
  const r = document.createElement("span");
  return r.className = "o-tooltip o-tooltip--static", r.dataset.side = o, r.innerHTML = `${e}${s ? `<span class="o-tooltip__shortcut">${s}</span>` : ""}`, r;
}
function ue(e, { text: s, shortcut: o = "", side: r = "top", delay: n = 300 } = {}) {
  const a = V({ text: s, shortcut: o, side: r });
  a.classList.remove("o-tooltip--static"), a.id = `o-tip-${++I}`, a.setAttribute("role", "tooltip"), e.setAttribute("aria-describedby", a.id);
  let t;
  const d = () => {
    const u = e.getBoundingClientRect(), c = a.getBoundingClientRect(), b = window.scrollX, p = window.scrollY, v = 8, y = {
      top: [u.top - c.height - v, u.left + u.width / 2 - c.width / 2],
      bottom: [u.bottom + v, u.left + u.width / 2 - c.width / 2],
      left: [u.top + u.height / 2 - c.height / 2, u.left - c.width - v],
      right: [u.top + u.height / 2 - c.height / 2, u.right + v]
    }[r];
    a.style.top = `${y[0] + p}px`, a.style.left = `${Math.max(4, y[1] + b)}px`;
  }, i = () => {
    clearTimeout(t), t = setTimeout(() => {
      document.body.append(a), d();
    }, n);
  }, l = () => {
    clearTimeout(t), a.remove();
  };
  return e.addEventListener("mouseenter", i), e.addEventListener("mouseleave", l), e.addEventListener("focus", i), e.addEventListener("blur", l), e.addEventListener("keydown", (u) => {
    u.key === "Escape" && l();
  }), l;
}
function pe({ label: e = "Uploading voucher file", value: s = 50, state: o = "active", helper: r = "84 / 168 rows", size: n = "md" } = {}) {
  const a = document.createElement("div");
  a.className = `o-progress o-progress--${o}${n === "sm" ? " o-progress--sm" : ""}`;
  const t = Math.round(Math.min(100, Math.max(0, o === "success" ? 100 : s))), d = o === "success" ? f("checkCircle") : o === "error" ? f("alert") : o === "indeterminate" ? "" : `<span class="o-progress__value">${t}%</span>`;
  return a.innerHTML = `<div class="o-progress__head"><span class="o-progress__label">${e}</span>${d}</div>
    <div class="o-progress__track" role="progressbar" aria-label="${e}"${o === "indeterminate" ? "" : ` aria-valuemin="0" aria-valuemax="100" aria-valuenow="${t}"`}><div class="o-progress__fill" style="width:${t}%"></div></div>
    ${r ? `<span class="o-progress__helper">${r}</span>` : ""}`, a;
}
const A = (e) => Number(e).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), j = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function me({ columns: e, rows: s, selectable: o = !1, compact: r = !1, actions: n = !1, footer: a = !1, caption: t = "Journal vouchers" }) {
  let d = [...s], i = { key: null, dir: "asc" };
  const l = /* @__PURE__ */ new Set(), u = document.createElement("div");
  u.className = "o-table-wrap";
  const c = () => {
    const b = document.createElement("table");
    b.className = `o-table${r ? " o-table--compact" : ""}`;
    const p = i.key ? [...d].sort((m, $) => {
      const h = m[i.key], _ = $[i.key], k = typeof h == "number" ? h - _ : String(h).localeCompare(String(_));
      return i.dir === "asc" ? k : -k;
    }) : d, v = e.map((m) => {
      const $ = m.type === "number" ? ' class="o-num"' : "";
      if (!m.sortable) return `<th scope="col"${$}>${m.label}</th>`;
      const h = i.key === m.key, _ = h ? i.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${$} aria-sort="${_}"><button type="button" class="o-sort" data-key="${m.key}" data-active="${h}">${m.label}${f(h ? i.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), y = (m, $) => {
      const h = $[m.key];
      return m.type === "number" ? `<td class="o-num">${A(h)}</td>` : m.type === "link" ? `<td><a href="#">${h}</a></td>` : m.type === "muted" ? `<td class="o-muted">${h}</td>` : m.type === "status" ? `<td data-badge="${h}"></td>` : `<td>${h}</td>`;
    };
    if (b.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${t}</caption>
      <thead><tr>${o ? '<th class="o-cell-check" data-all></th>' : ""}${v}${n ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${p.map((m, $) => `<tr data-i="${d.indexOf(m)}" aria-selected="${l.has(d.indexOf(m))}">${o ? '<td class="o-cell-check" data-check></td>' : ""}${e.map((h) => y(h, m)).join("")}${n ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${m[e[0].key]}">${f("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${m[e[0].key]}">${f("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${m[e[0].key]}">${f("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${a ? `<tfoot><tr>${o ? "<td></td>" : ""}${e.map((m, $) => m.type === "number" ? `<td class="o-num">${A(d.reduce((h, _) => h + _[m.key], 0))}</td>` : `<td>${$ === 0 ? "Total" : ""}</td>`).join("")}${n ? "<td></td>" : ""}</tr></tfoot>` : ""}`, b.querySelectorAll("[data-badge]").forEach((m) => m.append(E({ label: m.dataset.badge, tone: j[m.dataset.badge] || "neutral" }))), o) {
      const m = w({ label: "", checked: l.size === 0 ? !1 : l.size === d.length ? !0 : "indeterminate" });
      m.querySelector("input").setAttribute("aria-label", "Select all rows"), m.querySelector("input").addEventListener("change", ($) => {
        d.forEach((h, _) => $.target.checked ? l.add(_) : l.delete(_)), c();
      }), b.querySelector("[data-all]").append(m), b.querySelectorAll("[data-check]").forEach(($) => {
        const h = Number($.parentElement.dataset.i), _ = w({ label: "", checked: l.has(h) });
        _.querySelector("input").setAttribute("aria-label", `Select ${d[h][e[0].key]}`), _.querySelector("input").addEventListener("change", (k) => {
          k.target.checked ? l.add(h) : l.delete(h), c();
        }), $.append(_);
      });
    }
    b.querySelectorAll(".o-sort").forEach((m) => m.addEventListener("click", () => {
      const $ = m.dataset.key;
      i = { key: $, dir: i.key === $ && i.dir === "asc" ? "desc" : "asc" }, c(), u.querySelector(`.o-sort[data-key="${$}"]`).focus();
    })), u.replaceChildren(b);
  };
  return c(), u;
}
let R = 0;
function he({ total: e = 42, page: s = 1, perPage: o = 10, perPageOptions: r = [10, 20, 50], noun: n = "bookings", onChange: a } = {}) {
  const t = document.createElement("nav");
  t.className = "o-pagination", t.setAttribute("aria-label", "Pagination");
  const d = `o-pg-${++R}`;
  let i = { page: s, perPage: o };
  const l = () => {
    const u = Math.max(1, Math.ceil(e / i.perPage));
    i.page = Math.min(Math.max(1, i.page), u);
    const c = e ? (i.page - 1) * i.perPage + 1 : 0, b = Math.min(e, i.page * i.perPage);
    t.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${c}–${b} of ${e} ${n}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${d}">Rows per page</label>
          <div class="o-select"><select id="${d}">${r.map((p) => `<option${p === i.perPage ? " selected" : ""}>${p}</option>`).join("")}</select>${f("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${i.page} of ${u}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${i.page === 1 ? " disabled" : ""}>${f("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${i.page === u ? " disabled" : ""}>${f("chevronRight")}</button>
      </div>`, t.querySelector("select").addEventListener("change", (p) => {
      i = { page: 1, perPage: Number(p.target.value) }, l(), a?.(i), t.querySelector("select").focus();
    }), t.querySelectorAll("[data-dir]").forEach((p) => p.addEventListener("click", () => {
      i.page += Number(p.dataset.dir), l(), a?.(i);
      const v = t.querySelector(`[data-dir="${p.dataset.dir}"]`);
      (v.disabled ? t.querySelector("[data-dir]:not([disabled])") : v)?.focus();
    }));
  };
  return l(), t;
}
const F = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function be({
  tone: e = "info",
  title: s = "Bank statement imported",
  description: o = "42 entries matched, 3 need review.",
  showIcon: r = !0,
  actionLabel: n = "",
  closable: a = !0
} = {}) {
  const t = document.createElement("div");
  if (t.className = `o-alert o-alert--${e}`, t.setAttribute("role", e === "error" || e === "warning" ? "alert" : "status"), t.innerHTML = `${r ? `<span class="o-alert__icon">${f(F[e])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${s}</p>${o ? `<p class="o-alert__desc">${o}</p>` : ""}</div>`, n) {
    const d = document.createElement("div");
    d.className = "o-alert__actions", d.append(g({ label: n, variant: "outline" })), t.querySelector(".o-alert__content").append(d);
  }
  if (a) {
    const d = g({ label: "", variant: "ghost", startIcon: "x" });
    d.classList.add("o-btn--icon", "o-alert__close"), d.setAttribute("aria-label", "Close"), d.querySelector("span:not(.o-spinner)")?.remove(), d.addEventListener("click", () => t.remove()), t.append(d);
  }
  return t;
}
const x = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function U({ type: e = "success", title: s = "Voucher posted", description: o = "JV-0142 was posted to the general ledger.", actionLabel: r = "", onAction: n, onClose: a } = {}) {
  const t = document.createElement("div");
  t.className = `o-toast o-toast--${e}`, t.setAttribute("role", e === "error" ? "alert" : "status");
  const d = e === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : x[e] ? f(x[e]) : "";
  if (t.innerHTML = `${d ? `<span class="o-toast__icon">${d}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${s}</p>${o ? `<p class="o-toast__desc">${o}</p>` : ""}</div>`, r) {
    const l = g({ label: r, variant: "outline" });
    l.classList.add("o-toast__action"), l.addEventListener("click", () => {
      n?.(), a?.();
    }), t.querySelector(".o-toast__content").append(l);
  }
  const i = g({ label: "", variant: "ghost", startIcon: "x" });
  return i.classList.add("o-btn--icon"), i.setAttribute("aria-label", "Close"), i.querySelector("span")?.remove(), i.addEventListener("click", () => a?.()), t.append(i), t;
}
function $e({ duration: e = 5e3, ...s } = {}) {
  let o = document.querySelector(".o-toaster");
  o || (o = document.createElement("section"), o.className = "o-toaster", o.setAttribute("aria-label", "Notifications"), document.body.append(o));
  let r;
  const n = () => {
    clearTimeout(r), a.classList.add("is-leaving"), setTimeout(() => a.remove(), 160);
  }, a = U({ ...s, onClose: n });
  o.append(a);
  const t = () => {
    s.type !== "loading" && e && (r = setTimeout(n, e));
  };
  return a.addEventListener("mouseenter", () => clearTimeout(r)), a.addEventListener("mouseleave", t), t(), n;
}
let J = 0;
const Z = () => {
  const e = g({ label: "", variant: "ghost", startIcon: "x" });
  return e.classList.add("o-btn--icon"), e.setAttribute("aria-label", "Close"), e.querySelector("span")?.remove(), e;
};
function S(e, {
  label: s = "",
  title: o = "Dialog title",
  description: r = "",
  body: n = "",
  primaryLabel: a = "Save",
  cancelLabel: t = "Cancel",
  tertiaryLabel: d = "",
  destructive: i = !1,
  footer: l = !0,
  closable: u = !0,
  onPrimary: c,
  onClose: b,
  prefix: p = "o-dialog"
} = {}) {
  const v = `${p}-${++J}`;
  e.setAttribute("aria-labelledby", `${v}-title`), r && e.setAttribute("aria-describedby", `${v}-desc`), e.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${s ? `<p class="o-dialog__label">${s}</p>` : ""}<h2 class="o-dialog__title" id="${v}-title">${o}</h2>${r ? `<p class="o-dialog__desc" id="${v}-desc">${r}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const y = e.querySelector(".o-dialog__body");
  if (typeof n == "string" ? y.innerHTML = n : n && y.append(n), n || y.remove(), u) {
    const m = Z();
    m.addEventListener("click", () => b?.()), e.querySelector("header").append(m);
  }
  if (l) {
    const m = document.createElement("footer");
    m.className = "o-dialog__footer", d && m.append(g({ label: d, variant: "ghost" }));
    const $ = document.createElement("span");
    if ($.className = "o-dialog__spacer", m.append($), t) {
      const _ = g({ label: t, variant: "outline" });
      _.addEventListener("click", () => b?.()), m.append(_);
    }
    const h = g({ label: a, variant: i ? "destructive" : "primary" });
    h.addEventListener("click", () => c?.()), m.append(h), e.append(m);
  }
  return e;
}
function ve({ size: e = "md", ...s } = {}) {
  const o = document.createElement("div");
  return o.className = `o-dialog o-dialog--${e}`, o.setAttribute("role", "dialog"), S(o, s);
}
function fe({ size: e = "md", onPrimary: s, onClose: o, ...r } = {}) {
  const n = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-dialog--${e}`;
  const t = () => {
    a.close();
  };
  return a.addEventListener("close", () => {
    a.remove(), o?.(), n?.focus?.();
  }), S(a, { ...r, onClose: t, onPrimary: () => {
    s?.(), t();
  } }), document.body.append(a), a.showModal(), t;
}
function _e({ size: e = "md", ...s } = {}) {
  const o = document.createElement("div");
  return o.className = `o-dialog o-sheet o-dialog--${e}`, o.setAttribute("role", "dialog"), S(o, { prefix: "o-sheet", ...s });
}
function ge({ size: e = "md", onPrimary: s, onClose: o, ...r } = {}) {
  const n = document.activeElement, a = document.createElement("dialog");
  a.className = `o-dialog o-sheet o-dialog--${e}`;
  const t = () => a.close();
  return a.addEventListener("close", () => {
    a.remove(), o?.(), n?.focus?.();
  }), S(a, { prefix: "o-sheet", ...r, onClose: t, onPrimary: () => {
    s?.(), t();
  } }), document.body.append(a), a.showModal(), t;
}
function K({ items: e = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const s = document.createElement("nav");
  return s.className = "o-breadcrumb", s.setAttribute("aria-label", "Breadcrumb"), s.innerHTML = `<ol>${e.map((o, r) => r < e.length - 1 ? `<li><a href="#">${o}</a>${f("chevronRight")}</li>` : `<li><span aria-current="page">${o}</span></li>`).join("")}</ol>`, s;
}
function O({ tabs: e = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: s = 0, onChange: o, label: r = "Sections" } = {}) {
  const n = document.createElement("div");
  n.className = "o-tabs", n.setAttribute("role", "tablist"), n.setAttribute("aria-label", r);
  const a = (t, d) => {
    n.querySelectorAll(".o-tab").forEach((i, l) => {
      i.setAttribute("aria-selected", String(t === l)), i.tabIndex = t === l ? 0 : -1, t === l && d && i.focus();
    }), o?.(t);
  };
  return e.forEach((t, d) => {
    const i = document.createElement("button");
    i.type = "button", i.className = "o-tab", i.setAttribute("role", "tab"), i.textContent = t.label, t.count !== void 0 && i.append(E({ label: String(t.count), tone: "neutral" })), i.addEventListener("click", () => a(d)), i.addEventListener("keydown", (l) => {
      const u = e.length;
      l.key === "ArrowRight" && (l.preventDefault(), a((d + 1) % u, !0)), l.key === "ArrowLeft" && (l.preventDefault(), a((d - 1 + u) % u, !0)), l.key === "Home" && (l.preventDefault(), a(0, !0)), l.key === "End" && (l.preventDefault(), a(u - 1, !0));
    }), n.append(i);
  }), n.querySelectorAll(".o-tab").forEach((t, d) => {
    t.setAttribute("aria-selected", String(d === s)), t.tabIndex = d === s ? 0 : -1;
  }), n;
}
function ye({
  breadcrumb: e = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: s = "Journal voucher JV-0142",
  status: o = "Draft",
  statusTone: r = "warning",
  meta: n = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: a = "Save draft",
  primaryLabel: t = "Submit for approval",
  primaryIcon: d = "send",
  showMore: i = !0,
  tabs: l = !0
} = {}) {
  const u = document.createElement("header");
  u.className = `o-page-header${l ? "" : " o-page-header--no-tabs"}`, e?.length && u.append(K({ items: e }));
  const c = document.createElement("div");
  c.className = "o-page-header__row", c.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${s}</h1></div><div class="o-page-header__actions"></div>`, o && c.firstElementChild.append(E({ label: o, tone: r, size: "md" }));
  const b = c.lastElementChild;
  if (i) {
    const p = g({ label: "", variant: "outline", startIcon: "more" });
    p.classList.add("o-btn--icon"), p.setAttribute("aria-label", "More actions"), p.querySelector("span")?.remove(), b.append(p);
  }
  if (a && b.append(g({ label: a, variant: "outline" })), t && b.append(g({ label: t, startIcon: d })), u.append(c), n) {
    const p = document.createElement("p");
    p.className = "o-page-header__meta", p.textContent = n, u.append(p);
  }
  return l && u.append(O(Array.isArray(l) ? { tabs: l } : {})), u;
}
const z = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], G = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger" },
  { group: "Reports" }
];
function Ee({ brand: e = "Kestrel", product: s = "ERP", modules: o = z, activeModule: r = 1, title: n = "Accounts & Finance", nav: a = G } = {}) {
  const t = document.createElement("aside");
  t.className = "o-sidebar", t.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${e[0]}</span>${e} <span>${s}</span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${o.map(([l, u], c) => `<button type="button" class="o-rail-item"${c === r ? ' aria-current="true"' : ""}>${f(l)}<span>${u}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${n}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${n}</h2></div><div data-nav></div></nav></div>`;
  const d = g({ label: "", variant: "ghost", startIcon: "panel" });
  d.classList.add("o-btn--icon"), d.setAttribute("aria-label", "Collapse sidebar"), d.querySelector("span")?.remove(), t.querySelector(".o-sidebar__head").append(d);
  const i = t.querySelector("[data-nav]");
  return a.forEach((l, u) => {
    if (l.group) {
      const p = document.createElement("p");
      p.className = "o-sidebar__group", p.textContent = l.group, i.append(p);
      return;
    }
    if (!l.items) {
      const p = document.createElement("a");
      p.href = "#", p.className = "o-side-item", p.innerHTML = `<span>${l.label}</span>`, l.current && p.setAttribute("aria-current", "page"), i.append(p);
      return;
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "o-side-item", c.setAttribute("aria-expanded", String(!!l.open)), c.setAttribute("aria-controls", `o-tree-${u}`), c.innerHTML = `<span>${l.label}</span>${f("chevronDown")}`;
    const b = document.createElement("ul");
    b.className = "o-side-tree", b.id = `o-tree-${u}`, b.hidden = !l.open, l.items.forEach((p) => {
      const v = document.createElement("li");
      v.innerHTML = `<a href="#" class="o-side-sub"${p.current ? ' aria-current="page"' : ""}><span>${p.label}</span></a>`, p.count && v.querySelector("span").append(E({ label: String(p.count), tone: "neutral" })), b.append(v);
    }), c.addEventListener("click", () => {
      const p = c.getAttribute("aria-expanded") !== "true";
      c.setAttribute("aria-expanded", String(p)), b.hidden = !p;
    }), i.append(c, b);
  }), t.querySelectorAll(".o-rail-item").forEach((l) => l.addEventListener("click", () => {
    t.querySelectorAll(".o-rail-item").forEach((u) => u.removeAttribute("aria-current")), l.setAttribute("aria-current", "true");
  })), t;
}
function Me({ placeholder: e = "Search vouchers, ledgers, parties…", notifications: s = 12, name: o = "Sajal Ahmed", role: r = "Accountant" } = {}) {
  const n = document.createElement("header");
  n.className = "o-header";
  const a = o.split(" ").map((l) => l[0]).join("").slice(0, 2).toUpperCase();
  n.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${f("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${e}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${a}</span><span class="o-user__text"><span class="o-user__name">${o}</span><span class="o-user__role">${r}</span></span>${f("chevronDown")}</button></div>`;
  const t = g({ label: "", variant: "ghost", startIcon: "bell" });
  t.classList.add("o-btn--icon"), t.querySelector("span")?.remove(), t.setAttribute("aria-label", s ? `Notifications, ${s} unread` : "Notifications");
  const d = n.querySelector(".o-notify");
  if (d.append(t), s) {
    const l = document.createElement("span");
    l.className = "o-notify__badge", l.setAttribute("aria-hidden", "true"), l.textContent = s > 99 ? "99+" : s, d.append(l);
  }
  const i = n.querySelector("input");
  return document.addEventListener("keydown", (l) => {
    (l.ctrlKey || l.metaKey) && l.key.toLowerCase() === "k" && n.isConnected && (l.preventDefault(), i.focus());
  }), n;
}
export {
  be as Alert,
  re as Avatar,
  E as Badge,
  K as Breadcrumb,
  g as Button,
  ne as Card,
  w as Checkbox,
  de as DescriptionList,
  ve as Dialog,
  ce as EmptyState,
  Me as Header,
  X as Input,
  se as Kbd,
  ae as NumberInput,
  ye as PageHeader,
  he as Pagination,
  pe as ProgressBar,
  ee as RadioGroup,
  Y as Select,
  _e as Sheet,
  Ee as Sidebar,
  le as Skeleton,
  ie as Spinner,
  oe as Stat,
  te as Switch,
  me as Table,
  O as Tabs,
  Q as Textarea,
  U as Toast,
  V as Tooltip,
  ue as addTooltip,
  f as icon,
  W as iconNames,
  fe as openDialog,
  ge as openSheet,
  $e as showToast
};
