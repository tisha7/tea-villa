/**
 * TEA VILLA Google Sheets order receiver
 * 1) Create a Google Sheet.
 * 2) Extensions > Apps Script; paste this code.
 * 3) Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 4) Copy the /exec URL into index.html as APPS_SCRIPT_URL.
 */
const SHEET_NAME = 'Orders';

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    // Honeypot: ignore bot submissions if a hidden field is added later.
    if (p.website) return ContentService.createTextOutput('OK');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) sh = ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(['Timestamp','Order ID','Name','Phone','Product','Quantity','Address','District','Area','Delivery TrxID','Source']);
      sh.setFrozenRows(1);
    }
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sh.appendRow([
        new Date(),
        p.order_id || '',
        p.name || '',
        p.phone || '',
        p.product || '',
        p.quantity || '',
        p.address || '',
        p.district || '',
        p.area || '',
        p.transaction_id || '',
        p.source || 'TEA VILLA Landing Page'
      ]);
    } finally {
      lock.releaseLock();
    }
    return ContentService.createTextOutput('OK');
  } catch (err) {
    return ContentService.createTextOutput('ERROR: ' + err.message);
  }
}
