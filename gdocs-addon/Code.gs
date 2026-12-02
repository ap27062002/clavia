// Clavia for Google Docs (LB-1077): the add-on's server side.
//
// The add-on is a thin shell. Its sidebar (Sidebar.html) frames the app's own /gdocs page, which
// holds every screen and all the review logic (app/src/gdocs). The sidebar relays each call the
// page makes to one of the claviaX functions below, through google.script.run, and sends back what
// it answered. The names match app/src/gdocs/bridge/protocol.ts (OPS); keep the two in step.
//
// The page is trusted to ask, not to do anything: every call is checked here against what the
// review writes (REQUEST_KINDS), so a page that is not ours, or a bug in ours, cannot use the
// person's access to the document for anything else.
//
// Docs API calls go through Apps Script's Docs service, under the `documents` scope the person
// decided on 2026-11-27 (google-docs-add-on.r.what-it-may-reach-in-google,
// dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope); no raw fetch, so no
// external_request scope.
//
// Book: feat.contract-review-in-editor, google-docs-add-on (part-7-contracts).

// The app's pane, one per environment. QA by default. It opens through /login?returnTo=/gdocs, not
// /gdocs itself: the deployed app's server sends any page load with no session cookie to /login,
// and inside Google's frame there is never one (the login travels as a header). The login page is
// always served; it checks the token and moves to /gdocs inside the page, with no new page load.
var APP_URLS = {
  qa: 'https://app-7d0745e1e831-qa.tensor-qa.unifyapps.com/login?returnTo=%2Fgdocs',
};
var APP_ENV = 'qa';

var TOKEN_KEY = 'claviaToken';
var TOKEN_MAX = 8000; // a user property holds 9 KB

// The only writes the review makes (app/src/gdocs/engine/docsApi.ts DocsRequest).
var REQUEST_KINDS = [
  'insertText',
  'deleteContentRange',
  'updateTextStyle',
  'updateParagraphStyle',
  'insertComment',
  'deleteComment',
  'acceptSuggestion',
  'rejectSuggestion',
  'deleteSuggestion',
];
var MAX_REQUESTS = 200;
// how many paragraphs from its API place a paragraph found by squashed or other-reading words may be
var LOOSE_REACH = 3;
var GET_OPTIONS = ['includeTabsContent', 'suggestionsViewMode', 'commentsViewMode'];

function onOpen(e) {
  DocumentApp.getUi().createAddonMenu().addItem('Open Clavia', 'showSidebar').addToUi();
}

function onInstall(e) {
  onOpen(e);
}

function showSidebar() {
  var page = HtmlService.createTemplateFromFile('Sidebar');
  page.appUrl = APP_URLS[APP_ENV];
  DocumentApp.getUi().showSidebar(page.evaluate().setTitle('Clavia'));
}

// ─── The calls the app's page makes (protocol.ts OPS) ────────────────────────

/** documents.get of the open document, with the page's view options (only the known ones). */
function claviaGet(options) {
  var picked = {};
  GET_OPTIONS.forEach(function (key) {
    if (options && options[key] !== undefined) picked[key] = options[key];
  });
  return docs_(function () {
    return Docs.Documents.get(docId_(), picked);
  });
}

/** documents.batchUpdate: every request applies, in order, or none does. */
function claviaBatchUpdate(requests, writeControl) {
  if (!Array.isArray(requests) || !requests.length || requests.length > MAX_REQUESTS) {
    refuse_(400, 'A write must hold 1 to ' + MAX_REQUESTS + ' requests');
  }
  requests.forEach(function (request) {
    var kinds = Object.keys(request || {});
    if (kinds.length !== 1 || REQUEST_KINDS.indexOf(kinds[0]) < 0) {
      refuse_(400, 'Clavia does not make that change: ' + kinds.join(', '));
    }
  });
  var body = { requests: requests };
  if (writeControl) {
    var control = {};
    if (writeControl.writeMode === 'SUGGEST') control.writeMode = 'SUGGEST';
    if (typeof writeControl.requiredRevisionId === 'string') control.requiredRevisionId = writeControl.requiredRevisionId;
    if (Object.keys(control).length) body.writeControl = control;
  }
  return docs_(function () {
    return Docs.Documents.batchUpdate(body, docId_());
  });
}

