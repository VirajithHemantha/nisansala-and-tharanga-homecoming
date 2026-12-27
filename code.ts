// Google Apps Script for the Nisansala & Tharanga invitation.
// Paste this whole file into Extensions > Apps Script. See google-apps-script/SETUP.md.

const SPREADSHEET_ID = '1Bcf7rXpcZx7DIuGVK3vZXJlwvryCEsxmBLvPHFchJDM';

// Each sheet (tab) with its headers and the form field that fills each column.
const SHEETS = {
  RSVP: {
    headers: ['Timestamp', 'Full Name', 'Guests', 'Dietary Notes', 'Attendance'],
    fields: ['name', 'guests', 'dietary', 'attendance'],
  },
  Wishes: {
    headers: ['Timestamp', 'Guest Name', 'Message'],
    fields: ['name', 'message'],
  },
};

// Run this once from the editor: it grants permission and creates both sheets.
function setup() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (name) {
    getOrCreateSheet(spreadsheet, name);
  });
}

// Receives RSVP and wish submissions from the invitation.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    const params = (e && e.parameter) || {};
    const name = params.sheet;
    if (!Object.prototype.hasOwnProperty.call(SHEETS, name)) {
      throw new Error('Unknown sheet: ' + name);
    }

    const sheet = getOrCreateSheet(SpreadsheetApp.openById(SPREADSHEET_ID), name);
    const values = SHEETS[name].fields.map(function (field) {
      return toPlainText(params[field]);
    });
    sheet.appendRow([new Date()].concat(values));

    return jsonResponse({ result: 'success' });
  } catch (error) {
    return jsonResponse({ result: 'error', error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to check that it is live.
function doGet() {
  return jsonResponse({ result: 'success', message: 'Invitation endpoint is running.' });
}

function getOrCreateSheet(spreadsheet, name) {
  const headers = SHEETS[name].headers;
  const sheet = spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);

  if (sheet.getLastRow() === 0) {
    sheet
      .getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight('bold')
      .setBackground('#722F37')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
  }
  return sheet;
}

// Stops guest text that starts with = + - or @ from running as a formula.
function toPlainText(value) {
  const text = String(value || '').trim();
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
