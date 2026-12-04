// ---- shared helpers (Review Tables reading) ----
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def asList = { Object o -> (o instanceof List) ? (List) o : [] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
def rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }
def recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }
// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)
def letterOf = { Map a ->
  if (!a) return ''
  if (a.hasWaiting == true) return 'W'
  if (a.reviewState == 'verified') return 'V'
  if (a.reviewState == 'flagged') return 'F'
  if (a.needsReview == true) return 'N'
  if (a.emptyKind == 'not-found') return 'n'
  if (a.emptyKind == 'not-applicable') return 'x'
  if (!str(a.value)) return ''
  return 'A'
}
// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----
def MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]
def utc = { int y, int m, int d ->
  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null
  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))
  c.setLenient(false); c.clear()
  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }
}
def monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }
def parseDate = { String text ->
  String s = text.trim()
  def m = (s =~ /^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})$/)
  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }
  m = (s =~ /^([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/)
  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }
  m = (s =~ /^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})$/)
  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)
  m = (s =~ /^(\d{4})-(\d{2})-(\d{2})$/)
  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)
  return null
}
def UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],
                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]
def toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }
def parseNumber = { String text ->
  def m = (text =~ /^\s*(-?\d[\d,]*(?:\.\d+)?)\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\s+.*)?$/)
  if (!m.matches()) return null
  def n = toNumber(m.group(1))
  if (n == null) return null
  String unit = (m.group(2) ?: '').trim().toLowerCase()
  if (!unit) return n
  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }
  String first = unit.split(' ')[0]
  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }
  return n
}
def SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']
def SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]
def amount = { String cur, String n, String scale ->
  def x = toNumber(n)
  if (x == null) return null
  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]
}
def parseCurrency = { String text ->
  String s = text.trim()
  String num = '(\\d[\\d,]*(?:\\.\\d+)?)\\s*(k|m|mn|bn|b|thousand|million|billion)?\\b'
  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)
  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))
  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)
  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))
  m = java.util.regex.Pattern.compile('^' + num + '\\s*([A-Z]{3})$').matcher(s)
  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))
  return null
}
def parseOptions = { String text, List options, boolean many ->
  Map byLabel = [:]
  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }
  def whole = byLabel[text.trim().toLowerCase()]
  if (whole) return [whole]
  if (!many) return null
  List keys = []
  text.split(/\s*[,;]\s*|\s+and\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }
  return keys ? keys : null
}
def parseAnswer = { String type, String text, List options ->
  String s = (text ?: '').trim()
  if (!s) return [:]
  switch (type) {
    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]
    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]
    case 'currency': return parseCurrency(s) ?: [:]
    case 'yes-no': if (s ==~ /(?i)^yes\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\b.*/) return [yn: 'no']; return [:]
    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]
    default: return [:]
  }
}
// ---- end helpers ----