/**
 * Puts Google Docs' selection on an API range { startIndex, endIndex, tabId } and brings it into
 * view. DocumentApp has no API indexes, so each API paragraph in the range is found among the
 * DocumentApp paragraphs by its words, the one nearest its place in the document. A paragraph
 * whose words are not found, or are found twice as near, is an error, never a guess. Only a tab's
 * body: a header's or a footer's range (segmentId) is refused, since its indexes count from the
 * header's own start and would select body words.
 */
function claviaSelect(range) {
  var start = Number(range && range.startIndex);
  var end = Number(range && range.endIndex);
  if (!(start >= 0) || !(end > start)) refuse_(400, 'Not a range');
  if (range.segmentId) refuse_(400, 'Only the body of a tab can be selected');
  var tabId = (range && range.tabId) || null;
  var paragraphs = apiParagraphs_(tabId);
  var doc = DocumentApp.getActiveDocument();
  var body = doc.getBody();
  if (tabId) {
    try {
      doc.setActiveTab(tabId);
      body = doc.getTab(tabId).asDocumentTab().getBody();
    } catch (error) {
      // a runtime without tab support: the first tab's body
    }
  }
  var appParagraphs = body.getParagraphs();
  var appTexts = appParagraphs.map(function (para) {
    return para.getText();
  });
  var builder = doc.newRange();
  var hit = 0;
  paragraphs.forEach(function (p, i) {
    if (p.end <= start || p.start >= end) return;
    var found = matchParagraph_(appTexts, p.variants, i);
    if (found === 'ambiguous') refuse_(409, 'That paragraph reads the same in two places: ' + p.text.slice(0, 40));
    if (!found) refuse_(404, 'That paragraph is not where it was: ' + p.text.slice(0, 40));
    var para = appParagraphs[found.index];
    var from = Math.max(0, start - p.start);
    var to = Math.min(p.text.length, end - p.start) - 1; // inclusive
    // a paragraph holding more than its words (an image, a footnote), or found only by other words
    // than the API's (so the API's offsets may not be DocumentApp's), is selected whole
    var whole = !found.exact || !p.plain || !p.text.length || from > to || (from === 0 && to >= p.text.length - 1);
    if (whole) builder.addElement(para);
    else builder.addElement(para.editAsText(), from, to);
    hit++;
  });
  if (!hit) refuse_(404, 'No paragraph in that range');
  doc.setSelection(builder.build());
  return null;
}

/** The words selected now, '' for none. Google sends no event when it moves; the page polls. */
function claviaSelectionText() {
  var selection = DocumentApp.getActiveDocument().getSelection();
  if (!selection) return '';
  return selection
    .getRangeElements()
    .map(function (part) {
      var element = part.getElement();
      if (!element.editAsText) return '';
      var text = element.asText().getText();
      return part.isPartial() ? text.slice(part.getStartOffset(), part.getEndOffsetInclusive() + 1) : text;
    })
    .join('\n');
}

/** The Clavia token for this Google user, kept by the add-on (sign-in.r.signs-in-as-the-pm-settles). */
function claviaToken() {
  return PropertiesService.getUserProperties().getProperty(TOKEN_KEY);
}

function claviaSaveToken(token) {
  if (typeof token !== 'string' || !token || token.length > TOKEN_MAX) refuse_(400, 'Not a token');
  PropertiesService.getUserProperties().setProperty(TOKEN_KEY, token);
  return null;
}

