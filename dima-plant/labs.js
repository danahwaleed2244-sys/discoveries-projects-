// مختبرات التطوير: سقاية النباتات الذكية (ديما)
(function () {
  const { ar, cnt, pct, pctText, $, esc, saveBtn } = window.LX;
  const zone = $("labsZone");
  const PLANTS = {
    cactus: { name: "صبار", lo: 10, hi: 30, use: 4, ml: 30 },
    mint: { name: "نعناع", lo: 50, hi: 75, use: 12, ml: 150 },
    rose: { name: "ورد", lo: 35, hi: 55, use: 9, ml: 100 },
    tomato: { name: "طماطم", lo: 45, hi: 65, use: 11, ml: 200 }
  };
  zone.innerHTML = `
  <div class="card lx"><span class="lx-tag">مختبرات التطوير الجديدة</span>
    <h2>طوّري نظام السقي أكثر</h2>
    <p class="note lx-intro">ثلاث تجارب جديدة. جربي كل وحدة، وسجّلي نتيجتك في دفتر التطوير، عشان يكون عندك دليل تعرضينه على المحكّمين.</p>
  </div>

  <div class="card lx"><span class="lx-tag">المختبر ١</span>
    <h2>كل نبتة لها احتياج</h2>
    <p class="note lx-intro">اختاري النبتة، واضبطي متى يبدأ السقي ومتى يوقف، وشغّلي أسبوعين. الشريط الملوّن في الرسم هو الرطوبة المناسبة لهالنبتة (أرقام تقريبية للتوضيح).</p>
    <div id="p1Plants"></div>
    <div class="lx-row"><span>يبدأ السقي إذا قلّت الرطوبة عن</span><input type="range" id="p1Lo" min="5" max="80" value="40"><span class="lx-k" id="p1LoV"></span></div>
    <div class="lx-row"><span>يوقف السقي إذا وصلت الرطوبة</span><input type="range" id="p1Hi" min="20" max="98" value="75"><span class="lx-k" id="p1HiV"></span></div>
    <div class="lx-row"><button id="p1Run">شغّلي أسبوعين</button></div>
    <div id="p1Chart"></div><div id="p1Out"></div><div id="p1Save"></div>
  </div>

  <div class="card lx"><span class="lx-tag">المختبر ٢</span>
    <h2>وين أحط الحساس؟</h2>
    <p class="note lx-intro">الحساس يقرأ الرطوبة في المكان اللي هو فيه بس. اضغطي على مكان في الأصيص، والنظام يسقي إذا قراءة الحساس أقل من ${pctText(40)}. وشوفي وش يصير للجذور في ١٠ أيام.</p>
    <div id="p2Pot"></div>
    <div id="p2Out"></div><div id="p2Save"></div>
  </div>

  <div class="card lx"><span class="lx-tag">المختبر ٣</span>
    <h2>حديقة كاملة بخزان واحد</h2>
    <p class="note lx-intro">أضيفي أصائص، ورتّبيها حسب الأهمية بالأسهم. إذا قلّ ماء الخزان، النظام يسقي اللي فوق أول.</p>
    <div id="p3Add"></div>
    <div id="p3List"></div>
    <div class="lx-row"><span>سعة الخزان (لتر)</span><input type="range" id="p3Tank" min="1" max="10" step="0.5" value="5"><span class="lx-k" id="p3TankV"></span></div>
    <div class="lx-row"><button id="p3Run">شغّلي الحديقة</button></div>
    <div id="p3Out"></div><div id="p3Save"></div>
  </div>`;

  // ---------- المختبر ١ ----------
  let plant = "mint", s1 = "";
  function drawPlants() {
    $("p1Plants").innerHTML = Object.entries(PLANTS).map(([k, p]) => `<button class="lx-chip ${plant === k ? "sel" : ""}" data-pl="${k}">${p.name}</button>`).join("");
    zone.querySelectorAll("[data-pl]").forEach(b => b.addEventListener("click", () => { plant = b.dataset.pl; drawPlants(); $("p1Out").innerHTML = ""; $("p1Chart").innerHTML = ""; }));
  }
  function labels1() {
    let lo = +$("p1Lo").value, hi = +$("p1Hi").value;
    if (hi < lo + 5) { hi = lo + 5; $("p1Hi").value = hi; }
    $("p1LoV").innerHTML = pct(lo); $("p1HiV").innerHTML = pct(hi);
  }
  ["p1Lo", "p1Hi"].forEach(id => $(id).addEventListener("input", labels1));
  $("p1Run").addEventListener("click", () => {
    labels1();
    const p = PLANTS[plant], lo = +$("p1Lo").value, hi = +$("p1Hi").value;
    let m = (p.lo + p.hi) / 2, inR = 0, wet = 0, dry = 0, waters = 0;
    const pts = [];
    for (let t = 0; t < 56; t++) {
      m -= p.use / 4;
      if (m < lo) { m = Math.min(100, hi); waters++; }
      m = Math.max(0, m);
      pts.push(m);
      if (m > p.hi) wet++; else if (m < p.lo) dry++; else inR++;
    }
    const W = 320, H = 150, x = i => 10 + i * (W - 20) / 55, y = v => H - 10 - v * (H - 20) / 100;
    $("p1Chart").innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="background:rgba(100,116,139,.12);margin-top:10px">
      <rect x="10" y="${y(p.hi)}" width="${W - 20}" height="${y(p.lo) - y(p.hi)}" fill="rgba(52,211,153,.25)"/>
      <line x1="10" x2="${W - 10}" y1="${y(lo)}" y2="${y(lo)}" stroke="#f87171" stroke-dasharray="4 3"/>
      <polyline fill="none" stroke="#22d3ee" stroke-width="2.5" points="${pts.map((v, i) => x(i) + "," + y(v)).join(" ")}"/>
      <text x="${W - 12}" y="14" font-size="10" fill="#94a3b8" text-anchor="end">الرطوبة خلال ١٤ يوم</text></svg>`;
    const share = Math.round(inR / 56 * 100);
    let cls = "lx-good", msg = `ممتاز! ال${p.name} عاش في الرطوبة المناسبة أغلب الوقت.`;
    if (share < 70) {
      cls = "lx-bad";
      msg = wet > dry ? `التربة ظلت مبللة أكثر من احتياج ال${p.name}، والجذور ممكن تتعفن. نزّلي حد التوقف أو حد البداية.`
        : `ال${p.name} عطش وبدأ يذبل. ارفعي حد بداية السقي.`;
    } else if (share < 85) { cls = "lx-mid"; msg = `قريب! ال${p.name} كان في الرطوبة المناسبة أغلب الوقت، بس تقدرين تضبطينها أكثر.`; }
    $("p1Out").innerHTML = `<div class="lx-res ${cls}">الوقت في الرطوبة المناسبة: <span class="lx-k">${pct(share)}</span>. النظام سقى ${cnt(waters, "مرة وحدة", "مرتين", "مرات")}. ${msg}</div>`;
    s1 = `كل نبتة لها احتياج: ال${p.name}، يبدأ السقي عند ${pctText(lo)} ويوقف عند ${pctText(hi)}، والنبتة كانت في الرطوبة المناسبة ${pctText(share)} من الوقت.`;
  });
  drawPlants(); labels1();
  saveBtn($("p1Save"), () => s1);

  // ---------- المختبر ٢ ----------
  const POS = [
    { id: "top", name: "قريب من السطح", off: -22, x: 150, y: 62 },
    { id: "edge", name: "على طرف الأصيص", off: -12, x: 62, y: 110 },
    { id: "root", name: "عند الجذور", off: 0, x: 150, y: 125 },
    { id: "bottom", name: "في القاع", off: 20, x: 150, y: 178 }
  ];
  let pos = null, s2 = "";
  function drawPot() {
    $("p2Pot").innerHTML = `<svg viewBox="0 0 300 220" style="max-width:420px;margin:0 auto">
      <path d="M40 40 L260 40 L235 205 L65 205 Z" fill="#7c4a2a" stroke="#3f2414" stroke-width="3"/>
      <rect x="44" y="40" width="212" height="22" fill="#5b3a22"/>
      <path d="M150 10 C140 25 130 30 150 40 C170 30 160 25 150 10" fill="#34d399"/>
      <g stroke="#e7c9a0" stroke-width="2" fill="none"><path d="M150 45 L150 150"/><path d="M150 90 L118 135"/><path d="M150 95 L184 140"/><path d="M150 120 L130 160"/><path d="M150 118 L172 162"/></g>
      ${POS.map(p => `<g data-pos="${p.id}" style="cursor:pointer"><circle cx="${p.x}" cy="${p.y}" r="15" fill="${pos === p.id ? "#facc15" : "rgba(34,211,238,.85)"}" stroke="#0f172a" stroke-width="2"/><text x="${p.x}" y="${p.y + 4}" font-size="11" text-anchor="middle" fill="#0f172a">حساس</text></g>`).join("")}
    </svg><p class="note" style="text-align:center">${pos ? "اخترتِ: " + POS.find(p => p.id === pos).name : "اضغطي على دائرة لتحطين الحساس فيها."}</p>`;
    zone.querySelectorAll("[data-pos]").forEach(g => g.addEventListener("click", () => { pos = g.dataset.pos; drawPot(); run2(); }));
  }
  function run2() {
    const p = POS.find(x => x.id === pos);
    let R = 60, waters = 0, mn = 100, mx = 0, sum = 0;
    const rows = [];
    for (let d = 1; d <= 10; d++) {
      R -= 8;
      const read = Math.max(0, Math.min(100, R + p.off));
      let w = false;
      if (read < 40) { R = Math.min(95, R + 35); waters++; w = true; }
      mn = Math.min(mn, R); mx = Math.max(mx, R); sum += R;
      rows.push(`<tr><td>${ar(d)}</td><td>${pct(read)}</td><td>${pct(R)}</td><td>${w ? "سقى" : "—"}</td></tr>`);
    }
    const avg = sum / 10;
    let cls = "lx-good", msg = "قراءة الحساس قريبة من رطوبة الجذور، فالنظام سقى بالوقت الصح.";
    if (avg > 65) { cls = "lx-bad"; msg = "الحساس يحس بالجفاف قبل الجذور، فالنظام سقى زيادة والجذور ظلت غرقانة."; }
    else if (mn < 30) { cls = "lx-bad"; msg = "الحساس يحس بالرطوبة أكثر من الجذور، فالنظام تأخر في السقي والجذور عطشت."; }
    else if (avg > 58) { cls = "lx-mid"; msg = "الجذور بخير، بس النظام سقى أكثر من اللازم شوي."; }
    $("p2Out").innerHTML = `<table><tr><th>اليوم</th><th>قراءة الحساس</th><th>رطوبة الجذور الحقيقية</th><th>القرار</th></tr>${rows.join("")}</table>
      <div class="lx-res ${cls}">المكان: <b>${p.name}</b>. النظام سقى ${cnt(waters, "مرة وحدة", "مرتين", "مرات")}، ورطوبة الجذور كانت بين ${pct(mn)} و${pct(mx)}. ${msg}</div>`;
    s2 = `وين أحط الحساس: جربت ${p.name}، وسقى النظام ${cnt(waters, "مرة وحدة", "مرتين", "مرات")}، ورطوبة الجذور بين ${pctText(mn)} و${pctText(mx)}.`;
  }
  drawPot();
  saveBtn($("p2Save"), () => s2);

  // ---------- المختبر ٣ ----------
  let pots = [{ t: "mint" }, { t: "rose" }, { t: "cactus" }], s3 = "";
  function drawAdd() {
    $("p3Add").innerHTML = "أضيفي أصيص: " + Object.entries(PLANTS).map(([k, p]) => `<button class="lx-chip" data-add="${k}">+ ${p.name}</button>`).join("");
    zone.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => { if (pots.length >= 6) return; pots.push({ t: b.dataset.add }); drawList(); }));
  }
  function drawList() {
    $("p3List").innerHTML = pots.map((p, i) => `<div class="lx-item"><b>${ar(i + 1)}.</b> <span style="flex:1">${PLANTS[p.t].name} · يحتاج ${ar(PLANTS[p.t].ml)} مل في اليوم</span>
      <button class="lx-x" data-up="${i}" aria-label="أعلى">▲</button><button class="lx-x" data-dn="${i}" aria-label="أسفل">▼</button><button class="lx-x" data-del="${i}" aria-label="حذف">✕</button></div>`).join("")
      + (pots.length >= 6 ? '<p class="note">وصلتِ لأكثر عدد: ٦ أصائص.</p>' : "");
    zone.querySelectorAll("[data-up]").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.up; if (i > 0) { [pots[i - 1], pots[i]] = [pots[i], pots[i - 1]]; drawList(); } }));
    zone.querySelectorAll("[data-dn]").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.dn; if (i < pots.length - 1) { [pots[i + 1], pots[i]] = [pots[i], pots[i + 1]]; drawList(); } }));
    zone.querySelectorAll("#p3List [data-del]").forEach(b => b.addEventListener("click", () => { pots.splice(+b.dataset.del, 1); drawList(); }));
  }
  $("p3Tank").addEventListener("input", () => $("p3TankV").textContent = ar(+$("p3Tank").value) + " لتر");
  $("p3TankV").textContent = ar(5) + " لتر";
  $("p3Run").addEventListener("click", () => {
    if (!pots.length) { $("p3Out").innerHTML = '<div class="lx-res lx-mid">أضيفي أصيص واحد على الأقل.</div>'; return; }
    let tank = +$("p3Tank").value * 1000;
    const need = pots.reduce((s, p) => s + PLANTS[p.t].ml, 0);
    let full = 0, html = "";
    for (let d = 1; d <= 30; d++) {
      if (tank >= need) { tank -= need; full++; continue; }
      const got = pots.map(p => { const n = PLANTS[p.t].ml; if (tank >= n) { tank -= n; return true; } tank = 0; return false; });
      html = `<p style="margin:10px 0 4px">في اليوم ${ar(d)} الماء ما كفّى الكل:</p>` + pots.map((p, i) =>
        `<div class="lx-item ${got[i] ? "lx-good" : "lx-bad"}">${got[i] ? "✔ انسقى" : "✖ عطشان"}: ${PLANTS[p.t].name} (رقم ${ar(i + 1)})</div>`).join("");
      break;
    }
    const week = need * 7 / 1000;
    $("p3Out").innerHTML = `<div class="lx-res">الحديقة تحتاج ${ar(need)} مل في اليوم. ${full === 0 ? "الخزان ما يكفي يوم واحد كامل." : `الخزان يكفي <span class="lx-k">${cnt(full, "يوم واحد", "يومين", "أيام")}</span> كاملة.`}</div>${html}
      <div class="lx-res lx-mid">عشان تكفي الحديقة أسبوع كامل بدون تعبئة، تحتاجين خزان ${ar(week, 1)} لتر.</div>`;
    s3 = `حديقة بخزان واحد: ${cnt(pots.length, "أصيص واحد", "أصيصين", "أصائص")} (${pots.map(p => PLANTS[p.t].name).join("، ")})، خزان ${ar(+$("p3Tank").value)} لتر يكفي ${cnt(full, "يوم واحد", "يومين", "أيام")}، والأسبوع يحتاج ${ar(week, 1)} لتر.`;
  });
  drawAdd(); drawList();
  saveBtn($("p3Save"), () => s3);
})();
