/**
 * Staged generator for the approved 25 AIESEC in Kandy LB 27.28 forms.
 * Running generateTestForm() creates only the unpublished iGV Matching Manager draft.
 * The remaining forms are guarded until the operator records explicit review approval.
 */
var TEST_POSITION_ID = 'igv_matching_manager';
var POSITION_PROPERTY_PREFIX = 'LB_FORM_';
var TRACKER_PROPERTY = 'LB_FORM_TRACKER_SHEET_ID';
var RELEASE_PROPERTY = 'LB_REMAINING_FORMS_APPROVED';
var TRACKER_HEADERS = [
  'Position ID', 'Department', 'Position', 'Form title', 'Form ID',
  'Respondent URL', 'Edit URL', 'Response count', 'Latest response', 'Generated at'
];

function validateFormConfig() {
  var ids = {};
  FORM_CONFIG.POSITIONS.forEach(function (position) {
    if (ids[position.id]) throw new Error('Duplicate position ID: ' + position.id);
    ids[position.id] = true;
    FORM_CONFIG.COMMON_QUESTION_IDS.concat(position.questionIds).forEach(function (id) {
      if (!FORM_CONFIG.QUESTIONS[id]) throw new Error('Missing question Q' + id + ' for ' + position.id);
    });
  });
  if (FORM_CONFIG.POSITIONS.length !== 25) throw new Error('Expected 25 approved positions.');
  return 'Configuration valid: 25 unique positions; all question references resolve.';
}

/** Create the single unpublished test draft. Safe to rerun; it returns the same draft. */
function generateTestForm() {
  validateFormConfig();
  var position = getPosition_(TEST_POSITION_ID);
  var properties = PropertiesService.getScriptProperties();
  var saved = properties.getProperty(POSITION_PROPERTY_PREFIX + position.id);
  if (saved) return logSavedForm_(JSON.parse(saved));

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    saved = properties.getProperty(POSITION_PROPERTY_PREFIX + position.id);
    if (saved) return logSavedForm_(JSON.parse(saved));
    var form = createPositionForm_(position);
    var record = formRecord_(position, form);
    properties.setProperty(POSITION_PROPERTY_PREFIX + position.id, JSON.stringify(record));
    Logger.log('TEST DRAFT CREATED (unpublished). Review in the editor: ' + record.editUrl);
    Logger.log('Form title: ' + record.title);
    return record;
  } finally {
    lock.releaseLock();
  }
}

/**
 * Run only after reviewing the draft and setting the Script Property
 * LB_REMAINING_FORMS_APPROVED=YES. Generates/reuses all 25 unpublished drafts
 * and creates/updates the central response tracker spreadsheet.
 */
function generateRemainingForms() {
  if (PropertiesService.getScriptProperties().getProperty(RELEASE_PROPERTY) !== 'YES') {
    throw new Error('Blocked: review the test form first, then set Script Property ' + RELEASE_PROPERTY + '=YES.');
  }
  validateFormConfig();
  var properties = PropertiesService.getScriptProperties();
  var testRecordText = properties.getProperty(POSITION_PROPERTY_PREFIX + TEST_POSITION_ID);
  if (!testRecordText) throw new Error('Run generateTestForm() and review its draft before continuing.');

  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var spreadsheet = getOrCreateTracker_();
    FORM_CONFIG.POSITIONS.forEach(function (position) {
      var propertyKey = POSITION_PROPERTY_PREFIX + position.id;
      var recordText = properties.getProperty(propertyKey);
      var record;
      var form;
      if (recordText) {
        record = JSON.parse(recordText);
        form = FormApp.openById(record.formId);
      } else {
        form = createPositionForm_(position);
        record = formRecord_(position, form);
        // Persist the ID before attaching the sheet destination, so a retry reuses it.
        properties.setProperty(propertyKey, JSON.stringify(record));
      }
      form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());
      record.respondentUrl = form.isPublished() ? form.getPublishedUrl() : '';
      record.editUrl = form.getEditUrl();
      properties.setProperty(propertyKey, JSON.stringify(record));
      upsertTrackerRow_(spreadsheet, record);
    });
    properties.setProperty(TRACKER_PROPERTY, spreadsheet.getId());
    refreshFormTracker();
    Logger.log('Generated or reused all 25 forms as drafts. Tracker: ' + spreadsheet.getUrl());
    return spreadsheet.getUrl();
  } finally {
    lock.releaseLock();
  }
}

