//#include lib
// Stop: each cell of the reading still shown as being read (G) gets back the letter of the answer it has, or none
Map rd = asMap(asMap(v('reading')).properties)
List cols = asList(rd.columns).collect { str(it) }
List objs = asList(asMap(v('page')).objects)
int limit = (v('limit') ?: 100) as int
long lastPos = (v('lastPos') ?: -1) as long
long now = (v('now') ?: System.currentTimeMillis()) as long
Map ans = [:]
recs(v('answers')).each { a -> ans[str(a.rowId) + ':' + str(a.columnId)] = a }
List updates = []
List rows = []
objs.each { o ->
  Map m = asMap(o); Map p = asMap(m.properties); Map cs = asMap(p.cs)
  if (p.position != null) lastPos = Math.max(lastPos, p.position as long)
  List f = []
  cols.each { c ->
    if (str(cs[c]) != 'G') return
    String l = letterOf(ans[str(m.id) + ':' + c])
    f << (l ? [fieldName: 'properties.cs.' + c, actionType: 'SET', setValue: l] : [fieldName: 'properties.cs.' + c, actionType: 'UNSET', setValue: ''])
  }
  if (f) { updates << [id: str(m.id), updateFields: f + [[fieldName: 'properties.updatedAt', actionType: 'SET', setValue: now]]]; rows << str(m.id) }
}
return [updates: updates, rows: rows, n: objs.size(), lastPos: lastPos, more: objs.size() >= limit ? 'yes' : 'no',
        rowIds: objs.collect { str(asMap(it).id) }]
