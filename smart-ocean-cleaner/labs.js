// مختبرات التطوير: Smart Ocean Cleaner (وديم)
(function () {
  const { ar, cnt, pct, pctText, $, esc, saveBtn } = window.LX;
  const zone = $("labsZone");
  zone.innerHTML = `
  <div class="card lx"><span class="lx-tag">مختبرات التطوير الجديدة</span>
    <h2>طوّري الروبوت أكثر</h2>
    <p class="note lx-intro">ثلاث تجارب جديدة. جربي كل وحدة، وسجّلي نتيجتك في دفتر التطوير، عشان يكون عندك دليل تعرضينه على المحكّمين.</p>
  </div>

  <div class="card lx"><span class="lx-tag">المختبر ١</span>
    <h2>علّمي الذكاء بنفسك</h2>
    <p class="note lx-intro">الذكاء الاصطناعي يتعلم من الأمثلة اللي تعطينه. اضغطي صورة، بعدين اختاري نوعها. بعدها اختبري الروبوت على أشياء جديدة ما شافها.</p>
    <div id="o1Pool"></div>
    <div class="lx-row" id="o1Labels"></div>
    <div id="o1Train" class="lx-res" style="min-height:44px"></div>
    <div class="lx-row"><button id="o1Test">اختبري الروبوت</button><button class="ghost" id="o1Reset">ابدئي من جديد</button></div>
    <div id="o1Out"></div><div id="o1Save"></div>
  </div>

  <div class="card lx"><span class="lx-tag">المختبر ٢</span>
    <h2>شبكة عالقة في الشعاب</h2>
    <p class="note lx-intro">شبكة ملفوفة على شعاب مرجانية. اختاري طريقة الفك وقوة الذراع، وشوفي كم يجمع الروبوت وكم تتضرر الشعاب.</p>
    <div id="o2Pic"></div>
    <div class="lx-row" id="o2Ways"></div>
    <div class="lx-row"><span>قوة الذراع</span><input type="range" id="o2Force" min="1" max="10" value="5"><span class="lx-k" id="o2ForceV"></span></div>
    <div class="lx-row"><button id="o2Run">نفّذي</button></div>
    <div id="o2Out"></div><div id="o2Tries"></div><div id="o2Save"></div>
  </div>

  <div class="card lx"><span class="lx-tag">المختبر ٣</span>
    <h2>وين تتجمع الشباك؟</h2>
    <p class="note lx-intro">الشباك المهجورة تمشي مع التيار والرياح، وتعلق عند الساحل والشعاب. اختاري الاتجاهات وشغّلي شهر، بعدين اضغطي المربع اللي تبين الروبوت ينزل منه. الروبوت يوصل لمربعين حوله.</p>
    <div class="lx-row"><span>اتجاه التيار:</span><span id="o3Cur"></span></div>
    <div class="lx-row"><span>اتجاه الرياح:</span><span id="o3Wind"></span></div>
    <div class="lx-row"><span>قوة التيار</span><input type="range" id="o3Str" min="1" max="3" value="2"><span class="lx-k" id="o3StrV"></span></div>
    <div class="lx-row"><button id="o3Run">شغّلي شهر</button></div>
    <div id="o3Map"></div><div id="o3Out"></div><div id="o3Save"></div>
  </div>`;

  // ---------- المختبر ١ ----------
  const CLS = { net: "شبك", life: "كائن حي", plastic: "بلاستيك" };
  const POOL = [
    { id: 1, e: "🐠", n: "سمكة برتقالية", c: "life", col: "برتقالي", sh: "fish", mv: "swim" },
    { id: 2, e: "🐟", n: "سمكة زرقاء", c: "life", col: "أزرق", sh: "fish", mv: "swim" },
    { id: 3, e: "🐢", n: "سلحفاة خضراء", c: "life", col: "أخضر", sh: "shell", mv: "swim" },
    { id: 4, e: "🪼", n: "قنديل شفاف", c: "life", col: "شفاف", sh: "soft", mv: "drift" },
    { id: 5, e: "🕸️", n: "شبكة زرقاء تطفو", c: "net", col: "أزرق", sh: "mesh", mv: "drift" },
    { id: 6, e: "🕸️", n: "شبكة خضراء ثابتة", c: "net", col: "أخضر", sh: "mesh", mv: "still" },
    { id: 7, e: "🪢", n: "حبل صيد أصفر", c: "net", col: "أصفر", sh: "rope", mv: "drift" },
    { id: 8, e: "🛍️", n: "كيس شفاف", c: "plastic", col: "شفاف", sh: "bag", mv: "drift" },
    { id: 9, e: "🧴", n: "قارورة بيضاء", c: "plastic", col: "أبيض", sh: "bottle", mv: "still" },
    { id: 10, e: "🛍️", n: "كيس أزرق", c: "plastic", col: "أزرق", sh: "bag", mv: "drift" }
  ];
  const TEST = [
    { e: "🐟", n: "سمكة زرقاء كبيرة", c: "life", col: "أزرق", sh: "fish", mv: "swim" },
    { e: "🕸️", n: "شبكة برتقالية تطفو", c: "net", col: "برتقالي", sh: "mesh", mv: "drift" },
    { e: "🪼", n: "قنديل صغير شفاف", c: "life", col: "شفاف", sh: "soft", mv: "drift" },
    { e: "🛍️", n: "كيس شفاف ممزق", c: "plastic", col: "شفاف", sh: "bag", mv: "drift" },
    { e: "🐢", n: "سلحفاة صغيرة", c: "life", col: "بني", sh: "shell", mv: "swim" },
    { e: "🕸️", n: "شبكة خضراء عالقة", c: "net", col: "أخضر", sh: "mesh", mv: "still" },
    { e: "🐡", n: "سمكة خضراء", c: "life", col: "أخضر", sh: "fish", mv: "swim" },
    { e: "🧴", n: "قارورة زرقاء", c: "plastic", col: "أزرق", sh: "bottle", mv: "drift" },
    { e: "🪢", n: "حبل أخضر ثابت", c: "net", col: "أخضر", sh: "rope", mv: "still" },
    { e: "🐬", n: "دلفين رمادي", c: "life", col: "رمادي", sh: "fish", mv: "swim" }
  ];
  let sel = null, train = {}, s1 = "";
  function drawPool() {
    $("o1Pool").innerHTML = POOL.map(p => `<button class="lx-chip ${sel === p.id ? "sel" : ""}" data-p="${p.id}">${p.e} ${p.n}${train[p.id] ? " · " + CLS[train[p.id]] : ""}</button>`).join("");
    zone.querySelectorAll("[data-p]").forEach(b => b.addEventListener("click", () => { sel = +b.dataset.p; drawPool(); drawLabels(); }));
  }
  function drawLabels() {
    $("o1Labels").innerHTML = sel ? "هذي الصورة: " + Object.entries(CLS).map(([k, v]) => `<button class="lx-chip" data-l="${k}">${v}</button>`).join("") + (train[sel] ? ' <button class="lx-chip" data-l="">شيليها من التدريب</button>' : "") : '<span class="note">اضغطي صورة أولاً.</span>';
    zone.querySelectorAll("[data-l]").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.l) train[sel] = b.dataset.l; else delete train[sel];
      sel = null; drawPool(); drawLabels(); drawTrain();
    }));
  }
  function drawTrain() {
    const n = Object.keys(train).length;
    const per = Object.keys(CLS).map(k => CLS[k] + ": " + ar(Object.values(train).filter(v => v === k).length)).join(" · ");
    $("o1Train").innerHTML = n ? `أمثلة التدريب: ${ar(n)} (${per})` : "ما درّبتِ الروبوت على أي مثال بعد.";
  }
  const dist = (a, b) => (a.col === b.col ? 0 : 1.2) + (a.sh === b.sh ? 0 : 1) + (a.mv === b.mv ? 0 : 1);
  $("o1Test").addEventListener("click", () => {
    const ex = POOL.filter(p => train[p.id]).map(p => ({ ...p, lab: train[p.id] }));
    if (!ex.length) { $("o1Out").innerHTML = '<div class="lx-res lx-mid">درّبي الروبوت على أمثلة أولاً.</div>'; return; }
    let right = 0;
    const rows = TEST.map(t => {
      let best = null, bd = 99;
      ex.forEach(e => { const d = dist(t, e); if (d < bd) { bd = d; best = e; } });
      const ok = best.lab === t.c; if (ok) right++;
      return `<div class="lx-item ${ok ? "lx-good" : "lx-bad"}">${t.e} ${t.n}: الروبوت قال <b>${CLS[best.lab]}</b> ${ok ? "✔" : `✖ لأنه يشبه «${best.n}» اللي علّمتيه`}</div>`;
    }).join("");
    const acc = Math.round(right / TEST.length * 100);
    const wrongLab = ex.filter(e => e.lab !== e.c).length;
    const missing = Object.keys(CLS).filter(k => !ex.some(e => e.lab === k)).map(k => CLS[k]);
    let tip = acc >= 90 ? "ممتاز! أمثلتك متنوعة والروبوت صار دقيق." : "زيدي أمثلة متنوعة: ألوان مختلفة، وأشياء ثابتة وأشياء تطفو، وجربي مرة ثانية.";
    if (missing.length) tip = `الروبوت ما يعرف ${missing.join(" و")} لأنك ما علّمتيه عليها. ` + tip;
    if (wrongLab) tip = `انتبهي: فيه ${cnt(wrongLab, "مثال واحد", "مثالين", "أمثلة")} نوعها غلط في التدريب، والروبوت يتعلم الغلط بعد. ` + tip;
    $("o1Out").innerHTML = rows + `<div class="lx-res ${acc >= 90 ? "lx-good" : acc >= 60 ? "lx-mid" : "lx-bad"}">دقة الروبوت: <span class="lx-k">${pct(acc)}</span> (${ar(right)} من ${ar(TEST.length)}). ${tip}</div>`;
    s1 = `علّمت الذكاء بـ ${cnt(ex.length, "مثال واحد", "مثالين", "أمثلة")}، ودقة الروبوت في الاختبار ${pctText(acc)}.`;
  });
  $("o1Reset").addEventListener("click", () => { train = {}; sel = null; $("o1Out").innerHTML = ""; s1 = ""; drawPool(); drawLabels(); drawTrain(); });
  drawPool(); drawLabels(); drawTrain();
  saveBtn($("o1Save"), () => s1);

  // ---------- المختبر ٢ ----------
  const WAYS = {
    pull: { n: "سحب قوي", f: k => ({ got: Math.min(100, 55 + k * 5), dmg: k * 9, min: 4 }) },
    cut: { n: "قص الشبكة حول المرجان", f: k => ({ got: 70 + k, dmg: 4 + Math.max(0, k - 6) * 3, min: 14, left: true }) },
    slow: { n: "رفع وفك شوي شوي", f: k => ({ got: Math.min(98, 82 + k * 2), dmg: Math.max(0, k - 3) * 6, min: Math.max(10, 32 - k * 2) }) },
    mark: { n: "تعليم المكان للغواصين", f: () => ({ got: 0, dmg: 0, min: 1, mark: true }) }
  };
  let way = "slow", tries = [], s2 = "";
  function drawWays() {
    $("o2Ways").innerHTML = Object.entries(WAYS).map(([k, w]) => `<button class="lx-chip ${way === k ? "sel" : ""}" data-way="${k}">${w.n}</button>`).join("");
    zone.querySelectorAll("[data-way]").forEach(b => b.addEventListener("click", () => { way = b.dataset.way; drawWays(); }));
  }
  function pic(got, dmg) {
    const lift = got * 0.55;
    return `<svg viewBox="0 0 320 170" style="background:linear-gradient(#0e3a5c,#06223a);margin-top:6px">
      <path d="M0 160 Q80 140 160 158 T320 152 L320 170 L0 170Z" fill="#c2a36b"/>
      <g fill="${dmg > 40 ? "#9ca3af" : dmg > 15 ? "#fca5a5" : "#fb7185"}">
        <path d="M120 160 C110 120 125 110 130 90 C135 110 150 100 150 75 C158 100 170 110 175 92 C182 115 195 120 190 160Z"/>
        <path d="M200 160 C195 135 210 130 215 115 C222 130 232 135 228 160Z"/></g>
      ${dmg > 15 ? '<g stroke="#e5e7eb" stroke-width="2"><path d="M140 120 l8 6 M168 108 l-6 8"/></g>' : ""}
      <g transform="translate(0,${-lift})" stroke="#38bdf8" stroke-width="1.4" fill="none" opacity="${got === 0 ? 0.9 : 1}">
        <path d="M110 150 L200 70 M125 155 L210 85 M140 158 L215 100 M110 90 L200 158 M115 75 L210 150 M100 110 L190 160"/></g>
      <rect x="230" y="${20 + 0}" width="60" height="26" rx="6" fill="#facc15"/><text x="260" y="38" font-size="11" text-anchor="middle" fill="#0f172a">الروبوت</text>
    </svg>`;
  }
  $("o2Force").addEventListener("input", () => $("o2ForceV").textContent = ar(+$("o2Force").value));
  $("o2ForceV").textContent = ar(5);
  $("o2Pic").innerHTML = pic(0, 0);
  $("o2Run").addEventListener("click", () => {
    const k = +$("o2Force").value, w = WAYS[way], r = w.f(k);
    const batt = r.min * 1.5;
    $("o2Pic").innerHTML = pic(r.got, r.dmg);
    let note = r.dmg > 30 ? "الشعاب تضررت كثير، والمرجان يحتاج سنين عشان يرجع ينمو." : r.dmg > 10 ? "فيه ضرر بسيط على الشعاب." : "الشعاب سليمة تقريبًا.";
    if (r.left) note += " وبقت قطع صغيرة من الشبكة على المرجان ممكن تصيد كائنات بعدين.";
    if (r.mark) note = "الروبوت ما جمع شي، بس سجّل المكان. الغواصين يقدرون يفكونها باليد في الأماكن القريبة من السطح.";
    $("o2Out").innerHTML = `<div class="lx-res">
      الشبكة اللي انجمعت <div class="lx-bar"><div style="width:${r.got}%;background:#22c55e"></div></div>
      ضرر الشعاب <div class="lx-bar"><div style="width:${Math.min(100, r.dmg)}%;background:#ef4444"></div></div>
      انجمع ${pct(r.got)} من الشبكة، وضرر الشعاب ${pct(Math.min(100, r.dmg))}، والوقت ${cnt(r.min, "دقيقة وحدة", "دقيقتين", "دقائق")}، والبطارية ${pct(batt)}. ${note}</div>`;
    tries.unshift({ n: w.n, k, ...r, batt });
    tries = tries.slice(0, 6);
    $("o2Tries").innerHTML = `<table><tr><th>الطريقة</th><th>القوة</th><th>انجمع</th><th>ضرر الشعاب</th><th>الوقت</th></tr>${tries.map(t => `<tr><td>${t.n}</td><td>${ar(t.k)}</td><td>${pct(t.got)}</td><td>${pct(Math.min(100, t.dmg))}</td><td>${ar(t.min)} د</td></tr>`).join("")}</table>`;
    s2 = `شبكة عالقة في الشعاب: «${w.n}» بقوة ${ar(k)} جمع ${pctText(r.got)} من الشبكة، وضرر الشعاب ${pctText(Math.min(100, r.dmg))}.`;
  });
  drawWays();
  saveBtn($("o2Save"), () => s2);

  // ---------- المختبر ٣ ----------
  const DIRS = { N: [0, -1, "شمال ↑"], S: [0, 1, "جنوب ↓"], E: [1, 0, "شرق →"], W: [-1, 0, "غرب ←"] };
  const C = 12, R = 8, CELL = 26;
  // خريطة: 0 بحر، 1 ساحل، 2 شعاب
  const MAP = [];
  for (let y = 0; y < R; y++) { MAP.push([]); for (let x = 0; x < C; x++) MAP[y].push(x === 0 || y === R - 1 ? 1 : 0); }
  [[5, 2], [6, 2], [8, 5], [9, 5], [9, 4], [3, 5]].forEach(([x, y]) => MAP[y][x] = 2);
  let cur = "W", wind = "S", counts = null, launch = null, s3 = "";
  function dirBtns(holder, get, set) {
    $(holder).innerHTML = Object.entries(DIRS).map(([k, d]) => `<button class="lx-chip ${get() === k ? "sel" : ""}" data-d="${k}">${d[2]}</button>`).join("");
    $(holder).querySelectorAll("[data-d]").forEach(b => b.addEventListener("click", () => { set(b.dataset.d); dirBtns(holder, get, set); }));
  }
  dirBtns("o3Cur", () => cur, v => cur = v);
  dirBtns("o3Wind", () => wind, v => wind = v);
  $("o3Str").addEventListener("input", () => $("o3StrV").textContent = ["", "خفيف", "متوسط", "قوي"][+$("o3Str").value]);
  $("o3StrV").textContent = "متوسط";
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  function drawMap() {
    const mx = counts ? Math.max(1, ...counts.flat()) : 1;
    let cells = "";
    for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) {
      const t = MAP[y][x];
      const n = counts ? counts[y][x] : 0;
      const base = t === 1 ? "#c2a36b" : t === 2 ? "#fb7185" : "#0e4a6e";
      const inR = launch && Math.abs(launch[0] - x) <= 2 && Math.abs(launch[1] - y) <= 2;
      cells += `<rect data-cx="${x}" data-cy="${y}" x="${x * CELL}" y="${y * CELL}" width="${CELL - 1}" height="${CELL - 1}" fill="${base}" ${inR ? 'stroke="#facc15" stroke-width="2"' : ""} style="cursor:pointer"/>`;
      if (n) cells += `<circle cx="${x * CELL + CELL / 2}" cy="${y * CELL + CELL / 2}" r="${4 + 8 * n / mx}" fill="rgba(56,189,248,.9)" pointer-events="none"/><text x="${x * CELL + CELL / 2}" y="${y * CELL + CELL / 2 + 4}" font-size="10" text-anchor="middle" fill="#0f172a" pointer-events="none">${ar(n)}</text>`;
    }
    if (launch) cells += `<text x="${launch[0] * CELL + CELL / 2}" y="${launch[1] * CELL + CELL / 2 + 5}" font-size="15" text-anchor="middle" pointer-events="none">🤖</text>`;
    $("o3Map").innerHTML = `<svg viewBox="0 0 ${C * CELL} ${R * CELL}" style="max-width:520px;margin:10px auto 0">${cells}</svg>
      <p class="note" style="text-align:center">البني: الساحل · الوردي: الشعاب · الدوائر الزرقاء: الشباك المتجمعة</p>`;
    $("o3Map").querySelectorAll("[data-cx]").forEach(r => r.addEventListener("click", () => {
      if (!counts) return;
      const x = +r.dataset.cx, y = +r.dataset.cy;
      if (MAP[y][x] !== 0) { $("o3Out").innerHTML = '<div class="lx-res lx-mid">اختاري مربع في البحر، مو على الساحل أو الشعاب.</div>'; return; }
      launch = [x, y]; drawMap(); score();
    }));
  }
  function reach(x, y) { let s = 0; for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) if (Math.abs(i - x) <= 2 && Math.abs(j - y) <= 2) s += counts[j][i]; return s; }
  function score() {
    const got = reach(launch[0], launch[1]);
    let best = 0;
    for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) if (MAP[y][x] === 0) best = Math.max(best, reach(x, y));
    const total = counts.flat().reduce((a, b) => a + b, 0);
    const ratio = best ? Math.round(got / best * 100) : 0;
    $("o3Out").innerHTML = `<div class="lx-res ${ratio >= 90 ? "lx-good" : ratio >= 60 ? "lx-mid" : "lx-bad"}">الروبوت يوصل لـ <span class="lx-k">${ar(got)}</span> من ${ar(total)} شبكة. أفضل مكان في الخريطة يوصل لـ ${ar(best)}. ${ratio >= 90 ? "اخترتِ مكان ممتاز!" : "جربي مكان أقرب لأماكن التجمع."}</div>`;
    s3 = `وين تتجمع الشباك: التيار ${DIRS[cur][2]} والرياح ${DIRS[wind][2]}، ومكان نزول الروبوت يوصل لـ ${ar(got)} من ${ar(total)} شبكة (الأفضل ${ar(best)}).`;
  }
  $("o3Run").addEventListener("click", () => {
    seed = 7;
    const str = +$("o3Str").value;
    const [cx, cy] = DIRS[cur], [wx, wy] = DIRS[wind];
    counts = Array.from({ length: R }, () => Array(C).fill(0));
    for (let i = 0; i < 40; i++) {
      let x, y;
      do { x = 1 + Math.floor(rnd() * (C - 1)); y = Math.floor(rnd() * (R - 1)); } while (MAP[y][x] !== 0);
      let stuck = false;
      for (let t = 0; t < 30 && !stuck; t++) {
        let dx = 0, dy = 0;
        const r = rnd();
        if (r < 0.15 * str + 0.2) { dx = cx; dy = cy; } else if (r < 0.15 * str + 0.45) { dx = wx; dy = wy; }
        else if (r < 0.75) { dx = rnd() < 0.5 ? 1 : -1; } else { dy = rnd() < 0.5 ? 1 : -1; }
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= C || ny < 0 || ny >= R) continue;
        if (MAP[ny][nx] !== 0) { stuck = true; break; }
        x = nx; y = ny;
      }
      counts[y][x]++;
    }
    launch = null; s3 = "";
    drawMap();
    $("o3Out").innerHTML = '<div class="lx-res">شوفي وين تجمعت الشباك. الحين اضغطي مربع في البحر تبين الروبوت ينزل منه.</div>';
  });
  drawMap();
  saveBtn($("o3Save"), () => s3);
})();
