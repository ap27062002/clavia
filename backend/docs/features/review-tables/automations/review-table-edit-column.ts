import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Edit Column",
    description: "Review Tables: changes a column's name, prompt, type, options, preview or mentions (legal-review-column.edit, rename): owner, Edit and Legal Admins; name unique; prompt required; pick lists keep option keys (a renamed option keeps its answers) and need one option; no mention loop; a type or option change re-derives every answer's typed keys; a type change drops filter rules that no longer fit in every view (the sort stays); answers rerun:true when the column must be read again (prompt, type or option set changed) and then starts a rerun-column reading of every row, verified answers too, with LB | Review Table Reading Start 6b11582775f0d76534d0b99d. Live event.",
    settings: {
      enableNodeLevelLogging: true,
      enableRunLogging: true,
      enableVariableLogging: true,
      route: {
        default: false,
        tierName: "global",
      },
    },
    trigger: callable({
      result: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
            title: "NOT_ALLOWED|NOT_FOUND|BAD_INPUT|TOO_MANY|CONFLICT|FAILED",
          },
          message: {
            type: "string",
          },
          column: {
            type: "object",
            additionalProperties: true,
          },
          rerun: {
            type: "boolean",
          },
          reading: {
            type: "object",
            additionalProperties: true,
          },
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
          patch: {
            type: "object",
            additionalProperties: true,
            title: "Partial ReviewColumn: name, prompt, answerType, options, preview, mentionedColumns",
          },
          alsoVerified: {
            type: "boolean",
            title: "re-read verified and edited answers too (default true: r.reread-the-verified-answers-too)",
          },
          readRows: {
            type: "array",
            items: {
              type: "string",
            },
            title: "a preview column's previewed rows, read again on Preview again (preview-again.r.preview-reads-the-same-5-again)",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Who the caller is on this table (LB | Review Table Access)
    const whoTheCallerIs = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the table
    const readTheTable = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the columns
    const readTheColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the column's answers (typed keys follow a type change)
    const readTheColumnS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        eq("properties_columnId", `=IF(ISBLANK(${t.columnId}), "-", ${t.columnId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.answer_key",
        "properties.value",
        "properties.emptyKind",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read every view of the table
    const readEveryViewOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_view",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.filters",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the change
    const checkTheChange = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ok: {
            type: "boolean",
          },
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          column: {
            type: "object",
            additionalProperties: true,
          },
          colUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          ansUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          viewUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rerun: {
            type: "boolean",
          },
          previewAgain: {
            type: "boolean",
          },
          readRows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          alsoVerified: {
            type: "boolean",
          },
          any: {
            type: "boolean",
          },
          rows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          gate: {
            type: "object",
            additionalProperties: true,
          },
          callerId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          columnId: {
            type: "string",
          },
          patch: {
            type: "object",
            additionalProperties: true,
          },
          alsoVerified: {
            type: "boolean",
          },
          readRows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          answers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          views: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- typed keys of an answer: a port of app/src/data/reviewTable/parseAnswer.ts (keep the two the same) ----\nMap PA_MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\nList PA_MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']\ndef paUtc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setLenient(true); c.clear(); c.set(y, m, d)\n  long t = c.getTimeInMillis()\n  c.setTimeInMillis(t)\n  return c.get(Calendar.DAY_OF_MONTH) == d ? t : null // 31 Feb is not a date\n}\ndef paMonth = { String name -> String n = name.toLowerCase(); PA_MONTHS.containsKey(n) ? PA_MONTHS[n] : (n.length() >= 3 ? PA_MONTHS[n.substring(0, 3)] : null) }\ndef parseDate = { String text ->\n  String s = (text ?: '').trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(2)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(1)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return paUtc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return paUtc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef formatDate = { long ms -> def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setTimeInMillis(ms); \"${c.get(Calendar.DAY_OF_MONTH)} ${PA_MONTH_SHORT[c.get(Calendar.MONTH)]} ${c.get(Calendar.YEAR)}\".toString() }\nList PA_UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7], [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef paToNumber = { String s -> try { def d = new BigDecimal(s.replace(',', '')); return d } catch (Exception e) { return null } }\ndef paNum = { BigDecimal d -> d == null ? null : (d.scale() <= 0 || d.stripTrailingZeros().scale() <= 0 ? (Object) d.longValue() : (Object) d.doubleValue()) }\ndef parseNumber = { String text ->\n  def m = ((text ?: '') =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  BigDecimal n = paToNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return paNum(n)\n  for (u in PA_UNIT_DAYS) if (unit ==~ u[0]) return paNum(n * u[1])\n  String first = unit.split(' ')[0]\n  for (u in PA_UNIT_DAYS) if (first ==~ u[0]) return paNum(n * u[1])\n  return paNum(n)\n}\nMap PA_SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\nMap PA_SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef paAmount = { String cur, String n, String scale ->\n  BigDecimal bv = paToNumber(n)\n  if (bv == null) return null\n  if (scale) bv = bv * new BigDecimal(PA_SCALE[scale.toLowerCase()].toString())\n  return [cur: cur, amt: paNum(bv)]\n}\ndef parseCurrency = { String text ->\n  String s = (text ?: '').trim()\n  String num = /(\\d[\\d,]*(?:\\.\\d+)?)\\s*(k|m|mn|bn|b|thousand|million|billion)?\\b/\n  def m = java.util.regex.Pattern.compile('^([A-Z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt() && (m.group(1) ==~ /^[A-Z]{3}$/)) return paAmount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt()) return paAmount(PA_SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.matches()) return paAmount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  (options ?: []).each { o -> if (o instanceof Map && o.label != null) byLabel[o.label.toString().trim().toLowerCase()] = o.key?.toString() }\n  def whole = byLabel[(text ?: '').trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  for (part in (text ?: '').split(/\\s*[,;]\\s*|\\s+and\\s+/)) { def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no':\n      if (s ==~ /(?is)^yes\\b.*/) return [yn: 'yes']\n      if (s ==~ /(?is)^no\\b.*/) return [yn: 'no']\n      return [:]\n    case 'pick-one':\n    case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n\n// ---- answers: the cell letter, the answer as the browser reads it (CellAnswer), and a snapshot for Undo ----\ndef letterOf = { Map a ->\n  if (a == null) return '.'\n  if (isOn(a.hasWaiting)) return 'W'\n  if (str(a.reviewState) == 'verified') return 'V'\n  if (str(a.reviewState) == 'flagged') return 'F'\n  if (isOn(a.needsReview)) return 'N'\n  if (str(a.emptyKind) == 'not-found') return 'n'\n  if (str(a.emptyKind) == 'not-applicable') return 'x'\n  return 'A'\n}\nList ANSWER_FIELDS = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId', 'updatedAt']\nList TYPED_KEYS = ['num', 'date', 'cur', 'amt', 'opts', 'yn']\nList DETAIL_FIELDS = ['reasoning', 'citations', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome', 'verifiedBy', 'verifiedOn', 'flaggedBy']\ndef cellOut = { Map a ->\n  if (a == null) return null\n  Map o = [rowId: str(a.rowId), columnId: str(a.columnId), value: a.value == null ? '' : a.value.toString(), emptyKind: str(a.emptyKind) ?: 'none',\n           reviewState: str(a.reviewState) ?: 'not-yet-verified', needsReview: isOn(a.needsReview), editedByHand: isOn(a.editedByHand),\n           hasWaiting: isOn(a.hasWaiting), hasTwo: isOn(a.hasTwo), updatedAt: numOr(a.updatedAt, 0L)]\n  TYPED_KEYS.each { k -> if (a[k] != null && a[k] != '' && !(a[k] instanceof Collection && ((Collection) a[k]).isEmpty())) o[k] = a[k] }\n  o\n}\n// the fields of a stored answer / detail that an Undo puts back exactly (absent = unset)\ndef snapAnswer = { Map a -> a == null ? null : ANSWER_FIELDS.collectEntries { k -> [k, a[k]] }.findAll { k, x -> x != null } }\ndef snapDetail = { Map d -> d == null ? [:] : DETAIL_FIELDS.collectEntries { k -> [k, d[k]] }.findAll { k, x -> x != null } }\n// update fields that make a stored record hold exactly these values (others in the list unset)\ndef exactFields = { List names, Map vals -> names.collect { k -> (vals != null && vals[k] != null) ? setF(k, vals[k]) : unsetF(k) } }\n// a whole answer upsert by key (answer_key is the primary key, so the record id is the key)\ndef answerUpsert = { String key, Map row, Map col, Map vals -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id))] + exactFields(ANSWER_FIELDS, vals)] }\ndef detailUpsert = { String key, Map row, Map col, List fields -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id)), setF('updatedAt', now)] + fields] }\n// row.cs.<col> by path (spike rule 1): '.' = Not run, so the key goes\ndef csField = { String colId, String letter -> letter == '.' ? [fieldName: 'properties.cs.' + colId, actionType: 'UNSET', setValue: ''] : [fieldName: 'properties.cs.' + colId, actionType: 'SET', setValue: letter] }\ndef rowCs = { String rowId, Map letters -> [id: rowId, updateFields: letters.collect { c, l -> csField(c.toString(), l.toString()) } + [setF('updatedAt', now)]] }\n// what Undo puts back on one cell: the listed answer and detail fields as they were (null = was not set), and the letter\ndef undoCellOf = { String key, String rowId, String colId, Map oldA, Map oldD, String letter, List aFields, List dFields ->\n  [key: key, rowId: rowId, columnId: colId, existed: oldA != null,\n   a: aFields.collectEntries { k -> [k, oldA == null ? null : oldA[k]] }, d: dFields.collectEntries { k -> [k, oldD == null ? null : oldD[k]] }, letter: letter ?: '.']\n}\n// path update fields from a {field: value|null} map (null unsets)\ndef pathFields = { Map m -> m.collect { k, x -> x == null ? unsetF(k.toString()) : setF(k.toString(), x) } }\n// ---- end of answers part ----\n\n// ---- columns: names, options and the shape the browser reads (ReviewColumn) ----\nList COLOURS = ['grey', 'blue', 'green', 'amber', 'red', 'purple', 'teal', 'sky', 'rose', 'olive', 'brown', 'slate']\nList TYPES = ['free-text', 'pick-one', 'pick-many', 'yes-no', 'date', 'number', 'currency']\n// names compare without capitals, without spaces at either end and with doubled spaces inside taken as one\ndef normName = { Object n -> str(n).toLowerCase().replaceAll(/\\s+/, ' ') }\nList QUESTION_WORDS = ['what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'is', 'are', 'was', 'were', 'does', 'do', 'did', 'can', 'could', 'should', 'would', 'will',\n  'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'this', 'that', 'there', 'any', 'it', 'its', 'be', 'has', 'have', 'had', 'by', 'with', 'under', 'agreement', 'document', 'contract', 'not', 'no']\n// r.a-blank-name-is-made-from-the-prompt: up to three words with the question words left out, or Untitled column\ndef nameFromPrompt = { String prompt ->\n  List w = prompt.replaceAll(/@\\S+/, ' ').replaceAll(/[^A-Za-z0-9\\- ]/, ' ').split(/\\s+/).findAll { it && !(it.toLowerCase() in QUESTION_WORDS) }\n  if (!w) return 'Untitled column'\n  String n = w.take(3).join(' ')\n  return n.substring(0, 1).toUpperCase() + n.substring(1)\n}\n// options of a pick list: each has a key (never changes), a label and one of the 12 colours, in turn\ndef cleanOptions = { Object raw, List keep ->\n  List out = []; Set labels = [] as Set; Set keys = (keep ?: []).collect { str(asMap(it).key) } as Set\n  int n = 0\n  for (Object o in asList(raw)) {\n    Map m = asMap(o); String label = str(m.label)\n    if (!label || labels.contains(label.toLowerCase())) continue // an option typed a second time is ignored\n    labels << label.toLowerCase()\n    String key = str(m.key)\n    if (!key) { int i = 1; while (keys.contains('o' + i)) i++; key = 'o' + i }\n    keys << key\n    String colour = str(m.colour) in COLOURS ? str(m.colour) : COLOURS[n % 12]\n    out << [key: key, label: label, colour: colour]; n++\n  }\n  out\n}\ndef colOut = { Map c -> [id: str(c.id), name: str(c.name), prompt: c.prompt == null ? '' : c.prompt.toString(), answerType: str(c.answerType) ?: 'free-text', options: asList(c.options),\n  position: c.position instanceof Number ? c.position : numOr(c.position, 0L), preview: isOn(c.preview), mentionedColumns: idsIn(c.mentionedColumns), madeBy: str(c.madeBy) ?: 'person',\n  fromTemplateId: str(c.fromTemplateId) ?: null].findAll { k, x -> x != null } }\n// c.may-mention: no column may mention itself or a column that mentions it, directly or through others\ndef mentionLoop = { String selfId, List mentions, Map byId ->\n  Set seen = [] as Set; List todo = new ArrayList(mentions)\n  while (todo) { String c = todo.remove(0); if (c == selfId) return true; if (seen.contains(c)) continue; seen << c; todo.addAll(idsIn(asMap(byId[c]).mentionedColumns)) }\n  return false\n}\n// ---- end of columns part ----\n\n// ---- LB | Review Table Edit Column (legal-review-column.edit, rename) ----\nif (who) return who\nString colId = str(v('columnId'))\nMap patch = asMap(v('patch'))\nif (!colId) return fail('BAD_INPUT', 'Say which column.')\nList all = recsOf(v('cols')).findAll { !isOn(it.deleted) }\nMap col = all.find { it.id == colId }\n// r.two-people-change-columns-at-once-the-later-wins: a change for a removed column is refused\nif (col == null) return fail('NOT_FOUND', 'This column is no longer in the table.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins change columns.')\nif (!patch) return fail('BAD_INPUT', 'Say what to change.')\nMap byId = all.collectEntries { [(it.id): it] }\nMap nc = [:] + col\nList f = []\nif (patch.containsKey('name')) {\n  String n = str(patch.name).replaceAll(/\\s+/, ' ')\n  if (!n) return fail('BAD_INPUT', 'A column needs a name.')\n  if (all.any { it.id != colId && normName(it.name) == normName(n) }) return fail('CONFLICT', n + ' is already a column in this table. Give this one another name.')\n  nc.name = n\n}\nif (patch.containsKey('prompt')) {\n  String p = patch.prompt == null ? '' : patch.prompt.toString().trim()\n  if (!p) return fail('BAD_INPUT', 'A column needs a prompt.') // r.empty-prompt-keeps-focus-pick-list\n  nc.prompt = p\n}\nif (patch.containsKey('answerType')) {\n  if (!(str(patch.answerType) in TYPES)) return fail('BAD_INPUT', 'That answer type is not one of the seven.')\n  nc.answerType = str(patch.answerType)\n}\nString type = str(nc.answerType) ?: 'free-text'\nif (type in ['pick-one', 'pick-many']) {\n  // a renamed option keeps its key, so its answers stay on it (r.a-renamed-option-keeps-its-answers)\n  nc.options = patch.containsKey('options') ? cleanOptions(patch.options, asList(col.options)) : asList(col.options)\n  if (!nc.options) return fail('BAD_INPUT', 'Add at least one option for a pick list.')\n} else nc.options = []\nif (patch.containsKey('mentionedColumns')) {\n  List m = idsIn(patch.mentionedColumns)\n  if (m.any { !byId.containsKey(it) }) return fail('BAD_INPUT', 'A column can only use columns of this table.')\n  if (mentionLoop(colId, m, byId)) return fail('BAD_INPUT', 'A column can’t use itself, or a column that uses it.')\n  nc.mentionedColumns = m\n}\nif (patch.containsKey('preview')) nc.preview = isOn(patch.preview)\nif (patch.containsKey('madeBy') && str(patch.madeBy) in ['person', 'clavia']) nc.madeBy = str(patch.madeBy)\nboolean typeChanged = type != (str(col.answerType) ?: 'free-text')\nboolean optsChanged = asList(nc.options).collect { [asMap(it).key, asMap(it).label] } != asList(col.options).collect { [asMap(it).key, asMap(it).label] }\nboolean promptChanged = str(nc.prompt) != str(col.prompt)\nboolean optionSetChanged = asList(nc.options).collect { str(asMap(it).key) }.toSet() != asList(col.options).collect { str(asMap(it).key) }.toSet()\n// r.cancel-save-re-run-prompt-type: a prompt, type or option change re-runs the column; a name or colour change does not\nboolean rerun = !isOn(nc.preview) && (promptChanged || typeChanged || optionSetChanged)\n// preview-again.r.preview-reads-the-same-5-again: a preview column whose prompt, type or options change reads its previewed rows again\nList readRows = (idsIn(v('readRows')) ?: idsIn(patch.readRows)).take(5)\nboolean previewAgain = isOn(nc.preview) && (promptChanged || typeChanged || optionSetChanged) && !readRows.isEmpty()\n// edit.r.reread-the-verified-answers-too: on unless the caller says no\nObject av = (v('alsoVerified') == null || str(v('alsoVerified')) == '') ? patch.alsoVerified : v('alsoVerified')\nboolean alsoVerified = (av == null || str(av) == '') ? true : isOn(av)\n['name', 'prompt', 'answerType', 'options', 'preview', 'mentionedColumns', 'madeBy'].each { k -> if (nc[k] != col[k]) f << setF(k, nc[k]) }\nif (!f) return [ok: true, column: colOut(nc), colUpserts: [], ansUpserts: [], viewUpserts: [], rerun: false, previewAgain: false, readRows: [], alsoVerified: alsoVerified, any: false, rows: [], cols: [colId]]\nf << setF('updatedAt', now)\n// the typed keys follow the new type or options (the words stay until the re-run reads them again)\nList ansUp = []\nif (typeChanged || optsChanged) {\n  for (Map a in recsOf(v('answers'))) {\n    Map tk = (str(a.emptyKind) ?: 'none') == 'none' ? parseAnswer(type, (a.value ?: '').toString(), asList(nc.options)) : [:]\n    ansUp << [id: str(a.answer_key) ?: a.id, updateFields: TYPED_KEYS.collect { k -> tk[k] != null ? setF(k, tk[k]) : unsetF(k) }]\n  }\n}\n// legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit\nList viewUp = []\nif (typeChanged) {\n  Map KIND = ['free-text': 'text', 'pick-one': 'pick', 'pick-many': 'pick', 'yes-no': 'pick', 'date': 'date', 'number': 'number', 'currency': 'number']\n  Map CONDS = [text: ['contains', 'does-not-contain', 'is-empty', 'is-not-empty'], pick: ['is', 'is-not', 'is-empty', 'is-not-empty'],\n               date: ['is-before', 'is-after', 'is-empty', 'is-not-empty'], number: ['more-than', 'less-than', 'equals', 'is-empty', 'is-not-empty']]\n  List ok = CONDS[KIND[type]]\n  boolean oldKindSame = KIND[type] == KIND[str(col.answerType) ?: 'free-text']\n  def fits = { Object r -> Map m = asMap(r); Map fl = asMap(m.field); !(str(fl.kind) == 'column' && str(fl.columnId) == colId) || (str(m.condition) in ok && (oldKindSame || str(m.condition) in ['is-empty', 'is-not-empty'])) }\n  for (Map vw in recsOf(v('views'))) {\n    Map fs = asMap(vw.filters)\n    List items = asList(fs.items)\n    List kept = items.collect { Object it -> Map gr = asMap(it); gr.containsKey('rules') ? (gr + [rules: asList(gr.rules).findAll { fits(it) }]) : gr }\n      .findAll { Object it -> Map gr = asMap(it); gr.containsKey('rules') ? !asList(gr.rules).isEmpty() : fits(gr) }\n      .collect { Object it -> Map gr = asMap(it); (gr.containsKey('rules') && asList(gr.rules).size() == 1) ? asList(gr.rules)[0] : gr }\n    if (kept != items) viewUp << [id: vw.id, updateFields: [setF('filters', [join: str(fs.join) ?: 'and', items: kept]), setF('updatedAt', now)]]\n  }\n}\nreturn [ok: true, column: colOut(nc), colUpserts: [[id: colId, updateFields: f]], ansUpserts: ansUp, viewUpserts: viewUp, rerun: rerun, previewAgain: previewAgain, readRows: readRows, alsoVerified: alsoVerified, any: true, rows: [], cols: [colId]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        columnId: t.columnId,
        patch: t.patch,
        alsoVerified: t.alsoVerified,
        readRows: t.readRows.map((v) => v),
        cols: readTheColumns.objects.map((v) => v),
        answers: readTheColumnS.objects.map((v) => v),
        views: readEveryViewOf.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheChange.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheChange.result.reason,
        message: checkTheChange.result.message,
      };
    }
    // Save the column
    for (const saveTheColumn of each(checkTheChange.result.colUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_column",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveTheColumn.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // Typed keys of its answers
    for (const typedKeysOfIt of each(checkTheChange.result.ansUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: typedKeysOfIt.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // Drop filter rules that no longer fit
    for (const dropFilterRulesThat of each(checkTheChange.result.viewUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_view",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: dropFilterRulesThat.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // Condition
    if (and(
      eq(checkTheChange.result.any, true),
    )) {
      // Last updated
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_table",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: [
          {
            id: t.tableId,
            updateFields: [
              {
                fieldName: "properties.lastUpdated",
                actionType: "SET",
                setValue: RUN.currentTime,
              },
            ],
          },
        ],
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Tell open tables (live event)
      op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            tableId: {
              type: "string",
            },
            rows: {
              type: "array",
              items: {
                type: "string",
              },
            },
            cols: {
              type: "array",
              items: {
                type: "string",
              },
            },
            kind: {
              type: "string",
            },
          },
          required: [],
        },
        topicName: `legal_review_table_${t.tableId}`,
        applicationId: "app-7d0745e1e831",
        parameters: {
          tableId: t.tableId,
          rows: checkTheChange.result.rows.map((v) => v),
          cols: checkTheChange.result.cols.map((v) => v),
          kind: "columns",
        },
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Read the column again for every row; verified and edited answers too unless the caller said no (r.cancel-save-re-run-prompt-type, r.reread-the-verified-answers-too)
    if (and(
      eq(checkTheChange.result.rerun, true),
    )) {
      // Reading Start (rerun-column)
      const readingStartRerunColumn = op("callables", "callables_call_automation", {
        automationId: "6b11582775f0d76534d0b99d",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          kind: "rerun-column",
          columnIds: [
            t.columnId,
          ],
          alsoVerified: checkTheChange.result.alsoVerified,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        success: true,
        column: checkTheChange.result.column,
        rerun: true,
        reading: readingStartRerunColumn.reading,
      };
    }
    // Preview again: the same rows read again (preview-again.r.preview-reads-the-same-5-again)
    if (and(
      eq(checkTheChange.result.previewAgain, true),
    )) {
      // Reading Start (preview-again)
      const readingStartPreviewAgain = op("callables", "callables_call_automation", {
        automationId: "6b11582775f0d76534d0b99d",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          kind: "preview-again",
          columnIds: [
            t.columnId,
          ],
          rowIds: checkTheChange.result.readRows.map((v) => v),
          alsoVerified: true,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        success: true,
        column: checkTheChange.result.column,
        rerun: false,
        reading: readingStartPreviewAgain.reading,
      };
    }
    // Callable
    return {
      success: true,
      column: checkTheChange.result.column,
      rerun: checkTheChange.result.rerun,
    };
  },
);
