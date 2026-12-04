import { automation, callable, op, RUN, TRIGGER, and, breakIf, each, eq, gt, range } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Edit Answer",
    description: "Review Tables: a person who may review the row edits one answer (legal-review-answer.edit). Checks the value for the column type, saves it Verified by the person, edited by hand, flag and Needs review gone, two answers and a waiting reading settled, Clavia's reading kept; guarded write; one History line (edited); 10 s Undo token; live event.",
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
          answer: {
            type: "object",
            additionalProperties: true,
          },
          undoToken: {
            type: "string",
          },
          undoRef: {
            type: "string",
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
          rowId: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
          value: {
            type: "string",
            title: "the new answer as typed",
          },
          emptyKind: {
            type: "string",
            title: "not-found | not-applicable instead of a value",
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
    // Read the row
    const readTheRow = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.rowId}), "-", ${t.rowId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.tableId",
        "properties.deleted",
        "properties.assigneeId",
        "properties.unreadable",
        "properties.cs",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the column
    const readTheColumn = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.columnId}), "-", ${t.columnId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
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
    // Read the answer
    const readTheAnswer = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_answer_key", `${t.rowId}:${t.columnId}`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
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
    // Read the answer detail
    const readTheAnswerDetail = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_answer_key", `${t.rowId}:${t.columnId}`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_detail",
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
    // Check the edit and work out the new answer
    const checkTheEditAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          unchanged: {
            type: "boolean",
          },
          exists: {
            type: "boolean",
          },
          oldAt: {
            type: "number",
          },
          key: {
            type: "string",
          },
          ansFields: {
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
          detailUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          events: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          undos: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          undoToken: {
            type: "string",
          },
          undoRef: {
            type: "string",
          },
          answer: {
            type: "object",
            additionalProperties: true,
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
          rowId: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
          value: {
            type: "string",
          },
          emptyKind: {
            type: "string",
          },
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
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
          details: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, for the signed-in caller (__RUN__ userId)\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- typed keys of an answer: a port of app/src/data/reviewTable/parseAnswer.ts (keep the two the same) ----\nMap PA_MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\nList PA_MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']\ndef paUtc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setLenient(true); c.clear(); c.set(y, m, d)\n  long t = c.getTimeInMillis()\n  c.setTimeInMillis(t)\n  return c.get(Calendar.DAY_OF_MONTH) == d ? t : null // 31 Feb is not a date\n}\ndef paMonth = { String name -> String n = name.toLowerCase(); PA_MONTHS.containsKey(n) ? PA_MONTHS[n] : (n.length() >= 3 ? PA_MONTHS[n.substring(0, 3)] : null) }\ndef parseDate = { String text ->\n  String s = (text ?: '').trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(2)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(1)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return paUtc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return paUtc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef formatDate = { long ms -> def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setTimeInMillis(ms); \"${c.get(Calendar.DAY_OF_MONTH)} ${PA_MONTH_SHORT[c.get(Calendar.MONTH)]} ${c.get(Calendar.YEAR)}\".toString() }\nList PA_UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7], [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef paToNumber = { String s -> try { def d = new BigDecimal(s.replace(',', '')); return d } catch (Exception e) { return null } }\ndef paNum = { BigDecimal d -> d == null ? null : (d.scale() <= 0 || d.stripTrailingZeros().scale() <= 0 ? (Object) d.longValue() : (Object) d.doubleValue()) }\ndef parseNumber = { String text ->\n  def m = ((text ?: '') =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  BigDecimal n = paToNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return paNum(n)\n  for (u in PA_UNIT_DAYS) if (unit ==~ u[0]) return paNum(n * u[1])\n  String first = unit.split(' ')[0]\n  for (u in PA_UNIT_DAYS) if (first ==~ u[0]) return paNum(n * u[1])\n  return paNum(n)\n}\nMap PA_SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\nMap PA_SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef paAmount = { String cur, String n, String scale ->\n  BigDecimal bv = paToNumber(n)\n  if (bv == null) return null\n  if (scale) bv = bv * new BigDecimal(PA_SCALE[scale.toLowerCase()].toString())\n  return [cur: cur, amt: paNum(bv)]\n}\ndef parseCurrency = { String text ->\n  String s = (text ?: '').trim()\n  String num = /(\\d[\\d,]*(?:\\.\\d+)?)\\s*(k|m|mn|bn|b|thousand|million|billion)?\\b/\n  def m = java.util.regex.Pattern.compile('^([A-Z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt() && (m.group(1) ==~ /^[A-Z]{3}$/)) return paAmount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt()) return paAmount(PA_SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.matches()) return paAmount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  (options ?: []).each { o -> if (o instanceof Map && o.label != null) byLabel[o.label.toString().trim().toLowerCase()] = o.key?.toString() }\n  def whole = byLabel[(text ?: '').trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  for (part in (text ?: '').split(/\\s*[,;]\\s*|\\s+and\\s+/)) { def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no':\n      if (s ==~ /(?is)^yes\\b.*/) return [yn: 'yes']\n      if (s ==~ /(?is)^no\\b.*/) return [yn: 'no']\n      return [:]\n    case 'pick-one':\n    case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n\n// ---- answers: the cell letter, the answer as the browser reads it (CellAnswer), and a snapshot for Undo ----\ndef letterOf = { Map a ->\n  if (a == null) return '.'\n  if (isOn(a.hasWaiting)) return 'W'\n  if (str(a.reviewState) == 'verified') return 'V'\n  if (str(a.reviewState) == 'flagged') return 'F'\n  if (isOn(a.needsReview)) return 'N'\n  if (str(a.emptyKind) == 'not-found') return 'n'\n  if (str(a.emptyKind) == 'not-applicable') return 'x'\n  return 'A'\n}\nList ANSWER_FIELDS = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId', 'updatedAt']\nList TYPED_KEYS = ['num', 'date', 'cur', 'amt', 'opts', 'yn']\nList DETAIL_FIELDS = ['reasoning', 'citations', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome', 'verifiedBy', 'verifiedOn', 'flaggedBy']\ndef cellOut = { Map a ->\n  if (a == null) return null\n  Map o = [rowId: str(a.rowId), columnId: str(a.columnId), value: a.value == null ? '' : a.value.toString(), emptyKind: str(a.emptyKind) ?: 'none',\n           reviewState: str(a.reviewState) ?: 'not-yet-verified', needsReview: isOn(a.needsReview), editedByHand: isOn(a.editedByHand),\n           hasWaiting: isOn(a.hasWaiting), hasTwo: isOn(a.hasTwo), updatedAt: numOr(a.updatedAt, 0L)]\n  TYPED_KEYS.each { k -> if (a[k] != null && a[k] != '' && !(a[k] instanceof Collection && ((Collection) a[k]).isEmpty())) o[k] = a[k] }\n  o\n}\n// the fields of a stored answer / detail that an Undo puts back exactly (absent = unset)\ndef snapAnswer = { Map a -> a == null ? null : ANSWER_FIELDS.collectEntries { k -> [k, a[k]] }.findAll { k, x -> x != null } }\ndef snapDetail = { Map d -> d == null ? [:] : DETAIL_FIELDS.collectEntries { k -> [k, d[k]] }.findAll { k, x -> x != null } }\n// update fields that make a stored record hold exactly these values (others in the list unset)\ndef exactFields = { List names, Map vals -> names.collect { k -> (vals != null && vals[k] != null) ? setF(k, vals[k]) : unsetF(k) } }\n// a whole answer upsert by key (answer_key is the primary key, so the record id is the key)\ndef answerUpsert = { String key, Map row, Map col, Map vals -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id))] + exactFields(ANSWER_FIELDS, vals)] }\ndef detailUpsert = { String key, Map row, Map col, List fields -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id)), setF('updatedAt', now)] + fields] }\n// row.cs.<col> by path (spike rule 1): '.' = Not run, so the key goes\ndef csField = { String colId, String letter -> letter == '.' ? [fieldName: 'properties.cs.' + colId, actionType: 'UNSET', setValue: ''] : [fieldName: 'properties.cs.' + colId, actionType: 'SET', setValue: letter] }\ndef rowCs = { String rowId, Map letters -> [id: rowId, updateFields: letters.collect { c, l -> csField(c.toString(), l.toString()) } + [setF('updatedAt', now)]] }\n// ---- end of answers part ----\n\n// ---- LB | Review Table Edit Answer (legal-review-answer.edit) ----\nif (who) return who\nString rowId = str(v('rowId')), colId = str(v('columnId'))\nMap row = recsOf(v('rows')).find { it.id == rowId && str(it.tableId) == str(table.id) && !isOn(it.deleted) }\nMap col = recsOf(v('cols')).find { it.id == colId && str(it.tableId) == str(table.id) && !isOn(it.deleted) }\nif (!rowId || !colId) return fail('BAD_INPUT', 'Say which answer to change.')\nif (row == null || col == null) return fail('NOT_FOUND', 'This answer is no longer in the table.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayReviewRow(row)) return fail('NOT_ALLOWED', role == 'review' ? 'You can only change answers on rows assigned to you.' : 'You can’t change answers in this table.')\nif (isOn(row.unreadable)) return fail('BAD_INPUT', 'An unreadable document has no answers to change.')\nString key = akey(rowId, colId)\nMap old = recsOf(v('answers')).find { str(it.answer_key) == key || it.id == key }\nMap oldDetail = recsOf(v('details')).find { str(it.answer_key) == key || it.id == key }\nString type = str(col.answerType) ?: 'free-text'\nList options = asList(col.options)\nString emptyKind = str(v('emptyKind'))\nString text = v('value') == null ? '' : v('value').toString().trim()\nMap typed = [:]\nString shown = ''\nif (emptyKind && emptyKind != 'none') {\n  if (!(emptyKind in ['not-found', 'not-applicable'])) return fail('BAD_INPUT', 'An empty answer is Not found or Not applicable.')\n} else {\n  emptyKind = 'none'\n  // r.empty-unchanged-input-changes-nothing\n  if (!text) return [ok: true, unchanged: true, answer: cellOut(old)]\n  if (type == 'date') {\n    def d = parseDate(text)\n    if (d == null) return fail('BAD_INPUT', 'Enter a real date, for example 30 Jun 2027.')\n    typed = [date: d]; shown = formatDate(d as long)\n  } else if (type == 'number') {\n    def n = parseNumber(text)\n    if (n == null) return fail('BAD_INPUT', 'Enter a number, for example 60 days.')\n    typed = [num: n]; shown = text\n  } else if (type == 'currency') {\n    // a bare number has no currency; an amount with a currency or a rule in words is saved\n    if (text ==~ /^\\s*-?\\d[\\d,]*(\\.\\d+)?\\s*$/) return fail('BAD_INPUT', 'Add the currency, for example USD 250,000.')\n    typed = parseCurrency(text) ?: [:]; shown = text\n  } else if (type == 'yes-no') {\n    if (!(text ==~ /(?i)^(yes|no)$/)) return fail('BAD_INPUT', 'Answer Yes or No.')\n    shown = text.toLowerCase() == 'yes' ? 'Yes' : 'No'; typed = [yn: shown.toLowerCase()]\n  } else if (type in ['pick-one', 'pick-many']) {\n    def o = parseOptions(text, options, type == 'pick-many')\n    if (!o) return fail('BAD_INPUT', 'Pick one of the column’s options.')\n    if (type == 'pick-one' && o.size() != 1) return fail('BAD_INPUT', 'Pick one option.')\n    typed = [opts: o]\n    Map labelOf = options.collectEntries { [(str(asMap(it).key)): str(asMap(it).label)] }\n    shown = o.collect { labelOf[it] }.join(', ')\n  } else { shown = text }\n}\n// the same answer it already held changes nothing\nif (old != null && str(old.emptyKind ?: 'none') == emptyKind && (emptyKind != 'none' || (old.value ?: '').toString() == shown)) return [ok: true, unchanged: true, answer: cellOut(old)]\n// r.saving-changed-answer-new-answer-replaces: Verified by the person today, flag and Needs review gone, edited by hand,\n// two answers and a waiting reading settled (r.an-edit-while-choices-wait), Clavia's last reading kept\nMap nv = (snapAnswer(old) ?: [:]).findAll { k, x -> !(k in TYPED_KEYS) }\nnv.value = emptyKind == 'none' ? shown : ''\nnv.emptyKind = emptyKind\nnv.reviewState = 'verified'\nnv.needsReview = false\nnv.editedByHand = true\nnv.hasWaiting = false\nnv.hasTwo = false\nnv.updatedAt = now\ntyped.each { k, x -> nv[k] = x }\nnv.rowId = rowId; nv.columnId = colId\nList detailFields = [setF('verifiedBy', me), setF('verifiedOn', now), unsetF('flaggedBy'), unsetF('twoAnswers'), unsetF('waitingReading')]\nMap od = asMap(oldDetail)\nString claviaRead = ''\nif (od.claviasReading != null) claviaRead = str(asMap(od.claviasReading).value)\nelse if (old != null && !isOn(old.editedByHand)) {\n  // the first edit keeps what Clavia had read as its reading\n  claviaRead = str(old.emptyKind) in ['not-found', 'not-applicable'] ? str(old.emptyKind) : (old.value ?: '').toString()\n  detailFields << setF('claviasReading', [value: claviaRead, reasoning: od.reasoning ?: '', citations: od.citations ?: []])\n}\nif (od.rerunOutcome != null && od.waitingReading != null) detailFields << unsetF('rerunOutcome')\n// the shape LB | Review Table Undo reads (existed, a, d): without existed an Undo took the cell for one that had no answer and deleted it\nMap undoCell = [key: key, rowId: rowId, columnId: colId, existed: old != null,\n  a: ANSWER_FIELDS.collectEntries { k -> [k, old == null ? null : old[k]] }, d: DETAIL_FIELDS.collectEntries { k -> [k, oldDetail == null ? null : oldDetail[k]] },\n  letter: (asMap(row.cs)[colId] ?: '.').toString()]\nString token = uuid('u_')\nList events = [ev(key, 'edited', [from: old == null ? '' : (old.value ?: '').toString(), fromEmpty: old == null ? '' : str(old.emptyKind), to: nv.value, toEmpty: emptyKind, claviaRead: claviaRead])]\nList undos = [undoRec(token, 'answers', [cells: [undoCell], rows: [rowId], cols: [colId]])]\nMap ansUpsert = answerUpsert(key, row, col, nv)\nreturn [ok: true, unchanged: false, exists: old != null, oldAt: old == null ? 0L : numOr(old.updatedAt, 0L), key: key,\n        ansFields: ansUpsert.updateFields.findAll { !(it.fieldName in ['properties.answer_key', 'properties.tableId', 'properties.rowId', 'properties.columnId']) },\n        ansUpserts: [ansUpsert], detailUpserts: [detailUpsert(key, row, col, detailFields)], rowUpserts: [rowCs(rowId, [(colId): letterOf(nv)])],\n        events: events, undos: undos, undoToken: token, undoRef: token, answer: cellOut(nv), rows: [rowId], cols: [colId]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        rowId: t.rowId,
        columnId: t.columnId,
        value: t.value,
        emptyKind: t.emptyKind,
        rows: readTheRow.objects.map((v) => v),
        cols: readTheColumn.objects.map((v) => v),
        answers: readTheAnswer.objects.map((v) => v),
        details: readTheAnswerDetail.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheEditAnd.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheEditAnd.result.reason,
        message: checkTheEditAnd.result.message,
      };
    }
    // Nothing changed (an empty or unchanged value)
    if (and(
      eq(checkTheEditAnd.result.unchanged, true),
    )) {
      // Callable
      return {
        success: true,
        answer: checkTheEditAnd.result.answer,
      };
    }
    // Save the answer: guarded by the updatedAt read (spike rule 5); a lost race is read again and retried
    const saveTheAnswerGuarded = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      oldAt: checkTheEditAnd.result.oldAt,
      done: false,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(checkTheEditAnd.result.exists, true),
    )) {
      // Loop
      for (const loop of range({
        start: 0,
        limit: 3,
        step: 1,
        captureIterations: true,
      })) {
        // Break
        breakIf(and(
          eq(saveTheAnswerGuarded.done, true),
        ));
        // Write only if nobody wrote since the read
        const writeOnlyIfNobody = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "SINGLE",
          triggerInputCondition: and(
            eq("properties_answer_key", checkTheEditAnd.result.key),
            eq("properties_updatedAt", saveTheAnswerGuarded.oldAt),
          ),
          object_type: "legal_review_answer",
          skipIfBlank: false,
          skipVersionCapture: false,
          updateFields: checkTheEditAnd.result.ansFields.map((v) => ({
            fieldName: v.fieldName,
            actionType: v.actionType,
            setValue: v.setValue,
          })),
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { disableLogging: false });
        // Read the answer again for the next try
        const readTheAnswerAgain = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_answer_key", checkTheEditAnd.result.key),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "legal_review_answer",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 1,
          },
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
          fields: [
            "id",
            "properties.updatedAt",
          ],
          includeTotalCount: false,
        }, { disableLogging: false });
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: saveTheAnswerGuarded.done,
              value: writeOnlyIfNobody.result,
            },
            {
              source: saveTheAnswerGuarded.oldAt,
              value: readTheAnswerAgain.objects[0].properties.updatedAt,
            },
          ],
        }, { disableLogging: false });
      }
      // Condition
      if (and(
        eq(saveTheAnswerGuarded.done, false),
      )) {
        // Callable
        return {
          success: false,
          reason: "CONFLICT",
          message: "Someone changed this answer just now. Look at it again and save.",
        };
      }
    } else {
      // Create the answer (a cell with no answer yet)
      for (const createTheAnswerA of each(checkTheEditAnd.result.ansUpserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: createTheAnswerA.map((v) => ({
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
        }, { disableLogging: false });
        // A new key can fail softly the first time: send the batch again (it becomes an update)
        if (and(
          gt(storageByUnifyapps.failedCount, 0),
        )) {
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
            object_type: "legal_review_answer",
            skipIfBlank: false,
            skipSchemaValidation: true,
            updates: createTheAnswerA.map((v) => ({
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
          }, { disableLogging: false });
        }
      }
    }
    // Save the detail: verified by, flag gone, Clavia's reading kept
    for (const saveTheDetailVerified of each(checkTheEditAnd.result.detailUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_detail",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveTheDetailVerified.map((v) => ({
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
    // Set the cell letter on the row (path write)
    for (const setTheCellLetter of each(checkTheEditAnd.result.rowUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: setTheCellLetter.map((v) => ({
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
    // Write the History line
    for (const writeTheHistoryLine of each(checkTheEditAnd.result.events, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 500,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: writeTheHistoryLine,
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
    // Keep what Undo needs (10 s)
    for (const keepWhatUndoNeed of each(checkTheEditAnd.result.undos, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: keepWhatUndoNeed.map((v) => ({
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
    // Answers that mention this one are marked Needs review (legal-review-answer.mark-a-mentioning-answer, LB | Review Table Mark Mentions)
    op("callables", "callables_call_automation", {
      automationId: "6b11adae11d71a1b67f4d91c",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        rowIds: [
          t.rowId,
        ],
        columnIds: [
          t.columnId,
        ],
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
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
        rows: checkTheEditAnd.result.rows.map((v) => v),
        cols: checkTheEditAnd.result.cols.map((v) => v),
        kind: "cells",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      answer: checkTheEditAnd.result.answer,
      undoToken: checkTheEditAnd.result.undoToken,
      undoRef: checkTheEditAnd.result.undoRef,
    };
  },
);
