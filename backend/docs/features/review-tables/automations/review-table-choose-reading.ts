import { automation, callable, op, RUN, TRIGGER, and, each, eq, gt, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Choose Reading",
    description: "Review Tables: Accept or Reject a waiting re-run reading, Use one of two possible answers, or Restore an earlier value from History (legal-review-answer.accept-rerun, reject-rerun, choose-an-answer, restore). Only who may review the row; one History line; 10 s Undo except Reject; live event.",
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
          act: {
            type: "string",
            title: "accept | reject | useTwo | restore",
          },
          useTwo: {
            type: "number",
            title: "which of the two answers (0 or 1)",
          },
          restore: {
            type: "number",
            title: "History line index, oldest first",
          },
          restoreAt: {
            type: "number",
            title: "or the History line time (wins over restore)",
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
    // Read the History lines
    const readTheHistoryLines = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_answerKey", `${t.rowId}:${t.columnId}`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_event",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_at",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Work out the chosen answer
    const workOutTheChosen = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          act: {
            type: "string",
          },
          useTwo: {
            type: "number",
          },
          restore: {
            type: "number",
          },
          restoreAt: {
            type: "number",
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
          history: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, for the signed-in caller (__RUN__ userId)\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- typed keys of an answer: a port of app/src/data/reviewTable/parseAnswer.ts (keep the two the same) ----\nMap PA_MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\nList PA_MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']\ndef paUtc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setLenient(true); c.clear(); c.set(y, m, d)\n  long t = c.getTimeInMillis()\n  c.setTimeInMillis(t)\n  return c.get(Calendar.DAY_OF_MONTH) == d ? t : null // 31 Feb is not a date\n}\ndef paMonth = { String name -> String n = name.toLowerCase(); PA_MONTHS.containsKey(n) ? PA_MONTHS[n] : (n.length() >= 3 ? PA_MONTHS[n.substring(0, 3)] : null) }\ndef parseDate = { String text ->\n  String s = (text ?: '').trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(2)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(1)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return paUtc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return paUtc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef formatDate = { long ms -> def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setTimeInMillis(ms); \"${c.get(Calendar.DAY_OF_MONTH)} ${PA_MONTH_SHORT[c.get(Calendar.MONTH)]} ${c.get(Calendar.YEAR)}\".toString() }\nList PA_UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7], [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef paToNumber = { String s -> try { def d = new BigDecimal(s.replace(',', '')); return d } catch (Exception e) { return null } }\ndef paNum = { BigDecimal d -> d == null ? null : (d.scale() <= 0 || d.stripTrailingZeros().scale() <= 0 ? (Object) d.longValue() : (Object) d.doubleValue()) }\ndef parseNumber = { String text ->\n  def m = ((text ?: '') =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  BigDecimal n = paToNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return paNum(n)\n  for (u in PA_UNIT_DAYS) if (unit ==~ u[0]) return paNum(n * u[1])\n  String first = unit.split(' ')[0]\n  for (u in PA_UNIT_DAYS) if (first ==~ u[0]) return paNum(n * u[1])\n  return paNum(n)\n}\nMap PA_SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\nMap PA_SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef paAmount = { String cur, String n, String scale ->\n  BigDecimal bv = paToNumber(n)\n  if (bv == null) return null\n  if (scale) bv = bv * new BigDecimal(PA_SCALE[scale.toLowerCase()].toString())\n  return [cur: cur, amt: paNum(bv)]\n}\ndef parseCurrency = { String text ->\n  String s = (text ?: '').trim()\n  String num = /(\\d[\\d,]*(?:\\.\\d+)?)\\s*(k|m|mn|bn|b|thousand|million|billion)?\\b/\n  def m = java.util.regex.Pattern.compile('^([A-Z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt() && (m.group(1) ==~ /^[A-Z]{3}$/)) return paAmount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt()) return paAmount(PA_SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.matches()) return paAmount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  (options ?: []).each { o -> if (o instanceof Map && o.label != null) byLabel[o.label.toString().trim().toLowerCase()] = o.key?.toString() }\n  def whole = byLabel[(text ?: '').trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  for (part in (text ?: '').split(/\\s*[,;]\\s*|\\s+and\\s+/)) { def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no':\n      if (s ==~ /(?is)^yes\\b.*/) return [yn: 'yes']\n      if (s ==~ /(?is)^no\\b.*/) return [yn: 'no']\n      return [:]\n    case 'pick-one':\n    case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n\n// ---- answers: the cell letter, the answer as the browser reads it (CellAnswer), and a snapshot for Undo ----\ndef letterOf = { Map a ->\n  if (a == null) return '.'\n  if (isOn(a.hasWaiting)) return 'W'\n  if (str(a.reviewState) == 'verified') return 'V'\n  if (str(a.reviewState) == 'flagged') return 'F'\n  if (isOn(a.needsReview)) return 'N'\n  if (str(a.emptyKind) == 'not-found') return 'n'\n  if (str(a.emptyKind) == 'not-applicable') return 'x'\n  return 'A'\n}\nList ANSWER_FIELDS = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId', 'updatedAt']\nList TYPED_KEYS = ['num', 'date', 'cur', 'amt', 'opts', 'yn']\nList DETAIL_FIELDS = ['reasoning', 'citations', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome', 'verifiedBy', 'verifiedOn', 'flaggedBy']\ndef cellOut = { Map a ->\n  if (a == null) return null\n  Map o = [rowId: str(a.rowId), columnId: str(a.columnId), value: a.value == null ? '' : a.value.toString(), emptyKind: str(a.emptyKind) ?: 'none',\n           reviewState: str(a.reviewState) ?: 'not-yet-verified', needsReview: isOn(a.needsReview), editedByHand: isOn(a.editedByHand),\n           hasWaiting: isOn(a.hasWaiting), hasTwo: isOn(a.hasTwo), updatedAt: numOr(a.updatedAt, 0L)]\n  TYPED_KEYS.each { k -> if (a[k] != null && a[k] != '' && !(a[k] instanceof Collection && ((Collection) a[k]).isEmpty())) o[k] = a[k] }\n  o\n}\n// the fields of a stored answer / detail that an Undo puts back exactly (absent = unset)\ndef snapAnswer = { Map a -> a == null ? null : ANSWER_FIELDS.collectEntries { k -> [k, a[k]] }.findAll { k, x -> x != null } }\ndef snapDetail = { Map d -> d == null ? [:] : DETAIL_FIELDS.collectEntries { k -> [k, d[k]] }.findAll { k, x -> x != null } }\n// update fields that make a stored record hold exactly these values (others in the list unset)\ndef exactFields = { List names, Map vals -> names.collect { k -> (vals != null && vals[k] != null) ? setF(k, vals[k]) : unsetF(k) } }\n// a whole answer upsert by key (answer_key is the primary key, so the record id is the key)\ndef answerUpsert = { String key, Map row, Map col, Map vals -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id))] + exactFields(ANSWER_FIELDS, vals)] }\ndef detailUpsert = { String key, Map row, Map col, List fields -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id)), setF('updatedAt', now)] + fields] }\n// row.cs.<col> by path (spike rule 1): '.' = Not run, so the key goes\ndef csField = { String colId, String letter -> letter == '.' ? [fieldName: 'properties.cs.' + colId, actionType: 'UNSET', setValue: ''] : [fieldName: 'properties.cs.' + colId, actionType: 'SET', setValue: letter] }\ndef rowCs = { String rowId, Map letters -> [id: rowId, updateFields: letters.collect { c, l -> csField(c.toString(), l.toString()) } + [setF('updatedAt', now)]] }\n// what Undo puts back on one cell: the listed answer and detail fields as they were (null = was not set), and the letter\ndef undoCellOf = { String key, String rowId, String colId, Map oldA, Map oldD, String letter, List aFields, List dFields ->\n  [key: key, rowId: rowId, columnId: colId, existed: oldA != null,\n   a: aFields.collectEntries { k -> [k, oldA == null ? null : oldA[k]] }, d: dFields.collectEntries { k -> [k, oldD == null ? null : oldD[k]] }, letter: letter ?: '.']\n}\n// path update fields from a {field: value|null} map (null unsets)\ndef pathFields = { Map m -> m.collect { k, x -> x == null ? unsetF(k.toString()) : setF(k.toString(), x) } }\n// ---- end of answers part ----\n\n// ---- LB | Review Table Choose Reading (legal-review-answer.accept-rerun, reject-rerun, choose-an-answer, restore) ----\nif (who) return who\nString rowId = str(v('rowId')), colId = str(v('columnId')), act = str(v('act'))\nif (!rowId || !colId) return fail('BAD_INPUT', 'Say which answer.')\nif (!(act in ['accept', 'reject', 'useTwo', 'restore'])) return fail('BAD_INPUT', 'Say accept, reject, useTwo or restore.')\nMap row = recsOf(v('rows')).find { it.id == rowId && str(it.tableId) == str(table.id) && !isOn(it.deleted) }\nMap col = recsOf(v('cols')).find { it.id == colId && !isOn(it.deleted) }\nif (row == null || col == null) return fail('NOT_FOUND', 'This answer is no longer in the table.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayReviewRow(row)) return fail('NOT_ALLOWED', role == 'review' ? 'You can only review rows assigned to you.' : 'You can’t review answers in this table.')\nif (isOn(row.unreadable)) return fail('BAD_INPUT', 'An unreadable document has no answers to review.')\nString key = akey(rowId, colId)\nMap a = recsOf(v('answers')).find { str(it.answer_key) == key || it.id == key }\nMap d = recsOf(v('details')).find { str(it.answer_key) == key || it.id == key }\nif (a == null) return fail('NOT_FOUND', 'This cell has no answer yet.')\nMap od = asMap(d)\nString type = str(col.answerType) ?: 'free-text'\nList options = asList(col.options)\nString letter = (asMap(row.cs)[colId] ?: '.').toString()\ndef typedOf = { String value, String empty -> empty == 'none' ? parseAnswer(type, value, options) : [:] }\nMap base = snapAnswer(a).findAll { k, x -> !(k in TYPED_KEYS) }\nMap nv = null\nMap nd = [:]            // detail fields to set (null unsets)\nString kind = ''\nMap evDetail = [:]\nList undoEvents = []\nboolean withUndo = true\nString oldValue = (a.value ?: '').toString()\nif (act == 'accept' || act == 'reject') {\n  Map w = asMap(od.waitingReading)\n  if (!isOn(a.hasWaiting) || !w) return fail('CONFLICT', 'There is no re-run reading waiting on this answer.')\n  String wEmpty = str(w.emptyKind) ?: 'none'\n  String wValue = wEmpty == 'none' ? (w.value ?: '').toString() : ''\n  if (act == 'accept') {\n    // the waiting reading is the answer, Not yet verified (a flag stays), not edited by hand, kept as Clavia's reading\n    nv = base + [value: wValue, emptyKind: wEmpty, hasWaiting: false, editedByHand: false, needsReview: isOn(w.needsReview),\n                 reviewState: str(a.reviewState) == 'flagged' ? 'flagged' : 'not-yet-verified'] + typedOf(wValue, wEmpty)\n    nd = [reasoning: w.reasoning ?: '', citations: w.citations ?: [], claviasReading: [value: wValue, emptyKind: wEmpty, reasoning: w.reasoning ?: '', citations: w.citations ?: []],\n          waitingReading: null, verifiedBy: null, verifiedOn: null, rerunOutcome: 'updated']\n    kind = 'accepted-rerun'; evDetail = [old: oldValue, oldEmpty: str(a.emptyKind), new: wValue, newEmpty: wEmpty]\n    undoEvents = [[answerKey: key, kind: 'undid-rerun', detail: [old: oldValue, oldEmpty: str(a.emptyKind)]]]\n  } else {\n    // Reject: the answer stays exactly as it was; the reading goes; no message, no Undo\n    nv = base + [hasWaiting: false] + TYPED_KEYS.collectEntries { k -> [k, a[k]] }.findAll { k, x -> x != null }\n    nd = [waitingReading: null, rerunOutcome: null]\n    kind = 'kept-over-rerun'; evDetail = [old: oldValue, new: (w.value ?: '').toString(), newEmpty: wEmpty]\n    withUndo = false\n  }\n} else if (act == 'useTwo') {\n  List two = asList(od.twoAnswers)\n  def n = v('useTwo')\n  int i = (n instanceof Number) ? ((Number) n).intValue() : (str(n).isInteger() ? str(n).toInteger() : -1)\n  if (!isOn(a.hasTwo) || i < 0 || i >= two.size()) return fail('BAD_INPUT', 'That reading is no longer there.')\n  Map pick = asMap(two[i])\n  String pv = (pick.value ?: '').toString()\n  // Use makes that reading the answer and verifies it; edited-by-hand stays as it was\n  nv = base + [value: pv, emptyKind: 'none', hasTwo: false, reviewState: 'verified', needsReview: false] + typedOf(pv, 'none')\n  nd = [twoAnswers: null, verifiedBy: me, verifiedOn: now, flaggedBy: null]\n  kind = 'chose-one-of-two'; evDetail = [value: pv, clause: pick.clause, page: pick.page]\n} else {\n  // Restore this answer: an earlier value from History (index in the History list, oldest first, or its time)\n  List hist = recsOf(v('history')).findAll { str(it.answerKey) == key && str(it.kind) }.sort { numOr(it.at, 0L) }\n  def n = v('restore'); def at = v('restoreAt')\n  Map line = null\n  if (at != null && str(at)) line = hist.find { numOr(it.at, -1L) == numOr(at, -2L) }\n  else { int i = (n instanceof Number) ? ((Number) n).intValue() : (str(n).isInteger() ? str(n).toInteger() : -1); if (i >= 0 && i < hist.size()) line = hist[i] }\n  if (line == null) return fail('BAD_INPUT', 'That earlier value is no longer there.')\n  Map ld = asMap(line.detail)\n  String lk = str(line.kind)\n  String rv = null, re = 'none'\n  boolean claviaLine = true\n  if (lk == 'edited') { re = str(ld.toEmpty) ?: 'none'; rv = re == 'none' ? (ld.to ?: '').toString() : ''; claviaLine = false }\n  else if (lk in ['found-a-value', 'reran-now-reads', 'chose-one-of-two']) rv = (ld.value ?: '').toString()\n  else if (lk == 'accepted-rerun') { re = str(ld.newEmpty) ?: 'none'; rv = (ld.new ?: '').toString() }\n  else if (lk == 'found-nothing') { re = 'not-found'; rv = '' }\n  else if (lk == 'marked-not-applicable') { re = 'not-applicable'; rv = '' }\n  else if (lk == 'restored') { re = str(ld.emptyKind) ?: 'none'; rv = (ld.value ?: '').toString(); claviaLine = !isOn(ld.byHand) }\n  if (rv == null) return fail('BAD_INPUT', 'That History line holds no earlier value.')\n  if (re == (str(a.emptyKind) ?: 'none') && (re != 'none' || rv == oldValue)) return fail('BAD_INPUT', 'That is the answer already.')\n  nv = base + [value: re == 'none' ? rv : '', emptyKind: re, reviewState: 'not-yet-verified', needsReview: false, editedByHand: !claviaLine, hasWaiting: false, hasTwo: false] + typedOf(rv, re)\n  nd = [verifiedBy: null, verifiedOn: null, flaggedBy: null]\n  if (claviaLine && (ld.reasoning != null || ld.citations != null)) { nd.reasoning = ld.reasoning ?: ''; nd.citations = ld.citations ?: [] }\n  kind = 'restored'; evDetail = [value: nv.value, emptyKind: re, byHand: !claviaLine, from: oldValue]\n}\nnv.updatedAt = now\nnv.rowId = rowId; nv.columnId = colId\nString token = withUndo ? uuid('u_') : ''\nList dFields = ['reasoning', 'citations', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome', 'verifiedBy', 'verifiedOn', 'flaggedBy']\nList undos = withUndo ? [undoRec(token, 'answers', [cells: [undoCellOf(key, rowId, colId, a, d, letter, ANSWER_FIELDS, dFields)], rows: [rowId], cols: [colId], undoEvents: undoEvents])] : []\nreturn [ok: true, ansUpserts: [answerUpsert(key, row, col, nv)], detailUpserts: [detailUpsert(key, row, col, pathFields(nd))], rowUpserts: [rowCs(rowId, [(colId): letterOf(nv)])],\n        events: [ev(key, kind, evDetail)], undos: undos, undoToken: token, undoRef: token, answer: cellOut(nv), rows: [rowId], cols: [colId]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        rowId: t.rowId,
        columnId: t.columnId,
        act: t.act,
        useTwo: t.useTwo,
        restore: t.restore,
        restoreAt: t.restoreAt,
        rows: readTheRow.objects.map((v) => v),
        cols: readTheColumn.objects.map((v) => v),
        answers: readTheAnswer.objects.map((v) => v),
        details: readTheAnswerDetail.objects.map((v) => v),
        history: readTheHistoryLines.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(workOutTheChosen.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: workOutTheChosen.result.reason,
        message: workOutTheChosen.result.message,
      };
    }
    // Save the answer
    for (const saveTheAnswer of each(workOutTheChosen.result.ansUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveTheAnswer.map((v) => ({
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
          updates: saveTheAnswer.map((v) => ({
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
    // Save the details
    for (const saveTheDetail of each(workOutTheChosen.result.detailUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_detail",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveTheDetail.map((v) => ({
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
    // Set the cell letters on the rows (path writes)
    for (const setTheCellLetter of each(workOutTheChosen.result.rowUpserts, {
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
    // Write the History lines
    for (const writeTheHistoryLine of each(workOutTheChosen.result.events, {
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
    for (const keepWhatUndoNeed of each(workOutTheChosen.result.undos, {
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
    // A changed answer (not a Reject, which leaves it as it was)
    if (and(
      ne(t.act, "reject"),
    )) {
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
    }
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
        rows: workOutTheChosen.result.rows.map((v) => v),
        cols: workOutTheChosen.result.cols.map((v) => v),
        kind: "cells",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      answer: workOutTheChosen.result.answer,
      undoToken: workOutTheChosen.result.undoToken,
      undoRef: workOutTheChosen.result.undoRef,
    };
  },
);
