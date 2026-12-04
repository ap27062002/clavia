// legal-review-reading.stop: who may press Stop, and what the reading is now
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
Map gate = asMap(v('gate'))
Map rd = asMap(v('reading'))
Map p = asMap(rd.properties)
if (gate.success != true) return [ok: 'no', reason: str(gate.reason) ?: 'FAILED', message: str(gate.message) ?: 'Could not check your access to this table.']
// the same people who may run a reading may stop it, not only its starter (legal-review-reading.stop.r.who-may-stop)
if (!(str(gate.role) in ['owner', 'admin', 'edit'])) return [ok: 'no', reason: 'NOT_ALLOWED', message: 'You can’t stop Clavia on this table.']
if (!str(rd.id) || str(p.tableId) != str(v('tableId'))) return [ok: 'no', reason: 'NOT_FOUND', message: 'This reading is no longer there.']
String state = str(p.state)
// a reading that already ended is left as it is
if (state in ['done', 'stopped']) return [ok: 'ended', state: state]
return [ok: 'yes', state: state]
