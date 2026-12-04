// Which reading this run works on: a reading it was handed, a reading whose runner stopped, or the next one waiting
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def asList = { Object o -> (o instanceof List) ? (List) o : [] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
long now = (v('now') ?: System.currentTimeMillis()) as long
long STALE = 15L * 60 * 1000
String handed = str(v('readingId'))
List running = asList(asMap(v('running')).objects)
List waiting = asList(asMap(v('waiting')).objects)
if (handed) return [mode: 'read', id: handed, oldUpdatedAt: 0]
if (running) {
  Map r = asMap(running[0])
  long at = (asMap(r.properties).updatedAt ?: 0) as long
  // a running reading that has not moved for 15 minutes lost its runner: pick it up where its answers end
  if (now - at > STALE) return [mode: 'takeover', id: str(r.id), oldUpdatedAt: at]
  return [mode: 'busy', id: str(r.id), oldUpdatedAt: at]
}
if (waiting) return [mode: 'claim', id: str(asMap(waiting[0]).id), oldUpdatedAt: 0]
return [mode: 'idle', id: '', oldUpdatedAt: 0]
