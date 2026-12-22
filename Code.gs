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
    return out({items});
  } catch (err) {
    return out({error:'حصلت مشكلة: ' + err.message});
  }
}

function write(q, sh, p) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (q.action === 'add') {
      let img = '';
      if (q.image) {
        const blob = Utilities.newBlob(Utilities.base64Decode(q.image), 'image/jpeg', Date.now() + '.jpg');
        const f = DriveApp.getFolderById(p.getProperty('FOLDER')).createFile(blob);
        f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        img = f.getId();
      }
      sh.appendRow([Utilities.getUuid(), q.type, "'" + q.title, "'" + q.date, "'" + q.note, img, '']);
      return;
    }
    const rows = sh.getDataRange().getValues();
    const i = rows.findIndex(r => r[0] === q.id);
    if (i < 1) return;
    if (q.action === 'toggle') sh.getRange(i + 1, 7).setValue(rows[i][6] ? '' : '1');
    if (q.action === 'delete') {
      if (rows[i][5]) DriveApp.getFileById(rows[i][5]).setTrashed(true);
      sh.deleteRow(i + 1);
    }
  } finally {
    lock.releaseLock();
  }
}
