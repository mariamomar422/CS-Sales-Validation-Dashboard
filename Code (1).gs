/**
 * backend
 */

var ICON_URL = 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4de.png';
var FOLDER_KEY = 'PUBLISHED_RESULTS_FOLDER_ID';
var FOLDER_NAME = 'CS Sales validation - published results';


// ==========================================
// AUTHORIZATION CONFIGURATION
// ==========================================

var USERS_SHEET_ID = '1YZRmllnYa0Cd6BDUbU-cPM8apPAD9rMW9ZIpxlB2YfY';
var USERS_SHEET_TAB = 'Users';

var AUTH_ROLES = {
  ADMIN_ANALYST: 'Admin_Analyst',
  MANAGER_VIEWER: 'Manager_Viewer'
};

/**
 * Returns the signed-in user's active access record.
 * Denies access by default if the user is missing,
 * inactive, or has an unknown role.
 */
function getCurrentUserAccess_() {
  var email = String(
    Session.getActiveUser().getEmail() || ''
  ).trim().toLowerCase();

  if (!email) {
    throw new Error('not_granted');
  }

  var spreadsheet = SpreadsheetApp.openById(USERS_SHEET_ID);
  var sheet = spreadsheet.getSheetByName(USERS_SHEET_TAB);

  if (!sheet) {
    throw new Error('not_granted');
  }

  var values = sheet.getDataRange().getValues();

  if (values.length < 2) {
    throw new Error('not_granted');
  }

  var headers = values[0].map(function (header) {
    return String(header).trim().toLowerCase();
  });

  var emailCol = headers.indexOf('email');
  var roleCol = headers.indexOf('role');
  var statusCol = headers.indexOf('status');

  if (emailCol === -1 || roleCol === -1 || statusCol === -1) {
    throw new Error('not_granted');
  }

  for (var i = 1; i < values.length; i++) {
    var rowEmail = String(values[i][emailCol] || '')
      .trim()
      .toLowerCase();

    if (rowEmail !== email) continue;

    var role = String(values[i][roleCol] || '').trim();
    var status = String(values[i][statusCol] || '')
      .trim()
      .toLowerCase();

    if (status !== 'active') {
      throw new Error('not_granted');
    }

    if (
      role !== AUTH_ROLES.ADMIN_ANALYST &&
      role !== AUTH_ROLES.MANAGER_VIEWER
    ) {
      throw new Error('not_granted');
    }

    return {
      email: email,
      role: role
    };
  }

  throw new Error('not_granted');
}

/**
 * Enforces a required role on the server.
 */
function requireRole_(allowedRoles) {
  var user = getCurrentUserAccess_();

  if (allowedRoles.indexOf(user.role) === -1) {
    throw new Error('permission_denied');
  }

  return user;
}

/**
 * Public function for the frontend to retrieve
 * the current user's role and basic permissions.
 */

function getCurrentUserAccess() {
  var user = getCurrentUserAccess_();
  var isAdmin = user.role === AUTH_ROLES.ADMIN_ANALYST;

  return {
    email: user.email,
    role: user.role,

    canView: true,
    canValidate: isAdmin,
    canEdit: isAdmin,
    canPublish: isAdmin
  };
}


function doGet() {
  return HtmlService.createTemplateFromFile('Index').evaluate()
    .setTitle('CS Sales validation')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setFaviconUrl(ICON_URL);
}

function include(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}

/* ---------- Published results ---------- */


function pubGet(path) {
  // Both authorized roles can read published results.
  requireRole_([
    AUTH_ROLES.ADMIN_ANALYST,
    AUTH_ROLES.MANAGER_VIEWER
  ]);

  var folder = folder_(false);
  if (!folder) return null;

  var file = file_(folder, name_(path));
  return file ? file.getBlob().getDataAsString('UTF-8') : null;
}


function pubSet(path, json) {
  var name = name_(path);
  checkCanPublish_();
  withLock_(function () {
    var folder = folder_(true), file = file_(folder, name);
    if (file) file.setContent(json);
    else folder.createFile(name, json, 'application/json');
  });
}

function pubDelete(path) {
  var name = name_(path);
  checkCanPublish_();
  withLock_(function () {
    var folder = folder_(false);
    var file = folder ? file_(folder, name) : null;
    if (file) file.setTrashed(true);
  });
}

/* The owner and editors of this Apps Script project may publish, matching the owner and
   editors of the original page. A visitor Google doesn't identify can't publish. */

function checkCanPublish_() {
  // Only Admin_Analyst can publish or delete results.
  requireRole_([AUTH_ROLES.ADMIN_ANALYST]);
}


function name_(path) {
  if (!/^pub\/[a-z]+(_\d+)?$/.test(String(path))) throw new Error('Unknown document: ' + path);
  return String(path).replace('/', '_') + '.json';
}

function folder_(create) {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty(FOLDER_KEY);
  if (id) {
    try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {}
  }
  if (!create) return null;
  var parents = DriveApp.getFileById(ScriptApp.getScriptId()).getParents();
  var folder = parents.hasNext() ? parents.next().createFolder(FOLDER_NAME) : DriveApp.createFolder(FOLDER_NAME);
  props.setProperty(FOLDER_KEY, folder.getId());
  return folder;
}

function file_(folder, name) {
  var it = folder.getFilesByName(name);
  while (it.hasNext()) { var f = it.next(); if (!f.isTrashed()) return f; }
  return null;
}

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { fn(); }
  catch (e) { throw /quota|storage/i.test(String(e && e.message)) ? new Error('quota_exceeded') : e; }
  finally { lock.releaseLock(); }
}
///////////////////////////////////////
function testCurrentUserIdentity() {
  var activeEmail = String(
    Session.getActiveUser().getEmail() || ''
  ).trim().toLowerCase();

  var effectiveEmail = String(
    Session.getEffectiveUser().getEmail() || ''
  ).trim().toLowerCase();

  return {
    activeUserEmail: activeEmail || 'EMPTY',
    effectiveUserEmail: effectiveEmail || 'EMPTY',
    activeUserAvailable: Boolean(activeEmail),
    isCompanyEmail: activeEmail.endsWith('@mumzworld.com'),
    testedAt: new Date().toISOString()
  };
}

