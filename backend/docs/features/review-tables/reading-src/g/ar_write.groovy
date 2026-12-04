//#include lib
// Every write of this row: answers (+ typed keys), details, history lines and the row's cell letters,
// by legal-review-answer.read (no answer yet) and legal-review-answer.reread (re-run outcomes)
Map plan = asMap(v('plan'))
Map acc = asMap(v('acc'))
String tableId = str(v('tableId'))
String rowId = str(v('rowId'))
String readingId = str(v('readingId'))
long now = (v('now') ?: System.currentTimeMillis()) as long
boolean unreadable = str(v('unreadable')) == 'yes'
// Stopped while this row was being read: no half-read answer is written, its cells keep what they had
boolean stopped = v('rstate') != null && str(v('rstate')) != 'running'
Map got = asMap(acc.answers)
List failed = asList(acc.failed).collect { str(it) }
Map colById = [:]
asList(plan.batches).each { b -> asList(asMap(b).columns).each { c -> Map cm = asMap(c); colById[str(cm.columnId)] = cm } }
Map ans = [:]
recs(v('ans1')).each { a -> ans[str(a.columnId)] = a }
Map det = [:]
recs(v('det1')).each { d -> det[str(d.columnId)] = d }
String cat = str(plan.cat)
boolean rereadVerified = str(plan.rereadVerified) == 'yes'
List aUp = []; List dUp = []; List events = []; List cs = []; List undos = []; List changedCols = []
int same = 0, updated = 0, different = 0, fresh = 0, notRead = 0
List TYPED = ['num', 'date', 'cur', 'amt', 'opts', 'yn']
def set = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }
def unset = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }
def norm = { Object s -> str(s).toLowerCase().replaceAll(/\s+/, ' ').replaceAll(/[.\s]+$/, '') }
def ev = { String key, String kind, Map detail -> events << [answerKey: key, tableId: tableId, kind: kind, by: 'clavia', at: now, detail: detail + [readingId: readingId]] }
// two readings the document allows show as <A> or <B> (legal-review-answer.read.r.two-readings-are-both-kept)
def shownOf = { Map r -> List two = asList(r.twoAnswers).collect { str(asMap(it).value) }.findAll { it }; two.size() >= 2 ? two.join(' or ') : str(r.value) }
def reading = { Map r -> [value: shownOf(r), emptyKind: str(r.emptyKind) ?: 'none', reasoning: str(r.reasoning), citations: asList(r.citations)] }
// what a History line keeps of Clavia's reading, so Restore this answer brings back its reasoning and citations (legal-review-answer.restore)
def why = { Map r -> [reasoning: str(r.reasoning), citations: asList(r.citations)] }
def firstClause = { Map r -> Map c0 = asMap(asList(r.citations)[0]); str(c0.clause) ? 'clause ' + str(c0.clause) : (c0.page ? 'page ' + c0.page : '') }
// the answer's own words and typed keys from a reading
def valueFields = { String colId, Map r ->
  Map col = colById[colId] ?: [:]
  List f = [set('value', shownOf(r)), set('emptyKind', str(r.emptyKind) ?: 'none'), set('hasTwo', asList(r.twoAnswers).size() >= 2)]
  Map keys = str(r.emptyKind) == 'none' ? parseAnswer(str(col.answerType), str(r.value), asList(col.options)) : [:]
  TYPED.each { k -> f << (keys.containsKey(k) ? set(k, keys[k]) : unset(k)) }
  f
}
def base = { String key, String colId -> [set('answer_key', key), set('tableId', tableId), set('rowId', rowId), set('columnId', colId)] }
// Undo under Answer updated (legal-review-answer.reread.r.undo-puts-the-old-answer-back): one record per cell, read by
// LB | Review Table Undo; anyone who may review the row may press it while the answer is still the re-run's
List UNDO_A = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId']
def wordsOf = { Map a -> str(a.emptyKind) == 'not-found' ? 'Not found' : str(a.emptyKind) == 'not-applicable' ? 'Not applicable' : str(a.value) }
def undoFor = { String key, String colId, Map e, Map d ->
  String token = 'rr_' + UUID.randomUUID().toString().replace('-', '')
  // aKeys / dKeys: a stored record drops empty values, so Undo unsets the named fields this cell does not hold
  Map cell = [key: key, rowId: rowId, columnId: colId, existed: true, after: now, letter: letterOf(e) ?: '.', aKeys: UNDO_A,
              dKeys: ['reasoning', 'citations', 'twoAnswers', 'claviasReading', 'verifiedBy', 'verifiedOn', 'flaggedBy', 'waitingReading', 'rerunOutcome', 'rerunUndo'],
              a: UNDO_A.collectEntries { k -> [k, e[k]] },
              d: [reasoning: d.reasoning, citations: d.citations, twoAnswers: d.twoAnswers, claviasReading: d.claviasReading,
                  verifiedBy: d.verifiedBy, verifiedOn: d.verifiedOn, flaggedBy: d.flaggedBy, waitingReading: null, rerunOutcome: null, rerunUndo: null]]
  // until: the line shows until the person opens another answer; the server keeps Undo a day (an ask in ledger-reading2)
  Map undoDetail = [act: 'rerun', until: now + 86400000L, used: false, cells: [cell], rows: [rowId], cols: [colId], liveKind: 'cells',
             undoEvents: [[answerKey: key, kind: 'undid-rerun', detail: [old: wordsOf(e)]]]]
  undos << [id: token, updateFields: [set('answerKey', 'undo:' + token), set('tableId', tableId), set('by', 'clavia'), set('at', now), set('detail', undoDetail)]]
  token
}
List targets = asList(plan.targets).collect { str(it) }
// cells this reading leaves as they are get back their own letter (a G set when the reading started)
asMap(plan.restore).each { k, l -> cs << (str(l) ? set('cs.' + str(k), str(l)) : unset('cs.' + str(k))) }
if (stopped) {
  targets.each { colId -> String l = letterOf(ans[colId]); cs << (l ? set('cs.' + colId, l) : unset('cs.' + colId)) }
  if (cs) cs << set('updatedAt', now)
  return [answerUpdates: [], detailUpdates: [], events: [], rowUpdates: cs ? [[id: rowId, updateFields: cs]] : [], cols: targets, undos: [], changedCols: ['-'], anyChanged: 'no',
          counts: [fresh: 0, same: 0, updated: 0, different: 0, notRead: 0, stopped: true, calls: acc.calls ?: 0, inTok: acc.inTok ?: 0, outTok: acc.outTok ?: 0]]
}
targets.each { colId ->
  String key = rowId + ':' + colId
  Map e = ans[colId]
  Map d = det[colId] ?: [:]
  if (unreadable) {
    // the file gave no text: the row is Unreadable (its flag); answers a person already has are left as they are
    if (!e) { aUp << [id: key, updateFields: base(key, colId) + [set('emptyKind', 'none'), set('reviewState', 'not-yet-verified'), set('needsReview', false), set('editedByHand', false), set('hasWaiting', false), set('hasTwo', false), set('readingId', readingId), set('updatedAt', now)]] }
    else { aUp << [id: key, updateFields: [set('readingId', readingId)]] }
    ev(key, 'could-not-read', [:])
    String l = letterOf(e)
    cs << (l ? set('cs.' + colId, l) : unset('cs.' + colId))
    return
  }
  if (failed.contains(colId) || !got.containsKey(colId)) {
    // tried twice and failed: the cell is left as it was, and counts as not read
    notRead++
    String l = letterOf(e)
    cs << set('cs.' + colId, l ?: '!')
    return
  }
  Map r = asMap(got[colId])
  boolean nr = r.needsReview == true
  boolean firstRead = !e || cat != 'rerun'
  if (firstRead) {
    fresh++
    List f = base(key, colId) + valueFields(colId, r) + [set('reviewState', 'not-yet-verified'), set('needsReview', nr), set('editedByHand', false), set('hasWaiting', false), set('readingId', readingId), set('updatedAt', now)]
    aUp << [id: key, updateFields: f]
    List df = base(key, colId) + [set('reasoning', str(r.reasoning)), set('citations', asList(r.citations)), set('claviasReading', reading(r)), unset('waitingReading'), unset('rerunOutcome'), unset('rerunUndo'), unset('verifiedBy'), unset('verifiedOn'), unset('flaggedBy'), set('updatedAt', now)]
    df << (asList(r.twoAnswers).size() >= 2 ? set('twoAnswers', asList(r.twoAnswers)) : unset('twoAnswers'))
    dUp << [id: key, updateFields: df]
    if (str(r.emptyKind) == 'not-found') ev(key, 'found-nothing', why(r))
    else if (str(r.emptyKind) == 'not-applicable') ev(key, 'marked-not-applicable', why(r))
    else ev(key, 'found-a-value', [value: shownOf(r), clause: firstClause(r)] + why(r))
    if (nr) ev(key, 'marked-needs-review', [:])
    cs << set('cs.' + colId, letterOf([value: r.value, emptyKind: r.emptyKind, needsReview: nr, reviewState: 'not-yet-verified']))
    return
  }
  // a re-run of a cell that holds an answer (legal-review-answer.reread)
  boolean isSame = norm(e.value) == norm(shownOf(r)) && (str(e.emptyKind) ?: 'none') == (str(r.emptyKind) ?: 'none')
  boolean verified = str(e.reviewState) == 'verified'
  boolean flagged = str(e.reviewState) == 'flagged'
  boolean edited = e.editedByHand == true
  Map old = [value: str(e.value), emptyKind: str(e.emptyKind) ?: 'none', reviewState: str(e.reviewState), needsReview: e.needsReview == true,
             editedByHand: edited, reasoning: str(d.reasoning), citations: asList(d.citations), twoAnswers: asList(d.twoAnswers),
             verifiedBy: str(d.verifiedBy), verifiedOn: d.verifiedOn, flaggedBy: str(d.flaggedBy)]
  if (verified && rereadVerified) {
    // Re-read the verified ones too: replaced outright, Not yet verified, whatever it reads
    if (isSame) same++ else { updated++; changedCols << colId }
    String tok = isSame ? '' : undoFor(key, colId, e, d)
    List f = base(key, colId) + valueFields(colId, r) + [set('reviewState', 'not-yet-verified'), set('needsReview', nr), set('editedByHand', false), set('hasWaiting', false), set('readingId', readingId), set('updatedAt', now)]
    aUp << [id: key, updateFields: f]
    List df = [set('reasoning', str(r.reasoning)), set('citations', asList(r.citations)), set('claviasReading', reading(r)), unset('waitingReading'), set('rerunOutcome', isSame ? 'same' : 'updated'), tok ? set('rerunUndo', tok) : unset('rerunUndo'), unset('verifiedBy'), unset('verifiedOn'), set('updatedAt', now)]
    df << (asList(r.twoAnswers).size() >= 2 ? set('twoAnswers', asList(r.twoAnswers)) : unset('twoAnswers'))
    dUp << [id: key, updateFields: base(key, colId) + df]
    if (isSame) ev(key, 'reran-same', [old: old]) else ev(key, 'reran-now-reads', [value: shownOf(r), old: old, undo: tok] + why(r))
    cs << set('cs.' + colId, letterOf([value: r.value, emptyKind: r.emptyKind, needsReview: nr, reviewState: 'not-yet-verified']))
    return
  }
  if (isSame) {
    // the same answer keeps its state, flag, verification, reasoning and mark
    same++
    aUp << [id: key, updateFields: [set('readingId', readingId)]]
    dUp << [id: key, updateFields: base(key, colId) + [set('rerunOutcome', 'same'), unset('rerunUndo'), set('updatedAt', now)]]
    ev(key, 'reran-same', [:])
    String l = letterOf(e)
    cs << (l ? set('cs.' + colId, l) : unset('cs.' + colId))
    return
  }
  if (verified || edited) {
    // a different reading of a verified or hand-edited answer waits for Accept or Reject; the answer stays
    different++
    aUp << [id: key, updateFields: [set('hasWaiting', true), set('readingId', readingId), set('updatedAt', now)]]
    dUp << [id: key, updateFields: base(key, colId) + [set('waitingReading', reading(r)), set('rerunOutcome', 'different'), unset('rerunUndo'), set('updatedAt', now)]]
    cs << set('cs.' + colId, 'W')
    return
  }
  // a different reading replaces an answer nobody verified or edited: Needs review, a flag stays (by the same person)
  updated++
  changedCols << colId
  String tok = undoFor(key, colId, e, d)
  List f = base(key, colId) + valueFields(colId, r) + [set('reviewState', flagged ? 'flagged' : 'not-yet-verified'), set('needsReview', true), set('editedByHand', false), set('hasWaiting', false), set('readingId', readingId), set('updatedAt', now)]
  aUp << [id: key, updateFields: f]
  List df = [set('reasoning', str(r.reasoning)), set('citations', asList(r.citations)), set('claviasReading', reading(r)), unset('waitingReading'), set('rerunOutcome', 'updated'), set('rerunUndo', tok), set('updatedAt', now)]
  df << (asList(r.twoAnswers).size() >= 2 ? set('twoAnswers', asList(r.twoAnswers)) : unset('twoAnswers'))
  dUp << [id: key, updateFields: base(key, colId) + df]
  ev(key, 'reran-now-reads', [value: shownOf(r), old: old, undo: tok] + why(r))
  cs << set('cs.' + colId, flagged ? 'F' : 'N')
}
// a first reading that left a cell with an answer as it is still counts it as read by this reading
asList(plan.skipped).each { colId -> aUp << [id: rowId + ':' + str(colId), updateFields: [set('readingId', readingId)]] }
// the cells of this row read in all, for the reading's count
if (cs) cs << set('updatedAt', now)
return [answerUpdates: aUp, detailUpdates: dUp, events: events, rowUpdates: cs ? [[id: rowId, updateFields: cs]] : [], cols: targets,
        undos: undos, changedCols: changedCols ?: ['-'], anyChanged: changedCols ? 'yes' : 'no',
        counts: [fresh: fresh, same: same, updated: updated, different: different, notRead: notRead, calls: acc.calls ?: 0,
                 inTok: acc.inTok ?: 0, outTok: acc.outTok ?: 0]]
