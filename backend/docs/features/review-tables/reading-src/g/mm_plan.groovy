// ---- LB | Review Table Mark Mentions: which answers mention the changed ones (legal-review-answer.mark-a-mentioning-answer) ----
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def asList = { Object o -> (o instanceof Collection) ? (o as List) : [] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
def ids = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined', '-']) }.unique() }
String tableId = str(v('tableId'))
List rowIds = ids(v('rowIds'))
Set changed = ids(v('columnIds')) as Set
Set skip = (ids(v('skipColumnIds')) as Set) + changed
if (!tableId || !rowIds || !changed) return [ok: false, reason: 'BAD_INPUT', message: 'Say the table, the rows and the changed columns.', keys: ['-'], mentioning: [], names: [:]]
List cols = asList(v('cols')).collect { Map m = asMap(it); [id: str(m.id)] + asMap(m.properties) }.findAll { str(it.tableId) == tableId && it.deleted != true }
Map nameOf = cols.collectEntries { [(it.id): str(it.name)] }
// a column whose prompt mentions a changed column (legal-review-column.f.mentions); one changed in this same act is left out
List mentioning = cols.findAll { c -> !skip.contains(c.id) && ids(c.mentionedColumns).any { changed.contains(it) } }
Map names = mentioning.collectEntries { c -> [(c.id): ids(c.mentionedColumns).findAll { changed.contains(it) }.collect { nameOf[it] ?: it }.join(', ')] }
List keys = rowIds.collectMany { r -> mentioning.collect { c -> r + ':' + c.id } }
// one answer per mentioning column in each row (k.read-cap): at most 100 columns
if (keys.size() > 5000) return [ok: false, reason: 'TOO_MANY', message: 'At most 5,000 answers are marked at a time.', keys: ['-'], mentioning: [], names: [:]]
return [ok: true, keys: keys ?: ['-'], mentioning: mentioning.collect { it.id }, names: names, rowIds: rowIds]