/** Explicitly publish all 25 generated forms and populate their respondent URLs. */
function publishAllForms() {
  if (PropertiesService.getScriptProperties().getProperty(RELEASE_PROPERTY) !== 'YES') {
    throw new Error('Blocked: set Script Property ' + RELEASE_PROPERTY + '=YES before publishing.');
  }
  validateFormConfig();
  var properties = PropertiesService.getScriptProperties();
  var spreadsheetId = properties.getProperty(TRACKER_PROPERTY);
  if (!spreadsheetId) throw new Error('Generate all draft forms first; the tracker is not available.');
  var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    FORM_CONFIG.POSITIONS.forEach(function (position) {
      if (!properties.getProperty(POSITION_PROPERTY_PREFIX + position.id)) {
        throw new Error('Missing draft for ' + position.id + '. Run generateRemainingForms() first.');
      }
    });
    FORM_CONFIG.POSITIONS.forEach(function (position) {
      var propertyKey = POSITION_PROPERTY_PREFIX + position.id;
      var recordText = properties.getProperty(propertyKey);
      var record = JSON.parse(recordText);
      var form = FormApp.openById(record.formId);
      form.setPublished(true);
      record.respondentUrl = form.getPublishedUrl();
      record.editUrl = form.getEditUrl();
      properties.setProperty(propertyKey, JSON.stringify(record));
      upsertTrackerRow_(spreadsheet, record);
    });
    refreshFormTracker();
    Logger.log('Published all 25 forms. Tracker: ' + spreadsheet.getUrl());
    return spreadsheet.getUrl();
  } finally {
    lock.releaseLock();
  }
}

/** Refresh response counts and latest-response timestamps in the central sheet. */
function refreshFormTracker() {
  var properties = PropertiesService.getScriptProperties();
  var spreadsheetId = properties.getProperty(TRACKER_PROPERTY);
  if (!spreadsheetId) throw new Error('Tracker has not been created.');
  var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  var sheet = spreadsheet.getSheetByName('Form Directory');
  if (!sheet) throw new Error('Form Directory tab is missing.');
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  var rows = sheet.getRange(2, 1, lastRow - 1, TRACKER_HEADERS.length).getValues();
  rows.forEach(function (row, index) {
    if (!row[4]) return;
    var responses = FormApp.openById(row[4]).getResponses();
    var latest = responses.length ? responses[responses.length - 1].getTimestamp() : '';
    sheet.getRange(index + 2, 8, 1, 2).setValues([[responses.length, latest]]);
  });
  sheet.autoResizeColumns(1, TRACKER_HEADERS.length);
  return 'Updated response tracking for ' + (lastRow - 1) + ' forms.';
}

function createPositionForm_(position) {
  var title = 'AIESEC in Kandy | LB 27.28 | ' + position.department + ' ' + position.name + ' Application';
  var form = FormApp.create(title, false);
  form.setDescription('Leadership Body Recruitment 27.28 | AIESEC in Kandy');
  var questionIds = FORM_CONFIG.COMMON_QUESTION_IDS.concat(position.questionIds);
  questionIds.forEach(function (questionId) {
    addQuestion_(form, FORM_CONFIG.QUESTIONS[questionId]);
  });
  return form;
}

function addQuestion_(form, question) {
  var item;
  switch (question.type) {
    case 'DATE':
      item = form.addDateItem().setTitle(question.title);
      break;
    case 'MULTIPLE_CHOICE':
      item = form.addMultipleChoiceItem().setTitle(question.title);
      item.setChoices(question.choices.map(function (choice) { return item.createChoice(choice); }));
      break;
    case 'SCALE':
      item = form.addScaleItem().setTitle(question.title).setBounds(1, 5);
      break;
    case 'SHORT_TEXT':
    case 'SHORT_TEXT_LINK':
      item = form.addTextItem().setTitle(question.title);
      break;
    default:
      item = form.addParagraphTextItem().setTitle(question.title);
  }
  item.setRequired(question.required);
}

function formRecord_(position, form) {
  return {
    positionId: position.id,
    department: position.department,
    position: position.name,
    title: form.getTitle(),
    formId: form.getId(),
    respondentUrl: form.isPublished() ? form.getPublishedUrl() : '',
    editUrl: form.getEditUrl(),
    generatedAt: new Date().toISOString()
  };
}

function getPosition_(id) {
  var position = FORM_CONFIG.POSITIONS.filter(function (entry) { return entry.id === id; })[0];
  if (!position) throw new Error('Unknown approved position ID: ' + id);
  return position;
}

function getOrCreateTracker_() {
  var properties = PropertiesService.getScriptProperties();
  var savedId = properties.getProperty(TRACKER_PROPERTY);
  if (savedId) return SpreadsheetApp.openById(savedId);
  var spreadsheet = SpreadsheetApp.create('AIESEC in Kandy | LB 27.28 Application Form Tracker');
  var sheet = spreadsheet.getSheets()[0];
  sheet.setName('Form Directory');
  sheet.getRange(1, 1, 1, TRACKER_HEADERS.length).setValues([TRACKER_HEADERS]);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, TRACKER_HEADERS.length).setFontWeight('bold');
  properties.setProperty(TRACKER_PROPERTY, spreadsheet.getId());
  return spreadsheet;
}

function upsertTrackerRow_(spreadsheet, record) {
  var sheet = spreadsheet.getSheetByName('Form Directory');
  var values = [
    record.positionId, record.department, record.position, record.title, record.formId,
    record.respondentUrl, record.editUrl, 0, '', record.generatedAt
  ];
  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (ids[i][0] === record.positionId) {
        sheet.getRange(i + 2, 1, 1, values.length).setValues([values]);
        return;
      }
    }
  }
  sheet.appendRow(values);
}

function logSavedForm_(record) {
  Logger.log('Existing form for ' + record.positionId + ': ' + record.editUrl);
  return record;
}
