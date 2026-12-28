/**
 * Fuad & Semiah — RSVP collector.
 * Paste this into the Google Sheet's Extensions > Apps Script, then deploy as a
 * web app (Execute as: Me, Who has access: Anyone). Steps: apps-script/README.md.
 * Each RSVP from the invitation page becomes one row on the first tab (or a tab named "RSVPs").
 */
var SHEET_NAME = 'RSVPs';
var HEADERS = ['Timestamp', 'Name', 'Phone', 'Number attending', 'Attending (Yes/No)', 'Message'];

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return reply_('ok');               // hidden field: only bots fill it in
  var name = clean_(p.name, 60);
  var phone = clean_(p.phone, 20).replace(/[^0-9+()\-\s]/g, '');
  var attending = String(p.attending) === 'Yes' ? 'Yes' : 'No';
  var count = attending === 'Yes' ? Math.max(1, Math.min(10, parseInt(p.count, 10) || 1)) : 0;
  var message = clean_(p.message, 500);
  if (!name) return reply_('missing name');

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_();
    sh.appendRow([new Date(), safe_(name), safe_(phone), count, attending, safe_(message)]);
  } finally {
    lock.releaseLock();
  }
  return reply_('ok');
}

function doGet() { return reply_('RSVP collector is running.'); }

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  return sh;
}
function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max); }
// Stop a reply that starts with = + - or @ from being read as a spreadsheet formula.
function safe_(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }
function reply_(t) { return ContentService.createTextOutput(t).setMimeType(ContentService.MimeType.TEXT); }
