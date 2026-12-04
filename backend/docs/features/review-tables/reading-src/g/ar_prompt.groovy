//#include lib
// The model's message for one call: the table's instructions, the whole document, the mentioned answers, the columns
Map batch = asMap(v('batch'))
List cols = asList(batch.columns)
String text = str(v('docText'))
String docName = str(v('docName'))
List instr = recs(v('instr')).sort { (it.number ?: 0) as int }
Map names = asMap(v('names'))
Map acc = asMap(asMap(v('acc')).answers)
Map existing = [:]
recs(v('ans0')).each { a -> existing[str(a.columnId)] = a }
def shown = { Map a ->
  if (!a) return null
  if (a.emptyKind == 'not-found') return 'Not found'
  if (a.emptyKind == 'not-applicable') return 'Not applicable'
  return str(a.value) ?: null
}
Map mentioned = [:]
cols.each { c ->
  asList(asMap(c).mentions).each { m ->
    String id = str(m)
    def val = acc.containsKey(id) ? shown(asMap(acc[id])) : shown(existing[id])
    String nm = str(names[id]) ?: id
    mentioned[nm] = val ?: 'Not read yet'
  }
}
// a very long file is cut at 600,000 characters (about 150,000 tokens); the cut is said to the model
int MAX = 600000
boolean cut = text.length() > MAX
String body = cut ? text.substring(0, MAX) + '\n[[The rest of the document was cut: it is too long to read in one call.]]' : text
StringBuilder sb = new StringBuilder()
sb.append('TABLE INSTRUCTIONS:\n')
if (instr) { instr.eachWithIndex { it, i -> sb.append(i + 1).append('. ').append(str(it.rule)).append('\n') } } else { sb.append('(none)\n') }
sb.append('\nDOCUMENT: ').append(docName).append('\n').append(body).append('\n')
sb.append('\nANSWERS ALREADY ON THIS ROW:\n').append(mentioned ? groovy.json.JsonOutput.toJson(mentioned) : '(none)').append('\n')
sb.append('\nCOLUMNS:\n')
sb.append(groovy.json.JsonOutput.toJson(cols.collect { c -> Map cm = asMap(c)
  Map o = [columnId: cm.columnId, name: cm.name, prompt: cm.prompt, answerType: cm.answerType]
  if (cm.answerType in ['pick-one', 'pick-many']) o.options = asList(cm.options).collect { str(asMap(it).label) }
  o }))
return [message: [[role: 'user', content: [[type: 'text', text: sb.toString()]]]], chars: sb.length(), cut: cut ? 'yes' : 'no',
        columnIds: cols.collect { str(asMap(it).columnId) }, instructions: instr.size()]
