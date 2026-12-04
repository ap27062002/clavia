//#include lib
// What this row reads: the reading's columns still in the table, in mention order, cut into model calls
Map rd = rec(v('reading'))
Map row = rec(v('row'))
String tableId = str(v('tableId'))
String rowId = str(v('rowId'))
List cols = recs(v('cols'))
List ans0 = recs(v('ans0'))
Map agent = asMap(asList(asMap(v('agent')).objects)[0])
String modelId = str(asMap(asMap(agent.properties).topicExecutionSettings).topicExecutionModel) ?: 'e_69b9900c5739ad5159baa133'
// legal-review-reading.start.r.each-cell-is-read-by-the-model (dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns):
// a smaller model reads Date, Number, Single select, Multi-select and Yes / No; the chat's model reads Free text.
// Currency is not in the decision's list (it may hold a rule in words), so the chat's model reads it (asked of the PM).
String SMALL_MODEL = 'e_69b549c736087f520ed91276' // Claude Haiku 4.5 (Bedrock)
List FIXED = ['date', 'number', 'pick-one', 'pick-many', 'yes-no']
def modelFor = { Map c -> FIXED.contains(str(c.answerType)) ? SMALL_MODEL : modelId }
if (!rd.id || str(rd.tableId) != tableId) return [go: 'no', why: 'reading not found']
if (str(rd.state) != 'running') return [go: 'no', why: 'reading is ' + str(rd.state)]
if (!row.id || str(row.tableId) != tableId || row.deleted == true) return [go: 'no', why: 'row removed']
// Read the other N reads as the stopped reading would have (legal-review-reading.read-the-rest)
String kind = str(rd.restKind) ?: str(rd.kind)
String restOf = str(rd.restOf)
long restSince = (rd.restSince ?: 0) as long
List RERUN = ['rerun-column', 'rerun-row', 'rerun-rows', 'rerun-answer', 'rerun-after-an-instruction', 'update-changed-files']
List OVERWRITE = ['better-copy', 'preview-again']
String cat = RERUN.contains(kind) ? 'rerun' : (OVERWRITE.contains(kind) ? 'overwrite' : 'first')
Map byId = [:]
cols.each { c -> if (c.deleted != true) byId[c.id] = c }
Map answered = [:]
ans0.each { a -> answered[str(a.columnId)] = a }
// the reading's columns that are still there, in its order (a removed column leaves the reading)
List want = asList(rd.columns).collect { str(it) }.findAll { byId.containsKey(it) }
// a first reading leaves a cell that already has an answer as it is (Run on a preview keeps its 5 answers)
// a cell this reading already wrote (a reading picked up again after its runner stopped) is not read twice
List doneHere = want.findAll { str(answered[it]?.readingId) == str(rd.id) || (restOf && str(answered[it]?.readingId) == restOf) }
// the rest leaves out a cell another reading wrote since the Stop (r.leaves-out-what-is-gone-or-read-since)
if (restOf) doneHere += want.findAll { c -> Map a = answered[c]; a && !doneHere.contains(c) && str(a.readingId) && ((a.updatedAt ?: 0) as long) > restSince }
List skipped = cat == 'first' ? want.findAll { answered.containsKey(it) && !doneHere.contains(it) } : []
List targets = want.findAll { !skipped.contains(it) && !doneHere.contains(it) }
// mention levels: a column is read after the columns it mentions that this row also reads
Map level = [:]
boolean moved = true
targets.each { level[it] = 0 }
int guard = 0
while (moved && guard < 200) {
  moved = false; guard++
  targets.each { id ->
    asList(byId[id].mentionedColumns).collect { str(it) }.each { m ->
      if (level.containsKey(m) && level[m] + 1 > level[id] && level[m] + 1 < 100) { level[id] = level[m] + 1; moved = true }
    }
  }
}
List batches = []
(0..(targets ? (targets.collect { level[it] }.max()) : -1)).each { lv ->
  List ids = targets.findAll { level[it] == lv }
  // one model call per model: the fixed-answer columns of a level together, then its Free text columns
  [SMALL_MODEL, modelId].unique().each { mid ->
  ids.findAll { modelFor(byId[it]) == mid }.collate(10).each { part ->
    batches << [level: lv, modelId: mid, columns: part.collect { id ->
      Map c = byId[id]
      [columnId: id, name: str(c.name), prompt: str(c.prompt), answerType: str(c.answerType) ?: 'free-text',
       options: asList(c.options).collect { asMap(it) }, mentions: asList(c.mentionedColumns).collect { str(it) }]
    }]
  }
  }
}
Map names = [:]
cols.each { c -> names[c.id] = str(c.name) }
return [go: targets ? 'yes' : 'none', why: targets ? '' : 'nothing to read', cat: cat, kind: kind, targets: targets, skipped: skipped,
        batches: batches, names: names, modelId: modelId, rereadVerified: rd.rereadVerified == true ? 'yes' : 'no',
        prevLetters: targets.collectEntries { [(it): letterOf(answered[it])] },
        restore: (doneHere + skipped).collectEntries { [(it): letterOf(answered[it])] }]
