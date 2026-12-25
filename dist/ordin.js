const x = {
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
}, j = Object.keys(x), $ = (t, c = "o-icon") => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x[t] || ""}</svg>`;
function y({ label: t = "Button", variant: c = "primary", startIcon: s = "", endIcon: i = "", disabled: o = !1, loading: n = !1 } = {}) {
  const e = document.createElement("button");
  e.type = "button", e.className = `o-btn o-btn--${c}${n ? " o-btn--loading" : ""}`, e.disabled = o, n && e.setAttribute("aria-busy", "true");
  const l = n ? '<span class="o-spinner" aria-hidden="true"></span>' : s ? $(s) : "";
  return e.innerHTML = `${l}<span>${t}</span>${i && !n ? $(i) : ""}`, e;
}
let w = 0;
function J({
  label: t = "Label",
  value: c = "",
  placeholder: s = "Placeholder",
  helper: i = "",
  state: o = "default",
  required: n = !1,
  optional: e = !1,
  leadingIcon: l = "",
  prefix: r = "",
  suffix: a = "",
  type: p = "text"
} = {}) {
  const b = `o-input-${++w}`, h = document.createElement("div");
  h.className = `o-field${o !== "default" ? ` o-field--${o}` : ""}`;
  const u = o === "error" || o === "warning" ? $("alert", "o-icon o-input__status") : "", f = i ? `${b}-help` : "";
  return h.innerHTML = `
    <label class="o-field__label" for="${b}">${t}${n ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}${e ? '<span class="o-field__optional">(optional)</span>' : ""}</label>
    <div class="o-input">
      ${l ? $(l) : ""}${r ? `<span class="o-input__affix">${r}</span>` : ""}
      <input id="${b}" type="${p}" placeholder="${s}"${f ? ` aria-describedby="${f}"` : ""}${o === "error" ? ' aria-invalid="true"' : ""}${o === "readonly" ? " readonly" : ""}${o === "disabled" ? " disabled" : ""}${n ? " required" : ""}>
      ${a ? `<span class="o-input__affix">${a}</span>` : ""}${u}
    </div>
    ${i ? `<span class="o-field__helper" id="${f}">${i}</span>` : ""}`, h.querySelector("input").value = c, h;
}
let N = 0;
function Z({
  label: t = "Bank account",
  options: c = ["City Bank — Current", "BRAC Bank — Savings", "Dutch-Bangla Bank — Current"],
  value: s = "",
  placeholder: i = "Select an option",
  helper: o = "",
  state: n = "default",
  required: e = !1
} = {}) {
  const l = `o-select-${++N}`, r = o ? `${l}-help` : "", a = document.createElement("div");
  a.className = `o-field${n !== "default" ? ` o-field--${n}` : ""}`, a.innerHTML = `<label class="o-field__label" for="${l}">${t}${e ? '<span class="o-field__required" aria-hidden="true">*</span>' : ""}</label>
    <div class="o-select"><select id="${l}"${e ? " required" : ""}${n === "disabled" || n === "readonly" ? " disabled" : ""}${n === "error" ? ' aria-invalid="true"' : ""}${r ? ` aria-describedby="${r}"` : ""}>
      <option value="" disabled>${i}</option>${c.map((h) => `<option>${h}</option>`).join("")}</select>${$("chevronDown")}</div>
    ${o ? `<span class="o-field__helper" id="${r}">${o}</span>` : ""}`;
  const p = a.querySelector("select");
  p.value = s;
  const b = () => a.querySelector(".o-select").classList.toggle("o-select--empty", !p.value);
  return p.addEventListener("change", b), b(), a;
}
function S({ label: t = "Include VAT", description: c = "", checked: s = !1, state: i = "default" } = {}) {
  const o = document.createElement("label");
  o.className = `o-check${i !== "default" ? ` o-check--${i}` : ""}`, o.innerHTML = `<span class="o-check__control"><input type="checkbox"${i === "disabled" ? " disabled" : ""}${i === "error" ? ' aria-invalid="true"' : ""}${i === "readonly" ? ' aria-readonly="true"' : ""}><span class="o-check__box" aria-hidden="true">${$("check", "o-icon o-icon--check")}${$("minus", "o-icon o-icon--minus")}</span></span>${t || c ? `<span class="o-check__content">${t ? `<span class="o-check__label">${t}</span>` : ""}${c ? `<span class="o-check__desc">${c}</span>` : ""}</span>` : ""}`;
  const n = o.querySelector("input");
  return n.checked = s === !0, n.indeterminate = s === "indeterminate", i === "readonly" && n.addEventListener("click", (e) => e.preventDefault()), t || n.setAttribute("aria-label", "Select"), o;
}
function M({ label: t = "Badge", variant: c = "subtle", tone: s = "neutral", size: i = "sm", dot: o = !1, iconName: n = "" } = {}) {
  const e = document.createElement("span");
  return e.className = `o-badge o-badge--${c} o-badge--${s}${i === "md" ? " o-badge--md" : ""}`, e.innerHTML = `${o ? '<span class="o-badge__dot" aria-hidden="true"></span>' : ""}${n ? $(n) : ""}<span>${t}</span>`, e;
}
const A = (t) => Number(t).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), q = { Draft: "neutral", "In review": "info", Approved: "success", Pending: "warning", Rejected: "error" };
function U({ columns: t, rows: c, selectable: s = !1, compact: i = !1, actions: o = !1, footer: n = !1, caption: e = "Journal vouchers" }) {
  let l = [...c], r = { key: null, dir: "asc" };
  const a = /* @__PURE__ */ new Set(), p = document.createElement("div");
  p.className = "o-table-wrap";
  const b = () => {
    const h = document.createElement("table");
    h.className = `o-table${i ? " o-table--compact" : ""}`;
    const u = r.key ? [...l].sort((d, v) => {
      const m = d[r.key], g = v[r.key], k = typeof m == "number" ? m - g : String(m).localeCompare(String(g));
      return r.dir === "asc" ? k : -k;
    }) : l, f = t.map((d) => {
      const v = d.type === "number" ? ' class="o-num"' : "";
      if (!d.sortable) return `<th scope="col"${v}>${d.label}</th>`;
      const m = r.key === d.key, g = m ? r.dir === "asc" ? "ascending" : "descending" : "none";
      return `<th scope="col"${v} aria-sort="${g}"><button type="button" class="o-sort" data-key="${d.key}" aria-sort-active="${m}">${d.label}${$(m ? r.dir === "asc" ? "arrowUp" : "arrowDown" : "arrowsUpDown")}</button></th>`;
    }).join(""), _ = (d, v) => {
      const m = v[d.key];
      return d.type === "number" ? `<td class="o-num">${A(m)}</td>` : d.type === "link" ? `<td><a href="#">${m}</a></td>` : d.type === "muted" ? `<td class="o-muted">${m}</td>` : d.type === "status" ? `<td data-badge="${m}"></td>` : `<td>${m}</td>`;
    };
    if (h.innerHTML = `<caption class="sr-only" style="position:absolute;left:-9999px">${e}</caption>
      <thead><tr>${s ? '<th class="o-cell-check" data-all></th>' : ""}${f}${o ? '<th scope="col">Actions</th>' : ""}</tr></thead>
      <tbody>${u.map((d, v) => `<tr data-i="${l.indexOf(d)}" aria-selected="${a.has(l.indexOf(d))}">${s ? '<td class="o-cell-check" data-check></td>' : ""}${t.map((m) => _(m, d)).join("")}${o ? `<td><div class="o-actions"><button type="button" class="o-icon-btn" aria-label="Edit ${d[t[0].key]}">${$("pencil")}</button><button type="button" class="o-icon-btn" aria-label="Copy ${d[t[0].key]}">${$("copy")}</button><button type="button" class="o-icon-btn o-icon-btn--danger" aria-label="Delete ${d[t[0].key]}">${$("trash")}</button></div></td>` : ""}</tr>`).join("")}</tbody>
      ${n ? `<tfoot><tr>${s ? "<td></td>" : ""}${t.map((d, v) => d.type === "number" ? `<td class="o-num">${A(l.reduce((m, g) => m + g[d.key], 0))}</td>` : `<td>${v === 0 ? "Total" : ""}</td>`).join("")}${o ? "<td></td>" : ""}</tr></tfoot>` : ""}`, h.querySelectorAll("[data-badge]").forEach((d) => d.append(M({ label: d.dataset.badge, tone: q[d.dataset.badge] || "neutral" }))), s) {
      const d = S({ label: "", checked: a.size === 0 ? !1 : a.size === l.length ? !0 : "indeterminate" });
      d.querySelector("input").setAttribute("aria-label", "Select all rows"), d.querySelector("input").addEventListener("change", (v) => {
        l.forEach((m, g) => v.target.checked ? a.add(g) : a.delete(g)), b();
      }), h.querySelector("[data-all]").append(d), h.querySelectorAll("[data-check]").forEach((v) => {
        const m = Number(v.parentElement.dataset.i), g = S({ label: "", checked: a.has(m) });
        g.querySelector("input").setAttribute("aria-label", `Select ${l[m][t[0].key]}`), g.querySelector("input").addEventListener("change", (k) => {
          k.target.checked ? a.add(m) : a.delete(m), b();
        }), v.append(g);
      });
    }
    h.querySelectorAll(".o-sort").forEach((d) => d.addEventListener("click", () => {
      const v = d.dataset.key;
      r = { key: v, dir: r.key === v && r.dir === "asc" ? "desc" : "asc" }, b(), p.querySelector(`.o-sort[data-key="${v}"]`).focus();
    })), p.replaceChildren(h);
  };
  return b(), p;
}
let C = 0;
function F({ total: t = 42, page: c = 1, perPage: s = 10, perPageOptions: i = [10, 20, 50], noun: o = "bookings", onChange: n } = {}) {
  const e = document.createElement("nav");
  e.className = "o-pagination", e.setAttribute("aria-label", "Pagination");
  const l = `o-pg-${++C}`;
  let r = { page: c, perPage: s };
  const a = () => {
    const p = Math.max(1, Math.ceil(t / r.perPage));
    r.page = Math.min(Math.max(1, r.page), p);
    const b = t ? (r.page - 1) * r.perPage + 1 : 0, h = Math.min(t, r.page * r.perPage);
    e.innerHTML = `
      <span class="o-pagination__range" aria-live="polite">${b}–${h} of ${t} ${o}</span>
      <div class="o-pagination__controls">
        <div class="o-pagination__rows"><label class="o-pagination__label" for="${l}">Rows per page</label>
          <div class="o-select"><select id="${l}">${i.map((u) => `<option${u === r.perPage ? " selected" : ""}>${u}</option>`).join("")}</select>${$("chevronDown")}</div></div>
        <span class="o-pagination__page">Page ${r.page} of ${p}</span>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="-1" aria-label="Previous page"${r.page === 1 ? " disabled" : ""}>${$("chevronLeft")}</button>
        <button type="button" class="o-btn o-btn--outline o-btn--icon" data-dir="1" aria-label="Next page"${r.page === p ? " disabled" : ""}>${$("chevronRight")}</button>
      </div>`, e.querySelector("select").addEventListener("change", (u) => {
      r = { page: 1, perPage: Number(u.target.value) }, a(), n?.(r), e.querySelector("select").focus();
    }), e.querySelectorAll("[data-dir]").forEach((u) => u.addEventListener("click", () => {
      r.page += Number(u.dataset.dir), a(), n?.(r);
      const f = e.querySelector(`[data-dir="${u.dataset.dir}"]`);
      (f.disabled ? e.querySelector("[data-dir]:not([disabled])") : f)?.focus();
    }));
  };
  return a(), e;
}
const H = { neutral: "info", info: "info", success: "checkCircle", warning: "triangle", error: "xCircle" };
function K({
  tone: t = "info",
  title: c = "Bank statement imported",
  description: s = "42 entries matched, 3 need review.",
  showIcon: i = !0,
  actionLabel: o = "",
  closable: n = !0
} = {}) {
  const e = document.createElement("div");
  if (e.className = `o-alert o-alert--${t}`, e.setAttribute("role", t === "error" || t === "warning" ? "alert" : "status"), e.innerHTML = `${i ? `<span class="o-alert__icon">${$(H[t])}</span>` : ""}
    <div class="o-alert__content"><p class="o-alert__title">${c}</p>${s ? `<p class="o-alert__desc">${s}</p>` : ""}</div>`, o) {
    const l = document.createElement("div");
    l.className = "o-alert__actions", l.append(y({ label: o, variant: "outline" })), e.querySelector(".o-alert__content").append(l);
  }
  if (n) {
    const l = y({ label: "", variant: "ghost", startIcon: "x" });
    l.classList.add("o-btn--icon", "o-alert__close"), l.setAttribute("aria-label", "Close"), l.querySelector("span:not(.o-spinner)")?.remove(), l.addEventListener("click", () => e.remove()), e.append(l);
  }
  return e;
}
const L = { default: "", success: "checkCircle", error: "xCircle", warning: "triangle", info: "info" };
function T({ type: t = "success", title: c = "Voucher posted", description: s = "JV-0142 was posted to the general ledger.", actionLabel: i = "", onAction: o, onClose: n } = {}) {
  const e = document.createElement("div");
  e.className = `o-toast o-toast--${t}`, e.setAttribute("role", t === "error" ? "alert" : "status");
  const l = t === "loading" ? '<span class="o-spinner" aria-hidden="true"></span>' : L[t] ? $(L[t]) : "";
  if (e.innerHTML = `${l ? `<span class="o-toast__icon">${l}</span>` : ""}<div class="o-toast__content"><p class="o-toast__title">${c}</p>${s ? `<p class="o-toast__desc">${s}</p>` : ""}</div>`, i) {
    const a = y({ label: i, variant: "outline" });
    a.classList.add("o-toast__action"), a.addEventListener("click", () => {
      o?.(), n?.();
    }), e.querySelector(".o-toast__content").append(a);
  }
  const r = y({ label: "", variant: "ghost", startIcon: "x" });
  return r.classList.add("o-btn--icon"), r.setAttribute("aria-label", "Close"), r.querySelector("span")?.remove(), r.addEventListener("click", () => n?.()), e.append(r), e;
}
function z({ duration: t = 5e3, ...c } = {}) {
  let s = document.querySelector(".o-toaster");
  s || (s = document.createElement("section"), s.className = "o-toaster", s.setAttribute("aria-label", "Notifications"), document.body.append(s));
  let i;
  const o = () => {
    clearTimeout(i), n.classList.add("is-leaving"), setTimeout(() => n.remove(), 160);
  }, n = T({ ...c, onClose: o });
  s.append(n);
  const e = () => {
    c.type !== "loading" && t && (i = setTimeout(o, t));
  };
  return n.addEventListener("mouseenter", () => clearTimeout(i)), n.addEventListener("mouseleave", e), e(), o;
}
let D = 0;
const P = () => {
  const t = y({ label: "", variant: "ghost", startIcon: "x" });
  return t.classList.add("o-btn--icon"), t.setAttribute("aria-label", "Close"), t.querySelector("span")?.remove(), t;
};
function E(t, {
  label: c = "",
  title: s = "Dialog title",
  description: i = "",
  body: o = "",
  primaryLabel: n = "Save",
  cancelLabel: e = "Cancel",
  tertiaryLabel: l = "",
  destructive: r = !1,
  footer: a = !0,
  closable: p = !0,
  onPrimary: b,
  onClose: h,
  prefix: u = "o-dialog"
} = {}) {
  const f = `${u}-${++D}`;
  t.setAttribute("aria-labelledby", `${f}-title`), i && t.setAttribute("aria-describedby", `${f}-desc`), t.innerHTML = `<header class="o-dialog__header"><div class="o-dialog__text">${c ? `<p class="o-dialog__label">${c}</p>` : ""}<h2 class="o-dialog__title" id="${f}-title">${s}</h2>${i ? `<p class="o-dialog__desc" id="${f}-desc">${i}</p>` : ""}</div></header><div class="o-dialog__body"></div>`;
  const _ = t.querySelector(".o-dialog__body");
  if (typeof o == "string" ? _.innerHTML = o : o && _.append(o), o || _.remove(), p) {
    const d = P();
    d.addEventListener("click", () => h?.()), t.querySelector("header").append(d);
  }
  if (a) {
    const d = document.createElement("footer");
    d.className = "o-dialog__footer", l && d.append(y({ label: l, variant: "ghost" }));
    const v = document.createElement("span");
    if (v.className = "o-dialog__spacer", d.append(v), e) {
      const g = y({ label: e, variant: "outline" });
      g.addEventListener("click", () => h?.()), d.append(g);
    }
    const m = y({ label: n, variant: r ? "destructive" : "primary" });
    m.addEventListener("click", () => b?.()), d.append(m), t.append(d);
  }
  return t;
}
function O({ size: t = "md", ...c } = {}) {
  const s = document.createElement("div");
  return s.className = `o-dialog o-dialog--${t}`, s.setAttribute("role", "dialog"), E(s, c);
}
function G({ size: t = "md", onPrimary: c, onClose: s, ...i } = {}) {
  const o = document.activeElement, n = document.createElement("dialog");
  n.className = `o-dialog o-dialog--${t}`;
  const e = () => {
    n.close();
  };
  return n.addEventListener("close", () => {
    n.remove(), s?.(), o?.focus?.();
  }), E(n, { ...i, onClose: e, onPrimary: () => {
    c?.(), e();
  } }), document.body.append(n), n.showModal(), e;
}
function Q({ size: t = "md", ...c } = {}) {
  const s = document.createElement("div");
  return s.className = `o-dialog o-sheet o-dialog--${t}`, s.setAttribute("role", "dialog"), E(s, { prefix: "o-sheet", ...c });
}
function W({ size: t = "md", onPrimary: c, onClose: s, ...i } = {}) {
  const o = document.activeElement, n = document.createElement("dialog");
  n.className = `o-dialog o-sheet o-dialog--${t}`;
  const e = () => n.close();
  return n.addEventListener("close", () => {
    n.remove(), s?.(), o?.focus?.();
  }), E(n, { prefix: "o-sheet", ...i, onClose: e, onPrimary: () => {
    c?.(), e();
  } }), document.body.append(n), n.showModal(), e;
}
function B({ items: t = ["Accounts & Finance", "Vouchers", "Journal vouchers"] } = {}) {
  const c = document.createElement("nav");
  return c.className = "o-breadcrumb", c.setAttribute("aria-label", "Breadcrumb"), c.innerHTML = `<ol>${t.map((s, i) => i < t.length - 1 ? `<li><a href="#">${s}</a>${$("chevronRight")}</li>` : `<li><span aria-current="page">${s}</span></li>`).join("")}</ol>`, c;
}
function I({ tabs: t = [{ label: "Lines", count: 3 }, { label: "Attachments", count: 2 }, { label: "Approval" }, { label: "History" }], selected: c = 0, onChange: s, label: i = "Sections" } = {}) {
  const o = document.createElement("div");
  o.className = "o-tabs", o.setAttribute("role", "tablist"), o.setAttribute("aria-label", i);
  const n = (e, l) => {
    o.querySelectorAll(".o-tab").forEach((r, a) => {
      r.setAttribute("aria-selected", String(e === a)), r.tabIndex = e === a ? 0 : -1, e === a && l && r.focus();
    }), s?.(e);
  };
  return t.forEach((e, l) => {
    const r = document.createElement("button");
    r.type = "button", r.className = "o-tab", r.setAttribute("role", "tab"), r.textContent = e.label, e.count !== void 0 && r.append(M({ label: String(e.count), tone: "neutral" })), r.addEventListener("click", () => n(l)), r.addEventListener("keydown", (a) => {
      const p = t.length;
      a.key === "ArrowRight" && (a.preventDefault(), n((l + 1) % p, !0)), a.key === "ArrowLeft" && (a.preventDefault(), n((l - 1 + p) % p, !0)), a.key === "Home" && (a.preventDefault(), n(0, !0)), a.key === "End" && (a.preventDefault(), n(p - 1, !0));
    }), o.append(r);
  }), o.querySelectorAll(".o-tab").forEach((e, l) => {
    e.setAttribute("aria-selected", String(l === c)), e.tabIndex = l === c ? 0 : -1;
  }), o;
}
function X({
  breadcrumb: t = ["Accounts & Finance", "Vouchers", "Journal vouchers", "JV-0142"],
  title: c = "Journal voucher JV-0142",
  status: s = "Draft",
  statusTone: i = "warning",
  meta: o = "Created by Sajal Ahmed · 21 Nov 2026 · Unit 2",
  secondaryLabel: n = "Save draft",
  primaryLabel: e = "Submit for approval",
  primaryIcon: l = "send",
  showMore: r = !0,
  tabs: a = !0
} = {}) {
  const p = document.createElement("header");
  p.className = `o-page-header${a ? "" : " o-page-header--no-tabs"}`, t?.length && p.append(B({ items: t }));
  const b = document.createElement("div");
  b.className = "o-page-header__row", b.innerHTML = `<div class="o-page-header__title-group"><h1 class="o-page-header__title">${c}</h1></div><div class="o-page-header__actions"></div>`, s && b.firstElementChild.append(M({ label: s, tone: i, size: "md" }));
  const h = b.lastElementChild;
  if (r) {
    const u = y({ label: "", variant: "outline", startIcon: "more" });
    u.classList.add("o-btn--icon"), u.setAttribute("aria-label", "More actions"), u.querySelector("span")?.remove(), h.append(u);
  }
  if (n && h.append(y({ label: n, variant: "outline" })), e && h.append(y({ label: e, startIcon: l })), p.append(b), o) {
    const u = document.createElement("p");
    u.className = "o-page-header__meta", u.textContent = o, p.append(u);
  }
  return a && p.append(I(Array.isArray(a) ? { tabs: a } : {})), p;
}
const V = [["home", "Home"], ["bank", "Accounts"], ["box", "Inventory"], ["cart", "Purchase"], ["users", "HR"], ["chart", "Reports"]], R = [
  { label: "Dashboard" },
  { group: "Transactions" },
  { label: "Vouchers", open: !0, items: [{ label: "Journal voucher", count: 12 }, { label: "Payment voucher", current: !0 }, { label: "Receipt voucher" }, { label: "Contra voucher" }] },
  { label: "Bank reconciliation" },
  { group: "Ledger" },
  { group: "Reports" }
];
function Y({ brand: t = "Kestrel", product: c = "ERP", modules: s = V, activeModule: i = 1, title: o = "Accounts & Finance", nav: n = R } = {}) {
  const e = document.createElement("aside");
  e.className = "o-sidebar", e.innerHTML = `<div class="o-sidebar__logo"><span class="o-sidebar__mark" aria-hidden="true">${t[0]}</span>${t} <span>${c}</span></div>
    <div class="o-sidebar__body"><nav class="o-sidebar__rail" aria-label="Modules">${s.map(([a, p], b) => `<button type="button" class="o-rail-item"${b === i ? ' aria-current="true"' : ""}>${$(a)}<span>${p}</span></button>`).join("")}</nav>
    <nav class="o-sidebar__panel" aria-label="${o}"><div class="o-sidebar__head"><h2 class="o-sidebar__title">${o}</h2></div><div data-nav></div></nav></div>`;
  const l = y({ label: "", variant: "ghost", startIcon: "panel" });
  l.classList.add("o-btn--icon"), l.setAttribute("aria-label", "Collapse sidebar"), l.querySelector("span")?.remove(), e.querySelector(".o-sidebar__head").append(l);
  const r = e.querySelector("[data-nav]");
  return n.forEach((a, p) => {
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
    const b = document.createElement("button");
    b.type = "button", b.className = "o-side-item", b.setAttribute("aria-expanded", String(!!a.open)), b.setAttribute("aria-controls", `o-tree-${p}`), b.innerHTML = `<span>${a.label}</span>${$("chevronDown")}`;
    const h = document.createElement("ul");
    h.className = "o-side-tree", h.id = `o-tree-${p}`, h.hidden = !a.open, a.items.forEach((u) => {
      const f = document.createElement("li");
      f.innerHTML = `<a href="#" class="o-side-sub"${u.current ? ' aria-current="page"' : ""}><span>${u.label}</span></a>`, u.count && f.querySelector("span").append(M({ label: String(u.count), tone: "neutral" })), h.append(f);
    }), b.addEventListener("click", () => {
      const u = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(u)), h.hidden = !u;
    }), r.append(b, h);
  }), e.querySelectorAll(".o-rail-item").forEach((a) => a.addEventListener("click", () => {
    e.querySelectorAll(".o-rail-item").forEach((p) => p.removeAttribute("aria-current")), a.setAttribute("aria-current", "true");
  })), e;
}
function ee({ placeholder: t = "Search vouchers, ledgers, parties…", notifications: c = 12, name: s = "Sajal Ahmed", role: i = "Accountant" } = {}) {
  const o = document.createElement("header");
  o.className = "o-header";
  const n = s.split(" ").map((a) => a[0]).join("").slice(0, 2).toUpperCase();
  o.innerHTML = `<div class="o-header__left"></div>
    <label class="o-search">${$("search")}<span style="position:absolute;left:-9999px">Search</span><input type="search" placeholder="${t}"><kbd class="o-kbd">Ctrl K</kbd></label>
    <div class="o-header__right"><span class="o-notify"></span>
      <button type="button" class="o-user" aria-haspopup="menu"><span class="o-avatar" aria-hidden="true">${n}</span><span class="o-user__text"><span class="o-user__name">${s}</span><span class="o-user__role">${i}</span></span>${$("chevronDown")}</button></div>`;
  const e = y({ label: "", variant: "ghost", startIcon: "bell" });
  e.classList.add("o-btn--icon"), e.querySelector("span")?.remove(), e.setAttribute("aria-label", c ? `Notifications, ${c} unread` : "Notifications");
  const l = o.querySelector(".o-notify");
  if (l.append(e), c) {
    const a = document.createElement("span");
    a.className = "o-notify__badge", a.setAttribute("aria-hidden", "true"), a.textContent = c > 99 ? "99+" : c, l.append(a);
  }
  const r = o.querySelector("input");
  return document.addEventListener("keydown", (a) => {
    (a.ctrlKey || a.metaKey) && a.key.toLowerCase() === "k" && o.isConnected && (a.preventDefault(), r.focus());
  }), o;
}
export {
  K as Alert,
  M as Badge,
  B as Breadcrumb,
  y as Button,
  S as Checkbox,
  O as Dialog,
  ee as Header,
  J as Input,
  X as PageHeader,
  F as Pagination,
  Z as Select,
  Q as Sheet,
  Y as Sidebar,
  U as Table,
  I as Tabs,
  T as Toast,
  $ as icon,
  j as iconNames,
  G as openDialog,
  W as openSheet,
  z as showToast
};
