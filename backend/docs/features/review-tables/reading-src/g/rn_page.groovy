// The next rows of the reading, one Answer Row call each
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def asList = { Object o -> (o instanceof List) ? (List) o : [] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
List objs = asList(asMap(v('page')).objects)
int limit = (v('limit') ?: 20) as int
long lastPos = (v('lastPos') ?: -1) as long
List params = objs.collect { o ->
  Map m = asMap(o); Map p = asMap(m.properties)
  if (p.position != null) lastPos = Math.max(lastPos, p.position as long)
  [tableId: str(v('tableId')), rowId: str(m.id), readingId: str(v('readingId')), appId: str(v('appId'))]
}
return [params: params, n: objs.size(), lastPos: lastPos, more: objs.size() >= limit ? 'yes' : 'no', rows: params.collect { it.rowId }]
