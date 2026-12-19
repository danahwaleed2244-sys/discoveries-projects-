// أدوات مشتركة لمختبرات التطوير في صفحات المشاريع
(function () {
  const css = `
  .lx h2{margin:0 0 6px}
  .lx .lx-intro{margin:0 0 10px}
  .lx .lx-tag{display:inline-block;font-size:.78rem;padding:2px 10px;border-radius:999px;border:1px solid currentColor;opacity:.85;margin-bottom:6px}
  .lx .lx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
  .lx .lx-chip{font:inherit;border-radius:999px;padding:7px 12px;margin:3px;cursor:pointer;border:1px solid #64748b;background:transparent;color:inherit;font-weight:600}
  .lx .lx-chip.sel{outline:3px solid #facc15;outline-offset:1px}
  .lx .lx-box{border:1px dashed #64748b;border-radius:12px;padding:10px;min-height:90px;cursor:pointer}
  .lx .lx-box.target{border-style:solid;border-color:#facc15;box-shadow:0 0 0 2px rgba(250,204,21,.35)}
  .lx .lx-box h3{font-size:.95rem;margin:0 0 6px}
  .lx .lx-item{display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:rgba(100,116,139,.15);border-radius:10px;padding:6px 8px;margin:4px 0;font-size:.9rem}
  .lx .lx-item input{width:70px;padding:4px 6px;border-radius:8px;border:1px solid #64748b;background:transparent;color:inherit;font:inherit}
  .lx .lx-x{font:inherit;background:transparent;color:inherit;border:none;cursor:pointer;padding:0 4px;opacity:.7}
  .lx table{width:100%;border-collapse:collapse;font-size:.9rem;margin-top:8px}
  .lx th,.lx td{padding:6px;border-bottom:1px solid rgba(100,116,139,.35);text-align:center}
  .lx .lx-top{background:rgba(239,68,68,.18)}
  .lx .lx-res{border-radius:12px;padding:10px 12px;margin-top:10px;background:rgba(100,116,139,.15)}
  .lx .lx-good{background:rgba(34,197,94,.18)}
  .lx .lx-bad{background:rgba(239,68,68,.18)}
  .lx .lx-mid{background:rgba(250,204,21,.18)}
  .lx .lx-bar{height:14px;border-radius:8px;background:rgba(100,116,139,.25);overflow:hidden;margin:3px 0 8px}
  .lx .lx-bar>div{height:100%;border-radius:8px;transition:width .5s}
  .lx .lx-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
  .lx .lx-row label{display:flex;gap:6px;align-items:center}
  .lx input[type=range]{flex:1 1 180px;width:auto}
  .lx .lx-save{margin-top:10px}
  .lx .lx-saved{font-size:.85rem;opacity:.85;margin-inline-start:8px}
  .lx svg{width:100%;height:auto;display:block;border-radius:12px}
  .lx .lx-k{font-weight:700}
  .lx select{font:inherit;padding:6px;border-radius:8px;background:transparent;color:inherit;border:1px solid #64748b}
  .lx select option{color:#111}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const fmt = (n, d) => Number(n).toLocaleString("ar-SA", { maximumFractionDigits: d == null ? 1 : d, minimumFractionDigits: 0 });
  window.LX = {
    ar: fmt,
    // علامة النسبة المئوية على يسار العدد
    pct: (n, d) => `<bdi dir="ltr">٪${fmt(n, d == null ? 0 : d)}</bdi>`,
    // العدد مع المعدود: ١ مرة، ٢ مرتين، ٣-١٠ مرات، ١١+ مرة
    cnt: (n, one, two, many) => n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10) ? fmt(n, 0) + " " + many : fmt(n, 0) + " " + one,
    pctText: (n, d) => "٪" + fmt(n, d == null ? 0 : d),
    $: id => document.getElementById(id),
    esc: s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])),
    // زر يحفظ النتيجة في دفتر التطوير
    saveBtn(holder, getText) {
      const b = document.createElement("button");
      b.className = "lx-save";
      b.textContent = "سجّلي نتيجتي في دفتر التطوير";
      const m = document.createElement("span");
      m.className = "lx-saved";
      b.addEventListener("click", () => {
        const t = getText();
        if (!t) { m.textContent = "جربي المختبر أولاً."; return; }
        if (window.addDevLog) { window.addDevLog(t); m.textContent = "انحفظت في دفتر التطوير تحت."; }
        else m.textContent = "دفتر التطوير غير متاح الحين.";
      });
      holder.appendChild(b);
      holder.appendChild(m);
    }
  };
})();
