// ---- which of those answers get the mark: Not yet verified only (r.an-unverified-mentioning-answer-is-marked-needs-review);
// Verified stays as it is (r.a-verified-answer-stays-verified); Flagged stays Flagged; Not run has no answer to mark ----
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def asList = { Object o -> (o instanceof Collection) ? (o as List) : [] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
Map plan = asMap(v('plan'))
Map names = asMap(plan.names)
String tableId = str(v('tableId'))
long now = (v('now') ?: System.currentTimeMillis()) as long
List cells = []
int already = 0
asList(v('answers')).each { Object o ->
  Map a = [id: str(asMap(o).id)] + asMap(asMap(o).properties)
  if (str(a.tableId) != tableId) return
  if ((str(a.reviewState) ?: 'not-yet-verified') != 'not-yet-verified') return
  String key = str(a.answer_key) ?: a.id
  Map ev = [answerKey: key, tableId: tableId, kind: 'marked-needs-review-column-changed', by: 'clavia', at: now, detail: [column: str(names[str(a.columnId)])]]
  // the mark already set stays set; the line is still written (k.same-time)
  boolean has = a.needsReview == true
  if (has) already++
  cells << [key: key, rowId: str(a.rowId), columnId: str(a.columnId), oldAt: a.updatedAt ?: 0, has: has,
            letter: a.hasWaiting == true ? 'W' : 'N', event: [ev]]
}
return [cells: cells, count: cells.size(), already: already]
