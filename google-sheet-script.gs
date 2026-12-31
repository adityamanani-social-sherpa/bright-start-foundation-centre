// BRIGHT START FOUNDATION CENTRE - saves website enquiries in this Google Sheet
const TAB_NAME = 'Bright Start Leads';
const COLUMNS = ['Date', 'Parent name', 'Mobile number', 'Programme', 'Preferred centre', 'Message', 'Interest', 'Form', 'Consent', 'Email'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = Object.assign({}, (e && e.parameter) || {});
    if (!data['Parent name'] || !data['Mobile number']) return reply('missing details');
    // The website also puts the email at the start of Message. It has its own column here, so remove it.
    if (data['Email']) data['Message'] = String(data['Message'] || '').replace(/^Email: [^\n]*\n?/, '');

    const tab = getTab();
    const headings = getHeadings(tab);
    // Each answer goes under its own heading. The leading quote keeps it as plain text.
    const row = headings.map(name => {
      if (name === 'Date') return new Date();
      const value = COLUMNS.includes(name) ? String(data[name] || '').slice(0, 1000) : '';
      return value ? "'" + value : '';
    });
    tab.appendRow(row);
    return reply('ok'); // the website needs exactly this reply
  } finally {
    lock.releaseLock();
  }
}

// Opening the /exec link in a browser shows this message
function doGet() {
  return reply('Bright Start form is connected. Version 2');
}

// Finds the leads tab, or creates it again if someone deletes or renames it
function getTab() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let tab = file.getSheetByName(TAB_NAME);
  if (!tab) {
    tab = file.insertSheet(TAB_NAME);
    tab.appendRow(COLUMNS);
    tab.setFrozenRows(1);
    tab.getRange('A2:A').setNumberFormat('dd-mmm-yyyy hh:mm am/pm');
  }
  return tab;
}

// Reads the heading row, and adds any heading that is missing
function getHeadings(tab) {
  const headings = tab.getRange(1, 1, 1, Math.max(tab.getLastColumn(), 1)).getValues()[0].map(h => String(h).trim());
  COLUMNS.filter(name => !headings.includes(name)).forEach(name => {
    headings.push(name);
    if (headings.length > tab.getMaxColumns()) tab.insertColumnAfter(tab.getMaxColumns());
    tab.getRange(1, headings.length).setValue(name);
  });
  return headings;
}

function reply(text) {
  return ContentService.createTextOutput(text);
}
