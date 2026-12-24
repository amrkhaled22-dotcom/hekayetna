// حط الكود ده في Apps Script بس، متترفعوش على GitHub
const HEAD = ['id','type','title','date','note','img','done'];

function setup() { // شغلها مرة واحدة
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SHEET')) {
    const s = SpreadsheetApp.create('حكايتنا - البيانات').getSheets()[0];
    s.appendRow(HEAD);
    s.appendRow([Utilities.getUuid(),'event','عيد ميلاد ندى',"'2026-12-28",'','','']);
    p.setProperty('SHEET', s.getParent().getId());
  }
  if (!p.getProperty('FOLDER'))
    p.setProperty('FOLDER', DriveApp.createFolder('حكايتنا - الصور').getId());
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    const p = PropertiesService.getScriptProperties();
    const cache = CacheService.getScriptCache();
    const fails = Number(cache.get('fails') || 0);
    if (fails >= 10) return out({error:'محاولات غلط كتير، استنى ١٠ دقايق'});

    const isAdmin = !!p.getProperty('ADMIN') && q.pass === p.getProperty('ADMIN');
    const canView = isAdmin || (!!p.getProperty('PASS') && q.pass === p.getProperty('PASS'));
    if (!(q.action === 'list' ? canView : isAdmin)) {
      cache.put('fails', String(fails + 1), 600);
      return out({error:'الباسورد غلط'});
    }
    const sh = SpreadsheetApp.openById(p.getProperty('SHEET')).getSheets()[0];
    if (q.action !== 'list') write(q, sh, p);

    const tz = sh.getParent().getSpreadsheetTimeZone();
    const items = sh.getDataRange().getValues().slice(1).map(r => {
      const o = {};
      HEAD.forEach((h, i) => o[h] = r[i] instanceof Date ? Utilities.formatDate(r[i], tz, 'yyyy-MM-dd') : String(r[i]));
      return o;
    });
    // فيديو الهدية مبيتبعتش لصفحة العرض قبل ٢٨/١٢
    const open = isAdmin || Utilities.formatDate(new Date(), 'Africa/Cairo', 'MMdd') >= '1228';
    return out({items: items.filter(i => open || i.type !== 'gift')});
  } catch (err) {
    return out({error:'حصلت مشكلة: ' + err.message});
  }
}

function write(q, sh, p) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (q.action === 'add') {
      sh.appendRow([Utilities.getUuid(), q.type, "'" + q.title, "'" + q.date, "'" + q.note, upload(q, p), '']);
      return;
    }
    const rows = sh.getDataRange().getValues();
    const i = rows.findIndex(r => r[0] === q.id);
    if (i < 1) return;
    if (q.action === 'edit') {
      const img = upload(q, p);
      sh.getRange(i + 1, 3, 1, 4).setValues([["'" + q.title, "'" + q.date, "'" + q.note, img || rows[i][5]]]);
      if (img && rows[i][5]) DriveApp.getFileById(rows[i][5]).setTrashed(true);
    }
    if (q.action === 'toggle') sh.getRange(i + 1, 7).setValue(rows[i][6] ? '' : '1');
    if (q.action === 'delete') {
      if (rows[i][5]) DriveApp.getFileById(rows[i][5]).setTrashed(true);
      sh.deleteRow(i + 1);
    }
  } finally {
    lock.releaseLock();
  }
}

function upload(q, p) { // بيرفع الصورة أو الفيديو على درايف ويرجع رقم الملف
  const data = q.video || q.image;
  if (!data) return '';
  const blob = Utilities.newBlob(Utilities.base64Decode(data), q.video ? q.mime : 'image/jpeg', Date.now() + (q.video ? '.mp4' : '.jpg'));
  const f = DriveApp.getFolderById(p.getProperty('FOLDER')).createFile(blob);
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return f.getId();
}
