// join the pages into one text with [[Page N]] marks and a page map of character offsets
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
Map r = asMap(v('extracted'))
List texts = (r.texts instanceof List) ? (List) r.texts : []
String kind = (v('fileKind') ?: '').toString()
StringBuilder sb = new StringBuilder()
List pages = []
boolean marks = !(kind == 'docx' && texts.size() == 1)
int n = 0
for (Object t : texts) {
  n++
  String s = t == null ? '' : t.toString()
  if (marks) sb.append('[[Page ').append(n).append(']]\n')
  int start = sb.length()
  sb.append(s)
  if (!s.endsWith('\n')) sb.append('\n')
  if (marks) pages << [page: n, start: start, end: sb.length()]
}
String text = sb.toString()
int letters = text.replaceAll(/\[\[Page \d+\]\]/, '').replaceAll(/\s+/, '').length()
return [text: text, pages: pages, chars: text.length(), unreadable: letters < 20 ? 'yes' : 'no',
        status: (r.status ?: '').toString(), error: (r.error ?: r.errorMessage ?: '').toString()]
