// Add one batch of rows to what this reading has read so far
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def asList = { Object o -> (o instanceof List) ? (List) o : [] }
Map acc = new LinkedHashMap(asMap(v('acc')))
List KEYS = ['fresh', 'same', 'updated', 'different', 'notRead', 'calls', 'inTok', 'outTok']
KEYS.each { if (acc[it] == null) acc[it] = 0 }
if (acc.rows == null) acc.rows = 0
if (acc.failedRows == null) acc.failedRows = 0
if (acc.ms == null) acc.ms = 0
asList(v('results')).each { r ->
  Map m = asMap(r)
  if (m.success != true) { acc.failedRows = (acc.failedRows as long) + 1; return }
  acc.rows = (acc.rows as long) + 1
  Map c = asMap(m.counts)
  KEYS.each { k -> acc[k] = (acc[k] as long) + ((c[k] ?: 0) as long) }
  if (m.startedAt && m.endedAt) acc.ms = (acc.ms as long) + ((m.endedAt as long) - (m.startedAt as long))
}
acc.changed = (acc.updated as long) + (acc.different as long)
acc.toChoose = acc.different as long
return [acc: acc]
