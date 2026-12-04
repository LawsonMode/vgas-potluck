/**
 * VGAs Potluck: adds one row to the sheet for each sign-up.
 * Paste into Extensions > Apps Script on the sign-up sheet. See ../SETUP.md.
 */
var HEADERS = ['Name', 'Category', 'Dish', 'Guests', 'Notes', 'Added'];
var CATEGORIES = ['Main dish', 'Side dish', 'Appetizer / snack', 'Dessert', 'Drinks', 'Plates / utensils / ice'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var d = JSON.parse(e.postData.contents);
    var name = clean_(d.name, 60), dish = clean_(d.dish, 100), notes = clean_(d.notes, 140);
    var guests = Math.max(0, Math.min(5, parseInt(d.guests, 10) || 0));
    if (!name || !dish) return out_({ ok: false, error: 'Name and dish are required.' });
    var category = CATEGORIES.indexOf(d.category) >= 0 ? d.category : 'Main dish';

    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
    sh.appendRow([name, category, dish, guests, notes, new Date()]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: 'Could not save.' });
  } finally {
    lock.releaseLock();
  }
}

// Trim, cap the length, and stop text starting with = + - @ from becoming a spreadsheet formula.
function clean_(v, max) {
  var s = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
