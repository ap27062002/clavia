// One page of the reading's rows: each of its cells still to be read shows as being read (G), by its own path
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def asList = { Object o -> (o instanceof List) ? (List) o : [] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
Map rd = asMap(asMap(v('reading')).properties)
List objs = asList(asMap(v('page')).objects)
int limit = (v('limit') ?: 500) as int
Set live = new HashSet()
asList(asMap(v('cols')).objects).each { c -> if (asMap(asMap(c).properties).deleted != true) live << str(asMap(c).id) }
List cols = asList(rd.columns).collect { str(it) }.findAll { live.contains(it) }
String kind = str(rd.kind)
boolean first = !(kind.startsWith('rerun') || kind in ['update-changed-files', 'better-copy', 'preview-again'])
long now = (v('now') ?: System.currentTimeMillis()) as long
List updates = []
long lastPos = (v('lastPos') ?: -1) as long
objs.each { o ->
  Map m = asMap(o); Map p = asMap(m.properties); Map cs = asMap(p.cs)
  if (p.position != null) lastPos = Math.max(lastPos, p.position as long)
  // a first reading leaves a cell with an answer as it is; a failed cell (!) is read again
  List f = cols.findAll { c -> !first || !str(cs[c]) || str(cs[c]) == '!' }.collect { c -> [fieldName: 'properties.cs.' + c, actionType: 'SET', setValue: 'G'] }
  if (f) updates << [id: str(m.id), updateFields: f + [[fieldName: 'properties.updatedAt', actionType: 'SET', setValue: now]]]
}
return [updates: updates, n: objs.size(), lastPos: lastPos, more: objs.size() >= limit ? 'yes' : 'no', cols: cols]
