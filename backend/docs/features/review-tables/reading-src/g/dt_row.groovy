// the row, its file and the doc text key (rowId:fileVersion)
def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }
def asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }
def str = { Object o -> o == null ? '' : o.toString().trim() }
Map rec = asMap(v('row'))
Map p = asMap(rec.properties)
String rowId = str(v('rowId'))
String tableId = str(v('tableId'))
if (!str(rec.id) || str(p.tableId) != tableId || p.deleted == true) {
  return [ok: 'no', why: 'row not found in this table']
}
String fv = str(p.fileVersion) ?: 'v0'
String kind = str(p.fileKind) ?: 'pdf'
Map file = [:]
String fs = str(p.file)
if (fs.startsWith('{')) {
  try { file = asMap(new groovy.json.JsonSlurper().parseText(fs)) } catch (Exception e) { file = [:] }
} else if (fs) {
  file = [url: fs, name: str(p.name), fileType: kind]
}
String mime = kind == 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : (kind == 'doc' ? 'application/msword' : 'application/pdf')
return [ok: 'yes', key: rowId + ':' + fv, fileVersion: fv, fileKind: kind, mime: mime,
        repoId: str(p.repositoryDocumentId) ?: 'none', file: file, wasUnreadable: p.unreadable == true ? 'yes' : 'no', name: str(p.name)]
