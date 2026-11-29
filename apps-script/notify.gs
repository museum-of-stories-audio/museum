// تنبيه إيميل للمدير عند كل عمل جديد. بيتبعت لإيميل المدير بس.
var ADMIN = 'moashour311@gmail.com';
var SITE = 'https://museum-of-stories-audio.github.io/museum/#/review';
var TYPES = {story: 'قصة', novella: 'نوفيلا', novel: 'رواية', text: 'نص', reflection: 'خاطرة', blog: 'تدوينة'};

function clean(s, n) {
  return String(s || '').replace(/[\r\n]+/g, ' ').slice(0, n);
}

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var r = d.record || {};
    var isDel = d.type === 'DELETE';
    if (!isDel && (d.type !== 'INSERT' || r.published === true)) return out('skip');
    var props = PropertiesService.getScriptProperties();
    var day = Utilities.formatDate(new Date(), 'Africa/Cairo', 'yyyyMMdd');
    var cnt = props.getProperty('day') === day ? Number(props.getProperty('cnt') || 0) : 0;
    if (cnt >= 60) return out('cap');
    props.setProperty('day', day);
    props.setProperty('cnt', String(cnt + 1));
    var title = clean(r.title, 120);
    var subject, body;
    if (isDel) {
      subject = 'تم حذف عمل: ' + title;
      body = 'تم حذف عمل من التطبيق (حذف ناعم، تقدر ترجّعه).\n\n' +
        'العنوان: ' + title + '\n' +
        'الناشر: ' + clean(r.author_name, 60) + '\n' +
        'النوع: ' + (TYPES[r.cat] || clean(r.cat, 20)) + '\n' +
        (r.by_admin ? 'اللي حذفه: المدير\n' : 'اللي حذفه: الناشر نفسه\n');
    } else {
      subject = 'عمل جديد للمراجعة: ' + title;
      body = 'وصل عمل جديد بانتظار مراجعتك.\n\n' +
        'العنوان: ' + title + '\n' +
        'الناشر: ' + clean(r.author_name, 60) + '\n' +
        'النوع: ' + (TYPES[r.cat] || clean(r.cat, 20)) + '\n\n' +
        'للمراجعة (قبول أو رفض): ' + SITE;
    }
    MailApp.sendEmail({to: ADMIN, subject: subject, body: body, name: 'متحف الكتابة'});
    return out('ok');
  } catch (err) {
    return out('error');
  }
}

function out(t) {
  return ContentService.createTextOutput(t);
}
