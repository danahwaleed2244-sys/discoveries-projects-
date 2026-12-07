// الصقي هذا الكود في Apps Script داخل ملف جدول "ملاحظات الطالبات"
// ثم: نشر ← نشر جديد ← تطبيق ويب ← منفّذ التطبيق كـ: أنتِ ← من لديه حق الوصول: الجميع
// وفي إعدادات المشروع ← خصائص البرنامج النصي: أضيفي TEACHER_PIN ورقمك السري للوحة المشرفات

function sha(s) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s)
    .map(b => ("0" + (b & 0xff).toString(16)).slice(-2)).join("");
}
function sheetNamed(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); if (header) sh.appendRow(header); }
  return sh;
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function findStudent(name) {
  const rows = sheetNamed("الطالبات", ["الاسم", "بصمة الرقم", "تاريخ التسجيل"]).getDataRange().getValues();
  return rows.slice(1).find(r => r[0] === name) || null;
}
function checkLogin(name, pin) {
  const st = findStudent(name);
  return !!st && st[1] === sha(pin);
}

function doGet(e) {
  const p = e.parameter;
  if (p.action === "load") {
    if (!checkLogin(p.name, p.pin)) return out({ ok: false, error: "بيانات الدخول غير صحيحة" });
    const rows = sheetNamed("التقدم", ["التاريخ", "المشروع", "الاسم", "النوع", "المحتوى"]).getDataRange().getValues();
    let state = null;
    rows.forEach(r => { if (r[1] === p.project && r[2] === p.name && r[3] === "state") state = r[4]; });
    return out({ ok: true, state: state ? JSON.parse(state) : null });
  }
  if (p.action === "dash") {
    const teacherPin = PropertiesService.getScriptProperties().getProperty("TEACHER_PIN");
    if (!teacherPin || p.pin !== teacherPin) return out({ ok: false, error: "الرقم السري غير صحيح" });
    const rows = sheetNamed("التقدم", ["التاريخ", "المشروع", "الاسم", "النوع", "المحتوى"]).getDataRange().getValues();
    return out({ ok: true, rows: rows.slice(1).map(r => ({ date: String(r[0]), project: r[1], name: r[2], type: r[3], payload: r[4] })) });
  }
  return out({ ok: false, error: "طلب غير معروف" });
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.action === "login") {
    const st = findStudent(d.name);
    if (!st) {
      sheetNamed("الطالبات", ["الاسم", "بصمة الرقم", "تاريخ التسجيل"]).appendRow([d.name, sha(d.pin), new Date()]);
      return out({ ok: true, created: true });
    }
    return checkLogin(d.name, d.pin) ? out({ ok: true }) : out({ ok: false, error: "الاسم أو الرقم السري غير صحيح" });
  }
  if (d.action === "save") {
    if (!checkLogin(d.name, d.pin)) return out({ ok: false, error: "بيانات الدخول غير صحيحة" });
    sheetNamed("التقدم", ["التاريخ", "المشروع", "الاسم", "النوع", "المحتوى"])
      .appendRow([new Date(), d.project, d.name, d.type, JSON.stringify(d.payload)]);
    return out({ ok: true });
  }
  return out({ ok: false, error: "طلب غير معروف" });
}
