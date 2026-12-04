//#include lib
// Read the model's JSON answer for one call, keep what follows the column's type, and add it to what this row has read
Map llm = asMap(v('llm'))
Map batch = asMap(v('batch'))
Map acc = asMap(asMap(v('acc')))
boolean last = str(v('last')) == 'yes'
Map answers = new LinkedHashMap(asMap(acc.answers))
List failed = new ArrayList(asList(acc.failed))
int calls = ((acc.calls ?: 0) as int) + 1
Map usage = llm.inputTokens != null ? llm : asMap(llm.usage ?: asMap(llm.result).usage)
long inTok = ((acc.inTok ?: 0) as long) + ((usage.inputTokens ?: usage.input_tokens ?: usage.promptTokens ?: usage.prompt_tokens ?: 0) as long)
long outTok = ((acc.outTok ?: 0) as long) + ((usage.outputTokens ?: usage.output_tokens ?: usage.completionTokens ?: usage.completion_tokens ?: 0) as long)
String raw = str(llm.llmResponse)
Map parsed = [:]
String err = ''
try {
  String s = raw.replaceAll(/(?s)^```(?:json)?\s*/, '').replaceAll(/(?s)\s*```\s*$/, '')
  int a = s.indexOf('{'); int b = s.lastIndexOf('}')
  if (a >= 0 && b > a) s = s.substring(a, b + 1)
  parsed = asMap(new groovy.json.JsonSlurper().parseText(s))
} catch (Exception e) { err = 'not JSON: ' + e.getMessage() }
Map got = [:]
asList(parsed.answers).each { x -> Map m = asMap(x); if (str(m.columnId)) got[str(m.columnId)] = m }
List missing = []
asList(batch.columns).each { c ->
  Map col = asMap(c)
  String id = str(col.columnId)
  Map m = got[id]
  if (!m) { missing << id; return }
  String type = str(col.answerType)
  String value = str(m.value)
  String empty = str(m.emptyKind)
  if (!(empty in ['none', 'not-found', 'not-applicable'])) empty = 'none'
  boolean nr = m.needsReview == true || str(m.needsReview) == 'true'
  String reasoning = str(m.reasoning)
  if (empty != 'none') value = ''
  if (empty == 'none' && !value) empty = 'not-found'
  // a pick list never holds a value outside its options; Yes / No is Yes or No (conv.review-reading)
  if (empty == 'none' && type in ['pick-one', 'pick-many']) {
    List labels = asList(col.options).collect { str(asMap(it).label) }
    List keep = []
    (type == 'pick-many' ? value.split(/\s*[,;]\s*/) as List : [value]).each { p ->
      String hit = labels.find { it.equalsIgnoreCase(str(p)) }
      if (hit && !keep.contains(hit)) keep << hit
    }
    if (!keep) { empty = 'not-applicable'; value = ''; nr = true; reasoning = (reasoning + ' No option of the column fits what the document says.').trim() }
    else value = keep.join(', ')
  }
  if (empty == 'none' && type == 'yes-no') {
    if (value ==~ /(?i)^yes\b.*/) value = 'Yes' else if (value ==~ /(?i)^no\b.*/) value = 'No' else { empty = 'not-found'; value = ''; nr = true }
  }
  List cites = asList(m.citations).collect { ci -> Map cm = asMap(ci)
    Map o = [number: (cm.number ?: 0) as int, quote: str(cm.quote)]
    if (str(cm.clause)) o.clause = str(cm.clause)
    if (str(cm.heading)) o.heading = str(cm.heading)
    if (cm.page != null && str(cm.page) ==~ /\d+/) o.page = str(cm.page) as int
    o }
  List two = asList(m.twoAnswers).collect { ta -> Map tm = asMap(ta)
    Map o = [value: str(tm.value)]
    if (str(tm.clause)) o.clause = str(tm.clause)
    if (tm.page != null && str(tm.page) ==~ /\d+/) o.page = str(tm.page) as int
    o }.findAll { it.value }
  if (two.size() >= 2) nr = true else two = []
  answers[id] = [value: value, emptyKind: empty, needsReview: nr, reasoning: reasoning, citations: cites, twoAnswers: two]
  failed.remove(id)
}
boolean ok = parsed && missing.isEmpty()
if (!ok && last) { missing.each { if (!failed.contains(it)) failed << it } }
if (!ok && !last) { missing.each { answers.remove(it) } }
return [ok: ok ? 'yes' : 'no', err: err ?: (missing ? 'missing ' + missing.join(',') : ''),
        acc: [answers: answers, failed: failed, calls: calls, inTok: inTok, outTok: outTok]]