function claviaClearToken() {
  PropertiesService.getUserProperties().deleteProperty(TOKEN_KEY);
  return null;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function docId_() {
  return DocumentApp.getActiveDocument().getId();
}

/**
 * A refusal the page can read: the message is JSON { status, message }, which Sidebar.html passes
 * on as the reply's `status` and `error` (the engine reads 400 as "changed since", 403 as read-only).
 */
function refuse_(status, message) {
  throw new Error(JSON.stringify({ status: status, message: String(message) }));
}

/**
 * One Docs service call. Its failures carry the HTTP status in `details.code` (a
 * GoogleJsonResponseException); one with none is passed on as 500.
 */
function docs_(call) {
  try {
    return call();
  } catch (error) {
    var details = error && error.details;
    var status = details && details.code ? Number(details.code) : 500;
    var message = (details && details.message) || (error && error.message) || 'Google Docs refused the call';
    refuse_(status, message);
  }
}

/** Words with every run of spaces, tabs, soft breaks and no-break spaces as one space, trimmed. */
function squash_(text) {
  return String(text).replace(/[\s\u000b ]+/g, ' ').trim();
}

/**
 * One API paragraph's words three ways. Which of them DocumentApp's getText() gives for a paragraph
 * holding someone's suggestion is not documented: `inline` holds suggested insertions and
 * deletions both (the API's SUGGESTIONS_INLINE view, whose indexes the range counts in),
 * `original` leaves out suggested insertions, `accepted` leaves out suggested deletions.
 */
function paragraphVariants_(runs) {
  var inline = '';
  var original = '';
  var accepted = '';
  (runs || []).forEach(function (run) {
    if (!run.textRun) return;
    var content = run.textRun.content || '';
    inline += content;
    if (!(run.textRun.suggestedInsertionIds || []).length) original += content;
    if (!(run.textRun.suggestedDeletionIds || []).length) accepted += content;
  });
  var end = /\n$/;
  return { inline: inline.replace(end, ''), original: original.replace(end, ''), accepted: accepted.replace(end, '') };
}

/**
 * The DocumentApp paragraph (by its text, `appTexts[i]`) an API paragraph is, nearest to position
 * `near`: its inline words exactly first (`exact`: the API's offsets hold), then any of its three
 * readings with spaces squashed, within LOOSE_REACH paragraphs of `near`. Null when none reads
 * so (or the loose one is further off); 'ambiguous' when two read so at the same
 * distance, as no guess is made between them (an empty paragraph has no words to tell apart, and
 * takes the first).
 */
function matchParagraph_(appTexts, variants, near) {
  var hasWords = squash_(variants.inline).length > 0;
  function nearest(same) {
    var best = null;
    var bestDistance = Infinity;
    var tie = false;
    for (var i = 0; i < appTexts.length; i++) {
      if (!same(appTexts[i])) continue;
      var distance = Math.abs(i - near);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
        tie = false;
      } else if (distance === bestDistance) {
        tie = true;
      }
    }
    if (tie && hasWords) return 'ambiguous';
    return best === null ? null : best;
  }
  var exact = nearest(function (text) {
    return text === variants.inline;
  });
  if (exact === 'ambiguous') return exact;
  if (exact !== null) return { index: exact, exact: true };
  var wanted = [variants.inline, variants.original, variants.accepted].map(squash_).filter(function (text) {
    return text.length > 0;
  });
  if (!wanted.length) return null;
  var loose = nearest(function (text) {
    return wanted.indexOf(squash_(text)) >= 0;
  });
  if (loose === 'ambiguous') return loose;
  // words found only by another reading are trusted only near where the API has the paragraph:
  // one further off is some other paragraph that happens to read so, and is not highlighted
  if (loose === null || Math.abs(loose - near) > LOOSE_REACH) return null;
  return { index: loose, exact: false };
}

/**
 * The API's paragraphs of one tab (the first when none is named), in document order, tables
 * included, with their indexes, their words, and whether they hold only text.
 */
function apiParagraphs_(tabId) {
  var doc = claviaGet({ includeTabsContent: true, suggestionsViewMode: 'SUGGESTIONS_INLINE' });
  var tabs = [];
  (function walk(list) {
    (list || []).forEach(function (tab) {
      tabs.push(tab);
      walk(tab.childTabs);
    });
  })(doc.tabs);
  var tab = tabs.filter(function (t) {
    return !tabId || t.tabProperties.tabId === tabId;
  })[0];
  if (!tab) refuse_(404, 'No tab ' + tabId);
  var out = [];
  (function walk(content) {
    (content || []).forEach(function (element) {
      if (element.table) {
        (element.table.tableRows || []).forEach(function (row) {
          (row.tableCells || []).forEach(function (cell) {
            walk(cell.content);
          });
        });
        return;
      }
      if (!element.paragraph) return;
      var runs = element.paragraph.elements || [];
      var variants = paragraphVariants_(runs);
      var plain = runs.every(function (run) {
        return Boolean(run.textRun);
      });
      out.push({ start: element.startIndex, end: element.endIndex, text: variants.inline, variants: variants, plain: plain });
    });
  })(tab.documentTab.body.content);
  return out;
}
