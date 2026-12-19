// مختبرات التطوير: مقبس AuraPlug (رفيف)
(function () {
  const { ar, cnt, $, esc, saveBtn } = window.LX;
  const zone = $("labsZone");
  zone.innerHTML = `
  <div class="card lx"><span class="lx-tag">مختبرات التطوير الجديدة</span>
    <h2>طوّري مقبسك أكثر</h2>
    <p class="note lx-intro">ثلاث تجارب جديدة. جربي كل وحدة، وسجّلي نتيجتك في دفتر التطوير، عشان يكون عندك دليل تعرضينه على المحكّمين.</p>
  </div>

  <div class="card lx" id="lab1"><span class="lx-tag">المختبر ١</span>
    <h2>خريطة بيتي</h2>
    <p class="note lx-intro">اضغطي جهاز، بعدين اضغطي الغرفة اللي هو فيها في بيتك. اكتبي استهلاكه في وضع الاستعداد من ملصق الجهاز إذا تقدرين، والأرقام الموجودة تقديرية.</p>
    <div id="l1Dev"></div>
    <div class="lx-grid" id="l1Rooms" style="margin-top:8px"></div>
    <div class="lx-row"><span>كم ساعة يظل الجهاز في وضع الاستعداد كل يوم؟</span>
      <input type="range" id="l1Hours" min="4" max="24" value="20"><span class="lx-k" id="l1HoursV"></span></div>
    <div id="l1Out"></div>
    <div id="l1Save"></div>
  </div>

  <div class="card lx" id="lab2"><span class="lx-tag">المختبر ٢</span>
    <h2>أجهزة ممنوع تنفصل</h2>
    <p class="note lx-intro">المقبس الذكي يوفّر، بس لو فصل الجهاز الغلط يسبب مشكلة. قرري لكل جهاز: يفصله المقبس ولا ممنوع يفصله؟ بعدين شغّلي ليلة كاملة وشوفي وش يصير.</p>
    <div id="l2List"></div>
    <div class="lx-row"><button id="l2Run">شغّلي ليلة كاملة</button><button class="ghost secondary" id="l2Reset">من جديد</button></div>
    <div id="l2Out"></div>
    <div id="l2Save"></div>
  </div>

  <div class="card lx" id="lab3"><span class="lx-tag">المختبر ٣</span>
    <h2>يستاهل يتصنع؟</h2>
    <p class="note lx-intro">المحكّمين يسألون: كم يكلّف مقبسك، ومتى يرجع ثمنه؟ حرّكي الأرقام وشوفي.</p>
    <div class="lx-row"><span>سعر المقبس (ريال)</span><input type="range" id="l3Cost" min="20" max="200" step="5" value="60"><span class="lx-k" id="l3CostV"></span></div>
    <div class="lx-row"><span>عدد الأجهزة المتصلة فيه</span><input type="range" id="l3Count" min="1" max="15" value="3"><span class="lx-k" id="l3CountV"></span></div>
    <div class="lx-row"><span>متوسط استهلاك الجهاز في الاستعداد (واط)</span><input type="range" id="l3W" min="1" max="20" step="0.5" value="5"><span class="lx-k" id="l3WV"></span></div>
    <div class="lx-row"><label><input type="radio" name="l3Price" value="0.18" checked> ١٨ هللة للكيلوواط ساعة</label><label><input type="radio" name="l3Price" value="0.21"> ٢١ هللة</label></div>
    <div class="lx-row"><button class="ghost secondary" id="l3FromMap">استخدمي أرقام خريطة بيتي</button></div>
    <div id="l3Out"></div>
    <div id="l3Save"></div>
  </div>`;

  // ---------- المختبر ١ ----------
  const DEVICES = [
    { id: "rcv", name: "رسيفر", w: 8 },
    { id: "ps", name: "بلايستيشن", w: 10 },
    { id: "mw", name: "مايكرويف", w: 3 },
    { id: "chg", name: "شاحن جوال", w: 0.5 },
    { id: "pc", name: "كمبيوتر", w: 3 },
    { id: "tv", name: "تلفاز", w: 3.5 },
    { id: "spk", name: "سماعة ذكية", w: 2 },
    { id: "cof", name: "مكينة قهوة", w: 2 }
  ];
  const ROOMS = ["الصالة", "المجلس", "غرفة النوم", "المطبخ"];
  let picked = null, placed = [], seq = 0;

  function drawDevices() {
    $("l1Dev").innerHTML = DEVICES.map(d => `<button class="lx-chip ${picked === d.id ? "sel" : ""}" data-dv="${d.id}">${d.name}</button>`).join("");
    zone.querySelectorAll("[data-dv]").forEach(b => b.addEventListener("click", () => { picked = picked === b.dataset.dv ? null : b.dataset.dv; drawDevices(); drawRooms(); }));
  }
  function drawRooms() {
    $("l1Rooms").innerHTML = ROOMS.map((r, i) => `<div class="lx-box ${picked ? "target" : ""}" data-room="${i}"><h3>${r}</h3>${
      placed.filter(p => p.room === i).map(p => `<div class="lx-item">${esc(p.name)} <input type="number" min="0" max="100" step="0.5" value="${p.w}" data-w="${p.k}"> واط <button class="lx-x" data-rm="${p.k}" aria-label="إزالة">✕</button></div>`).join("") || '<span class="note">فاضية</span>'}</div>`).join("");
    zone.querySelectorAll("[data-room]").forEach(box => box.addEventListener("click", e => {
      if (e.target.closest("input,button")) return;
      if (!picked) return;
      const d = DEVICES.find(x => x.id === picked);
      placed.push({ k: ++seq, room: +box.dataset.room, name: d.name, w: d.w });
      picked = null; drawDevices(); drawRooms(); calc1();
    }));
    zone.querySelectorAll("[data-w]").forEach(inp => inp.addEventListener("input", () => {
      const p = placed.find(x => x.k === +inp.dataset.w); p.w = Math.max(0, Number(inp.value) || 0); calc1();
    }));
    zone.querySelectorAll("[data-rm]").forEach(b => b.addEventListener("click", () => {
      placed = placed.filter(x => x.k !== +b.dataset.rm); drawRooms(); calc1();
    }));
  }
  let l1Summary = "";
  function calc1() {
    const h = +$("l1Hours").value;
    $("l1HoursV").textContent = ar(h) + " ساعة";
    if (!placed.length) { $("l1Out").innerHTML = '<p class="note">ما حطيتي أجهزة بعد.</p>'; l1Summary = ""; window.auraHome = null; return; }
    const rows = placed.map(p => {
      const kwh = p.w * h * 30 / 1000;
      return { ...p, kwh, sar: kwh * 0.18 };
    }).sort((a, b) => b.kwh - a.kwh);
    const tot = rows.reduce((s, r) => s + r.kwh, 0);
    $("l1Out").innerHTML = `<table><tr><th>الجهاز</th><th>الغرفة</th><th>هدر الشهر (كيلوواط ساعة)</th><th>بالريال</th></tr>${
      rows.map((r, i) => `<tr class="${i === 0 ? "lx-top" : ""}"><td>${esc(r.name)}</td><td>${ROOMS[r.room]}</td><td>${ar(r.kwh, 2)}</td><td>${ar(r.sar, 2)}</td></tr>`).join("")}</table>
      <div class="lx-res">أكثر جهاز يهدر في بيتك: <span class="lx-k">${esc(rows[0].name)}</span>. مجموع هدر بيتك في الشهر ${ar(tot, 2)} كيلوواط ساعة، يعني ${ar(tot * 0.18, 2)} ريال، وفي السنة ${ar(tot * 0.18 * 12, 1)} ريال.</div>`;
    l1Summary = `خريطة بيتي: ${cnt(rows.length, "جهاز", "جهازين", "أجهزة")}، أكثرها هدرًا ${rows[0].name}، وهدر البيت ${ar(tot * 0.18 * 12, 1)} ريال في السنة.`;
    window.auraHome = { count: rows.length, avgW: placed.reduce((s, p) => s + p.w, 0) / placed.length, hours: h };
  }
  $("l1Hours").addEventListener("input", calc1);
  drawDevices(); drawRooms(); calc1();
  saveBtn($("l1Save"), () => l1Summary);

  // ---------- المختبر ٢ ----------
  const NIGHT = [
    { name: "التلفاز", must: false, w: 3.5, ok: "انفصل ووفّر الكهرباء طول الليل.", bad: "ظل في الاستعداد وهدر كهرباء بدون فايدة." },
    { name: "الثلاجة", must: true, w: 0, ok: "ظلت شغالة والأكل سليم.", bad: "انفصلت الثلاجة وخرب الأكل في الصباح!" },
    { name: "راوتر الإنترنت", must: true, w: 0, ok: "ظل شغال، والرسائل والمنبهات وصلت.", bad: "انقطع الإنترنت، وما وصلت رسائل الصباح للعائلة." },
    { name: "شاحن الجوال", must: false, w: 0.5, ok: "انفصل بعد ما امتلأ الشحن.", bad: "ظل في الفيش يسحب كهرباء بسيطة." },
    { name: "البلايستيشن", must: false, w: 10, ok: "انفصل ووفّر أكثر جهاز يهدر.", bad: "ظل في وضع الراحة يسحب كهرباء طول الليل." },
    { name: "رسيفر يسجّل برنامج", must: true, w: 0, ok: "كمّل التسجيل.", bad: "انقطع التسجيل وضاع البرنامج." },
    { name: "جهاز طبي لكبير في السن", must: true, w: 0, ok: "ظل شغال وهذا أهم شي.", bad: "انفصل جهاز طبي، وهذا خطر!" },
    { name: "مضخة حوض السمك", must: true, w: 0, ok: "ظلت شغالة والسمك بخير.", bad: "وقفت المضخة والسمك تعب." }
  ];
  let choice = {};
  function drawNight() {
    $("l2List").innerHTML = NIGHT.map((d, i) => `<div class="lx-item"><span style="flex:1 1 140px">${d.name}</span>
      <button class="lx-chip ${choice[i] === "cut" ? "sel" : ""}" data-c="${i}" data-v="cut">يفصله</button>
      <button class="lx-chip ${choice[i] === "keep" ? "sel" : ""}" data-c="${i}" data-v="keep">ممنوع يفصله</button></div>`).join("");
    zone.querySelectorAll("[data-c]").forEach(b => b.addEventListener("click", () => { choice[b.dataset.c] = b.dataset.v; drawNight(); }));
  }
  let l2Summary = "";
  $("l2Run").addEventListener("click", () => {
    if (Object.keys(choice).length < NIGHT.length) { $("l2Out").innerHTML = '<div class="lx-res lx-mid">قرري لكل الأجهزة أولاً.</div>'; return; }
    let saved = 0, wasted = 0, problems = 0;
    const lines = NIGHT.map((d, i) => {
      const cut = choice[i] === "cut";
      let good, txt;
      if (d.must) { good = !cut; txt = good ? d.ok : d.bad; if (!good) problems++; }
      else { good = cut; txt = good ? d.ok : d.bad; if (good) saved += d.w * 10; else wasted += d.w * 10; }
      return `<div class="lx-item ${good ? "lx-good" : "lx-bad"}">${good ? "✔" : "✖"} <b>${d.name}:</b> ${txt}</div>`;
    }).join("");
    const verdict = problems === 0
      ? (wasted === 0 ? "ممتاز! المقبس وفّر بدون ما يسبب أي مشكلة." : "ما صار أي خطر، بس فيه أجهزة كان ممكن توفّر لو انفصلت.")
      : `صار ${cnt(problems, "مشكلة وحدة", "مشكلتين", "مشاكل")}. فكّري: كيف يعرف المقبس إن هذا الجهاز ممنوع يفصله؟`;
    $("l2Out").innerHTML = lines + `<div class="lx-res ${problems ? "lx-bad" : "lx-good"}">وفّرتِ في ١٠ ساعات ${ar(saved, 1)} واط ساعة. ${verdict}</div>`;
    const keepList = NIGHT.filter((d, i) => choice[i] === "keep").map(d => d.name).join("، ");
    l2Summary = `أجهزة ممنوع تنفصل: اخترت ${keepList || "ولا جهاز"}. النتيجة: ${problems ? cnt(problems, "مشكلة وحدة", "مشكلتين", "مشاكل") : "بدون مشاكل"}، والتوفير ${ar(saved, 1)} واط ساعة في الليلة.`;
  });
  $("l2Reset").addEventListener("click", () => { choice = {}; $("l2Out").innerHTML = ""; l2Summary = ""; drawNight(); });
  drawNight();
  saveBtn($("l2Save"), () => l2Summary);

  // ---------- المختبر ٣ ----------
  let l3Summary = "";
  function calc3() {
    const cost = +$("l3Cost").value, n = +$("l3Count").value, w = +$("l3W").value;
    const price = +zone.querySelector('input[name="l3Price"]:checked').value;
    $("l3CostV").textContent = ar(cost) + " ريال"; $("l3CountV").textContent = ar(n); $("l3WV").textContent = ar(w) + " واط";
    const hours = window.auraHome ? window.auraHome.hours : 20;
    const monthKwh = n * w * hours * 30 / 1000;
    const monthSar = monthKwh * price;
    const months = monthSar > 0 ? cost / monthSar : Infinity;
    const one = w * hours * 30 / 1000 * price;
    const oneMonths = one > 0 ? cost / one : Infinity;
    const pctBar = Math.min(100, (24 / Math.max(months, 0.01)) * 100);
    const cls = months <= 12 ? "lx-good" : months <= 36 ? "lx-mid" : "lx-bad";
    const say = m => m === Infinity ? "ما يرجع ثمنه أبد" : m < 1 ? "أقل من شهر" : cnt(Math.ceil(m), "شهر", "شهرين", "أشهر");
    $("l3Out").innerHTML = `
      <div class="lx-res">التوفير في الشهر: <span class="lx-k">${ar(monthSar, 2)} ريال</span>، وفي السنة <span class="lx-k">${ar(monthSar * 12, 1)} ريال</span>.</div>
      <p class="note" style="margin:8px 0 2px">كم من ثمن المقبس يرجع خلال سنتين:</p>
      <div class="lx-bar"><div style="width:${pctBar}%;background:${months <= 24 ? "#22c55e" : "#f59e0b"}"></div></div>
      <div class="lx-res ${cls}">لو المقبس متصل فيه ${cnt(n, "جهاز واحد", "جهازين", "أجهزة")}، يرجع ثمنه بعد <span class="lx-k">${say(months)}</span>. ولو جهاز واحد بس، يرجع بعد ${say(oneMonths)}.</div>`;
    l3Summary = `يستاهل يتصنع؟ مقبس بـ ${ar(cost)} ريال مع ${cnt(n, "جهاز واحد", "جهازين", "أجهزة")} يرجع ثمنه بعد ${say(months)}، ومع جهاز واحد بعد ${say(oneMonths)}.`;
  }
  ["l3Cost", "l3Count", "l3W"].forEach(id => $(id).addEventListener("input", calc3));
  zone.querySelectorAll('input[name="l3Price"]').forEach(r => r.addEventListener("change", calc3));
  $("l3FromMap").addEventListener("click", () => {
    if (!window.auraHome) { $("l3Out").insertAdjacentHTML("afterbegin", '<div class="lx-res lx-mid">حطي أجهزة في خريطة بيتي أولاً.</div>'); return; }
    $("l3Count").value = Math.min(15, window.auraHome.count);
    $("l3W").value = Math.min(20, Math.max(1, Math.round(window.auraHome.avgW * 2) / 2));
    calc3();
  });
  calc3();
  saveBtn($("l3Save"), () => l3Summary);
})();
