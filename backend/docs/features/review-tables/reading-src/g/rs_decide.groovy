//#include lib
// legal-review-reading.start: who may start it, which columns (each after the columns it mentions) and rows, its total
Map gate = asMap(v('gate'))
List cols = recs(v('cols')).findAll { it.deleted != true }
List running = recs(v('running'))
String kindIn = str(v('kind'))
List colIds = asList(v('columnIds')).collect { str(it) }.findAll { it }.unique()
List rowIdsIn = asList(v('rowIds')).collect { str(it) }.findAll { it }.unique()
boolean alsoVerified = v('alsoVerified') == true || str(v('alsoVerified')) == 'true'
long rowCount = (v('rowCount') ?: 0) as long
long now = (v('now') ?: System.currentTimeMillis()) as long
String me = str(gate.myId)
def fail = { String r, String m -> [ok: 'no', reason: r, message: m] }
if (gate.success != true) return fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')
String role = str(gate.role)
if (gate.readOnly == true) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it is read.')
// the owner, Edit and Legal Admins run readings (legal-review-table.r.what-each-role-can-do)
if (!(role in ['owner', 'admin', 'edit'])) return fail('NOT_ALLOWED', 'You can’t run Clavia on this table.')
List KINDS = ['new-column', 'new-rows', 'preview', 'run-preview', 'preview-again', 'rerun-column', 'rerun-row', 'rerun-rows', 'rerun-answer',
              'rerun-after-an-instruction', 'update-changed-files', 'better-copy', 'duplicate', 'read-the-rest']
String kind = kindIn
if (!kind) {
  // the browser's rerun(scope): a column, a row, ticked rows, or one answer
  if (colIds.size() == 1 && rowIdsIn.size() == 1) kind = 'rerun-answer'
  else if (colIds && !rowIdsIn) kind = 'rerun-column'
  else if (rowIdsIn.size() == 1) kind = 'rerun-row'
  else if (rowIdsIn) kind = 'rerun-rows'
}
if (!(kind in KINDS)) return fail('BAD_INPUT', 'Say what to read.')
// Read the other N (legal-review-reading.read-the-rest): the stopped reading's columns, for the documents it did not reach,
// read as that reading would have read them; a second press starts nothing (r.a-second-press-reads-nothing-twice)
Map from = rec(v('from'))
if (kind == 'read-the-rest') {
  if (!from.id || str(from.tableId) != str(v('tableId'))) return fail('NOT_FOUND', 'This reading is no longer there.')
  if (str(from.state) != 'stopped') return fail('BAD_INPUT', 'Only a stopped reading has documents left to read.')
  if (str(from.restReadingId)) return [ok: 'existing', readingId: str(from.restReadingId)]
  colIds = asList(from.columns).collect { str(it) }
  Map fr = asMap(from.rows)
  rowIdsIn = fr.all == true ? [] : asList(fr.ids).collect { str(it) }
}
if (colIds.size() > 100) return fail('TOO_MANY', 'A table has at most 100 columns.')
if (rowIdsIn.size() > 10000) return fail('TOO_MANY', 'A table has at most 10,000 documents.')
Map byId = [:]
cols.each { byId[it.id] = it }
// no columns named: every column of the table (new rows, a duplicate, a better copy, a re-run of rows)
List pick = colIds ? colIds.findAll { byId.containsKey(it) } : cols.collect { it.id }
if (colIds && !pick) return fail('NOT_FOUND', 'Those columns are no longer in the table.')
// a column is read after the columns it mentions (stable: otherwise the table's order)
List ordered = []
Set seen = new HashSet()
def visit
visit = { String id, int depth ->
  if (seen.contains(id) || depth > 100) return
  seen << id
  asList(byId[id]?.mentionedColumns).collect { str(it) }.each { m -> if (pick.contains(m)) visit(m, depth + 1) }
  ordered << id
}
pick.each { visit(it, 0) }
Map rows
long total
if (rowIdsIn) {
  List gone = kind == 'read-the-rest' ? [] : asList(gate.rowsMissing).collect { str(it) }
  List ids = rowIdsIn.findAll { !gone.contains(it) }
  if (!ids) return fail('NOT_FOUND', 'Those documents are no longer in the table.')
  rows = [ids: ids]; total = ids.size()
} else {
  rows = [all: true]; total = rowCount
}
Map rest = [:]
if (kind == 'read-the-rest') {
  // N counts what is left at the press; Answer Row leaves out the cells the stopped reading wrote, and the cells another
  // reading wrote since the Stop (r.leaves-out-what-is-gone-or-read-since)
  total = Math.max(0L, ((from.total ?: 0) as long) - ((from.readRows ?: 0) as long))
  if (!rowIdsIn) total = Math.min(total, rowCount)
  alsoVerified = from.rereadVerified == true
  rest = [restOf: str(from.id), restKind: str(from.kind), restSince: (from.updatedAt ?: now) as long]
}
// a reading with no cell to read is not made (legal-review-reading.start.r.a-reading-with-nothing-to-read)
if (!ordered || total == 0) return [ok: 'none']
String readAs = str(rest.restKind) ?: kind
boolean rerun = readAs.startsWith('rerun') || readAs == 'update-changed-files'
Map record = [tableId: str(v('tableId')), kind: kind, columns: ordered, rows: rows, state: 'waiting', startedBy: me, total: total,
              changed: 0, toChoose: 0, rereadVerified: rerun && alsoVerified, startedOn: now, updatedAt: now] + rest
return [ok: 'yes', record: record, state: running ? 'waiting' : 'running', total: total, columns: ordered, kind: kind, restOf: str(rest.restOf)]
