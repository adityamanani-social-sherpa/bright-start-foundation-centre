// BRIGHT START FOUNDATION CENTRE - saves website enquiries in this Google Sheet
const TAB_NAME = 'Bright Start Leads';
const COLUMNS = ['Parent name', 'Mobile number', 'Programme', 'Preferred centre', 'Message', 'Interest', 'Form', 'Consent'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = (e && e.parameter) || {};
    if (!data['Parent name'] || !data['Mobile number']) return reply('missing details');
    // The leading quote keeps every answer as plain text, so +91 numbers stay correct
    const row = COLUMNS.map(name => "'" + String(data[name] || '').slice(0, 1000));
    getTab().appendRow([new Date()].concat(row));
    return reply('ok'); // the website needs exactly this reply
  } finally {
    lock.releaseLock();
  }
}

// Opening the /exec link in a browser shows this message
function doGet() {
  return reply('Bright Start form is connected.');
}

// Finds the leads tab, or creates it again if someone deletes or renames it
function getTab() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let tab = file.getSheetByName(TAB_NAME);
  if (!tab) {
    file.setSpreadsheetTimeZone('Asia/Kolkata');
    tab = file.insertSheet(TAB_NAME);
    tab.appendRow(['Date'].concat(COLUMNS));
    tab.getRange(1, 1, 1, COLUMNS.length + 1).setFontWeight('bold');
    tab.setFrozenRows(1);
    tab.getRange('A2:A').setNumberFormat('dd-mmm-yyyy hh:mm am/pm');
  }
  return tab;
}

function reply(text) {
  return ContentService.createTextOutput(text);
}
