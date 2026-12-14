/**
 * CS Sales validation: serves the dashboard and stores its published results.
 *
 * Published results are kept as JSON files in a Drive folder owned by the account that
 * deployed the web app (the web app runs as that account). Anyone who can open the web app
 * can read them; only the owner and editors of this Apps Script project can publish them,
 * as only the owner and editors of the original page could.
 */

var ICON_URL = 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4de.png';
var FOLDER_KEY = 'PUBLISHED_RESULTS_FOLDER_ID';
var FOLDER_NAME = 'CS Sales validation - published results';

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
  var email = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  if (!email) throw new Error('not_granted');
  var project = DriveApp.getFileById(ScriptApp.getScriptId());
  var owner = project.getOwner();
  if (owner && String(owner.getEmail()).toLowerCase() === email) return;
  if (project.getEditors().some(function (u) { return String(u.getEmail()).toLowerCase() === email; })) return;
  throw new Error('not_granted');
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
