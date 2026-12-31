// Paste this in your Google Sheet: Extensions > Apps Script.
// Then Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
const COLUMNS = ['Parent name', 'Mobile number', 'Programme', 'Interest', 'Consent', 'Form', 'Preferred centre', 'Message'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(['Date'].concat(COLUMNS));
    // The leading quote keeps every answer as plain text, so +91 numbers are not read as formulas
    const row = COLUMNS.map(c => "'" + String(e.parameter[c] || '').slice(0, 500));
    sheet.appendRow([new Date()].concat(row));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
