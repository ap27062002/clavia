import { automation, callable, op, RUN, TRIGGER, and, each, eq, gt, isIn, ne, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Bulk Edit",
    description: "Review Tables: the chat changes one column's answers on many rows (legal-review-answer.change-from-chat). act plan: checks the value as a cell edit does and lists each answer that would change (verified ones only when the documents were named; rows the caller may not review, unreadable and generating ones left out; at most 2,000). act apply: writes only the answers listed and unchanged since the plan (expect updatedAt), each as Edit Answer does (verified by the caller, edited by hand, Clavia's reading kept, one History line), marks not-verified answers that mention the column Needs review, one 10 s Undo for all, live event.",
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
          plan: {
            type: "object",
            additionalProperties: true,
          },
          changed: {
            type: "number",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          leftOut: {
            type: "number",
          },
          marked: {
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
            title: "the Undo token again (a key named token is masked in answers)",
          },
          failedRowIds: {
            type: "array",
            title: "apply: the rows whose answer could not be saved (LB-1812: every batch must succeed; retry just these)",
            items: {
              type: "string",
            },
          },
          failed: {
            type: "number",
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
          act: {
            type: "string",
            title: "plan | apply",
          },
          columnId: {
            type: "string",
          },
          value: {
            type: "string",
            title: "the new answer as typed",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          all: {
            type: "boolean",
            title: "every row (rowIds ignored)",
          },
          named: {
            type: "boolean",
            title: "the person named the documents (verified answers included)",
          },
          expect: {
            type: "array",
            title: "apply: [{rowId, updatedAt}] from the plan",
            items: {
              type: "object",
              additionalProperties: true,
            },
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
    // Read the table's rows
    const readTheTableS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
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
        "properties.tableId",
        "properties.deleted",
        "properties.assigneeId",
        "properties.unreadable",
        "properties.cs",
        "properties.name",
        "properties.position",
      ],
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
    // The rows and answers to read
    const theRowsAndAnswers = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          keys: {
            type: "array",
            items: {
              type: "string",
            },
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          tooMany: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_columnId: {
            type: "string",
          },
          v_rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_all: {
            type: "boolean",
          },
        },
      },
      code: "// ---- LB | Review Table Bulk Edit: which rows and answers to read (before the decision) ----\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nString colId = str(v('v_columnId'))\nboolean all = isOn(v('v_all'))\nSet want = asList(v('v_rowIds')).collect { str(it) }.findAll { it } as Set\nList rows = asList(v('v_rows')).collect { asMap(it) }.findAll { !isOn(asMap(it.properties).deleted) }\nList ids = rows.findAll { all || want.contains(str(it.id)) }.collect { str(it.id) }\nList mentioning = asList(v('v_cols')).collect { asMap(it) }.findAll { Map c -> Map p = asMap(c.properties); !isOn(p.deleted) && asList(p.mentionedColumns).collect { str(it) }.contains(colId) }.collect { str(it.id) }\nboolean tooMany = ids.size() > 2000\nList keys = tooMany ? [] : ids.collectMany { r -> ([colId] + mentioning).collect { c -> r + ':' + c } }\nreturn [keys: keys, rowIds: ids, tooMany: tooMany]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_rows: readTheTableS.objects.map((v) => v),
        v_cols: readTheColumns.objects.map((v) => v),
        v_columnId: t.columnId,
        v_rowIds: t.rowIds.map((v) => v),
        v_all: t.all,
      },
    }, { disableLogging: false });
    // Read the answers
    const readTheAnswers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", theRowsAndAnswers.result.keys),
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
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the answer details
    const readTheAnswerDetails = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", theRowsAndAnswers.result.keys),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_detail",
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
        "properties.verifiedBy",
        "properties.verifiedOn",
        "properties.flaggedBy",
        "properties.twoAnswers",
        "properties.waitingReading",
        "properties.claviasReading",
        "properties.rerunOutcome",
        "properties.reasoning",
        "properties.citations",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Plan the change, or work out what to write
    const planTheChangeOr = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          any: {
            type: "boolean",
          },
          plan: {
            type: "object",
            additionalProperties: true,
          },
          changed: {
            type: "number",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          leftOut: {
            type: "number",
          },
          marked: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          undoToken: {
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
          act: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
          value: {
            type: "string",
          },
          named: {
            type: "boolean",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          tooMany: {
            type: "boolean",
          },
          expect: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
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
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- typed keys of an answer: a port of app/src/data/reviewTable/parseAnswer.ts (keep the two the same) ----\nMap PA_MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\nList PA_MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']\ndef paUtc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setLenient(true); c.clear(); c.set(y, m, d)\n  long t = c.getTimeInMillis()\n  c.setTimeInMillis(t)\n  return c.get(Calendar.DAY_OF_MONTH) == d ? t : null // 31 Feb is not a date\n}\ndef paMonth = { String name -> String n = name.toLowerCase(); PA_MONTHS.containsKey(n) ? PA_MONTHS[n] : (n.length() >= 3 ? PA_MONTHS[n.substring(0, 3)] : null) }\ndef parseDate = { String text ->\n  String s = (text ?: '').trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(2)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = paMonth(m.group(1)); return mo == null ? null : paUtc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return paUtc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return paUtc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef formatDate = { long ms -> def c = Calendar.getInstance(TimeZone.getTimeZone('UTC')); c.setTimeInMillis(ms); \"${c.get(Calendar.DAY_OF_MONTH)} ${PA_MONTH_SHORT[c.get(Calendar.MONTH)]} ${c.get(Calendar.YEAR)}\".toString() }\nList PA_UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7], [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef paToNumber = { String s -> try { def d = new BigDecimal(s.replace(',', '')); return d } catch (Exception e) { return null } }\ndef paNum = { BigDecimal d -> d == null ? null : (d.scale() <= 0 || d.stripTrailingZeros().scale() <= 0 ? (Object) d.longValue() : (Object) d.doubleValue()) }\ndef parseNumber = { String text ->\n  def m = ((text ?: '') =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  BigDecimal n = paToNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return paNum(n)\n  for (u in PA_UNIT_DAYS) if (unit ==~ u[0]) return paNum(n * u[1])\n  String first = unit.split(' ')[0]\n  for (u in PA_UNIT_DAYS) if (first ==~ u[0]) return paNum(n * u[1])\n  return paNum(n)\n}\nMap PA_SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\nMap PA_SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef paAmount = { String cur, String n, String scale ->\n  BigDecimal bv = paToNumber(n)\n  if (bv == null) return null\n  if (scale) bv = bv * new BigDecimal(PA_SCALE[scale.toLowerCase()].toString())\n  return [cur: cur, amt: paNum(bv)]\n}\ndef parseCurrency = { String text ->\n  String s = (text ?: '').trim()\n  String num = /(\\d[\\d,]*(?:\\.\\d+)?)\\s*(k|m|mn|bn|b|thousand|million|billion)?\\b/\n  def m = java.util.regex.Pattern.compile('^([A-Z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt() && (m.group(1) ==~ /^[A-Z]{3}$/)) return paAmount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.lookingAt()) return paAmount(PA_SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.matches()) return paAmount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  (options ?: []).each { o -> if (o instanceof Map && o.label != null) byLabel[o.label.toString().trim().toLowerCase()] = o.key?.toString() }\n  def whole = byLabel[(text ?: '').trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  for (part in (text ?: '').split(/\\s*[,;]\\s*|\\s+and\\s+/)) { def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no':\n      if (s ==~ /(?is)^yes\\b.*/) return [yn: 'yes']\n      if (s ==~ /(?is)^no\\b.*/) return [yn: 'no']\n      return [:]\n    case 'pick-one':\n    case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n\n// ---- answers: the cell letter, the answer as the browser reads it (CellAnswer), and a snapshot for Undo ----\ndef letterOf = { Map a ->\n  if (a == null) return '.'\n  if (isOn(a.hasWaiting)) return 'W'\n  if (str(a.reviewState) == 'verified') return 'V'\n  if (str(a.reviewState) == 'flagged') return 'F'\n  if (isOn(a.needsReview)) return 'N'\n  if (str(a.emptyKind) == 'not-found') return 'n'\n  if (str(a.emptyKind) == 'not-applicable') return 'x'\n  return 'A'\n}\nList ANSWER_FIELDS = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId', 'updatedAt']\nList TYPED_KEYS = ['num', 'date', 'cur', 'amt', 'opts', 'yn']\nList DETAIL_FIELDS = ['reasoning', 'citations', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome', 'verifiedBy', 'verifiedOn', 'flaggedBy']\ndef cellOut = { Map a ->\n  if (a == null) return null\n  Map o = [rowId: str(a.rowId), columnId: str(a.columnId), value: a.value == null ? '' : a.value.toString(), emptyKind: str(a.emptyKind) ?: 'none',\n           reviewState: str(a.reviewState) ?: 'not-yet-verified', needsReview: isOn(a.needsReview), editedByHand: isOn(a.editedByHand),\n           hasWaiting: isOn(a.hasWaiting), hasTwo: isOn(a.hasTwo), updatedAt: numOr(a.updatedAt, 0L)]\n  TYPED_KEYS.each { k -> if (a[k] != null && a[k] != '' && !(a[k] instanceof Collection && ((Collection) a[k]).isEmpty())) o[k] = a[k] }\n  o\n}\n// the fields of a stored answer / detail that an Undo puts back exactly (absent = unset)\ndef snapAnswer = { Map a -> a == null ? null : ANSWER_FIELDS.collectEntries { k -> [k, a[k]] }.findAll { k, x -> x != null } }\ndef snapDetail = { Map d -> d == null ? [:] : DETAIL_FIELDS.collectEntries { k -> [k, d[k]] }.findAll { k, x -> x != null } }\n// update fields that make a stored record hold exactly these values (others in the list unset)\ndef exactFields = { List names, Map vals -> names.collect { k -> (vals != null && vals[k] != null) ? setF(k, vals[k]) : unsetF(k) } }\n// a whole answer upsert by key (answer_key is the primary key, so the record id is the key)\ndef answerUpsert = { String key, Map row, Map col, Map vals -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id))] + exactFields(ANSWER_FIELDS, vals)] }\ndef detailUpsert = { String key, Map row, Map col, List fields -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id)), setF('updatedAt', now)] + fields] }\n// row.cs.<col> by path (spike rule 1): '.' = Not run, so the key goes\ndef csField = { String colId, String letter -> letter == '.' ? [fieldName: 'properties.cs.' + colId, actionType: 'UNSET', setValue: ''] : [fieldName: 'properties.cs.' + colId, actionType: 'SET', setValue: letter] }\ndef rowCs = { String rowId, Map letters -> [id: rowId, updateFields: letters.collect { c, l -> csField(c.toString(), l.toString()) } + [setF('updatedAt', now)]] }\n// what Undo puts back on one cell: the listed answer and detail fields as they were (null = was not set), and the letter\ndef undoCellOf = { String key, String rowId, String colId, Map oldA, Map oldD, String letter, List aFields, List dFields ->\n  [key: key, rowId: rowId, columnId: colId, existed: oldA != null,\n   a: aFields.collectEntries { k -> [k, oldA == null ? null : oldA[k]] }, d: dFields.collectEntries { k -> [k, oldD == null ? null : oldD[k]] }, letter: letter ?: '.']\n}\n// path update fields from a {field: value|null} map (null unsets)\ndef pathFields = { Map m -> m.collect { k, x -> x == null ? unsetF(k.toString()) : setF(k.toString(), x) } }\n// ---- end of answers part ----\n\n// ---- LB | Review Table Bulk Edit (legal-review-answer.change-from-chat): plan, then apply what was confirmed ----\nif (who) return who\nString act = str(v('act')) ?: 'plan'\nif (!(act in ['plan', 'apply'])) return fail('BAD_INPUT', 'Say plan or apply.')\nString colId = str(v('columnId'))\nif (!colId) return fail('BAD_INPUT', 'Say which column.')\nMap col = recsOf(v('cols')).find { it.id == colId && str(it.tableId) == str(table.id) && !isOn(it.deleted) }\nif (col == null) return fail('NOT_FOUND', 'That column is no longer in the table.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived. Restore it to change it.')\nif (!mayReviewSome) return fail('NOT_ALLOWED', 'You can’t change answers in this table.')\nif (isOn(v('tooMany'))) return fail('TOO_MANY', 'That is more than 2,000 answers at once. Name fewer documents.')\nboolean named = isOn(v('named'))\n// r.value-checked-like-cell-edit-enter: the cell edit's checks, and the options' words\nString type = str(col.answerType) ?: 'free-text'\nList options = asList(col.options)\nString text = v('value') == null ? '' : v('value').toString().trim()\nif (!text) return fail('BAD_INPUT', 'Say the value.')\nMap typed = [:]\nString shown = text\nif (type == 'date') {\n  def d = parseDate(text)\n  if (d == null) return fail('BAD_INPUT', 'Enter a real date, for example 30 Jun 2027.')\n  typed = [date: d]; shown = formatDate(d as long)\n} else if (type == 'number') {\n  def n = parseNumber(text)\n  if (n == null) return fail('BAD_INPUT', 'Enter a number, for example 60 days.')\n  typed = [num: n]\n} else if (type == 'currency') {\n  if (text ==~ /^\\s*-?\\d[\\d,]*(\\.\\d+)?\\s*$/) return fail('BAD_INPUT', 'Add the currency, for example USD 250,000.')\n  typed = parseCurrency(text) ?: [:]\n} else if (type == 'yes-no') {\n  if (!(text ==~ /(?i)^(yes|no)$/)) return fail('BAD_INPUT', 'Answer Yes or No.')\n  shown = text.toLowerCase() == 'yes' ? 'Yes' : 'No'; typed = [yn: shown.toLowerCase()]\n} else if (type in ['pick-one', 'pick-many']) {\n  def o = parseOptions(text, options, type == 'pick-many')\n  String names = options.collect { str(asMap(it).label) }.join(', ')\n  if (!o || (type == 'pick-one' && o.size() != 1)) return fail('BAD_INPUT', text + ' isn’t one of ' + str(col.name) + '’s options: ' + names + '.')\n  typed = [opts: o]\n  Map labelOf = options.collectEntries { [(str(asMap(it).key)): str(asMap(it).label)] }\n  shown = o.collect { labelOf[it] }.join(', ')\n}\nMap ans = recsOf(v('answers')).collectEntries { [(str(it.answer_key) ?: it.id): it] }\nMap dets = recsOf(v('details')).collectEntries { [(str(it.answer_key) ?: it.id): it] }\nList rows = recsOf(v('rows')).findAll { str(it.tableId) == str(table.id) && !isOn(it.deleted) }\nSet want = idsIn(v('rowIds')) as Set\nrows = rows.findAll { want.contains(it.id) }.sort { numOr(it.position, 0L) }\ndef oldWords = { Map a -> a == null ? '' : (str(a.emptyKind) == 'not-found' ? 'Not found' : str(a.emptyKind) == 'not-applicable' ? 'Not applicable' : (a.value ?: '').toString()) }\nList items = []\nint verifiedLeft = 0, already = 0, notAllowed = 0\nfor (Map row in rows) {\n  if (isOn(row.unreadable)) continue\n  if (!mayReviewRow(row)) { notAllowed++; continue }\n  String key = akey(row.id, colId)\n  Map a = ans[key]\n  if ((asMap(row.cs)[colId] ?: '.').toString() == 'G') continue\n  // r.answers-verified-included-only-named-all\n  if (a != null && str(a.reviewState) == 'verified' && !named) { verifiedLeft++; continue }\n  if (a != null && (str(a.emptyKind) ?: 'none') == 'none' && (a.value ?: '').toString().trim().equalsIgnoreCase(shown)) { already++; continue }\n  items << [rowId: row.id, name: str(row.name), old: oldWords(a), updatedAt: a == null ? 0L : numOr(a.updatedAt, 0L)]\n}\nif (act == 'plan') return [ok: true, any: false, plan: [columnId: colId, value: shown, items: items, verifiedLeft: verifiedLeft, already: already, notAllowed: notAllowed]]\n\n// apply: only what the confirm card listed, and only answers nobody changed since (r.a-confirm-card-is-checked-again-when-pressed)\nMap expect = asList(v('expect')).collect { asMap(it) }.collectEntries { [(str(it.rowId)): numOr(it.updatedAt, -1L)] }\nMap rowById = rows.collectEntries { [(it.id): it] }\nList mentioning = recsOf(v('cols')).findAll { str(it.tableId) == str(table.id) && !isOn(it.deleted) && asList(it.mentionedColumns).collect { str(it) }.contains(colId) }\nList ansUp = [], detUp = [], events = [], undoCells = [], doneRows = []\nMap letters = [:] // rowId -> {colId: letter}, one row write each\nint leftOut = 0\nfor (Map it in items) {\n  if (!expect.containsKey(it.rowId)) continue\n  if (expect[it.rowId] != it.updatedAt) { leftOut++; continue }\n  Map row = rowById[it.rowId]\n  String key = akey(row.id, colId)\n  Map old = ans[key], oldDetail = dets[key]\n  Map nv = (snapAnswer(old) ?: [:]).findAll { k, x -> !(k in TYPED_KEYS) }\n  nv.value = shown; nv.emptyKind = 'none'; nv.reviewState = 'verified'; nv.needsReview = false; nv.editedByHand = true\n  nv.hasWaiting = false; nv.hasTwo = false; nv.updatedAt = now\n  typed.each { k, x -> nv[k] = x }\n  List detailFields = [setF('verifiedBy', me), setF('verifiedOn', now), unsetF('flaggedBy'), unsetF('twoAnswers'), unsetF('waitingReading')]\n  Map od = asMap(oldDetail)\n  String claviaRead = ''\n  if (od.claviasReading != null) claviaRead = str(asMap(od.claviasReading).value)\n  else if (old != null && !isOn(old.editedByHand)) {\n    claviaRead = str(old.emptyKind) in ['not-found', 'not-applicable'] ? str(old.emptyKind) : (old.value ?: '').toString()\n    detailFields << setF('claviasReading', [value: claviaRead, reasoning: od.reasoning ?: '', citations: od.citations ?: []])\n  }\n  String letter = (asMap(row.cs)[colId] ?: '.').toString()\n  undoCells << undoCellOf(key, row.id, colId, old, oldDetail, letter, ANSWER_FIELDS, ['verifiedBy', 'verifiedOn', 'flaggedBy', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome'])\n  ansUp << answerUpsert(key, row, col, nv)\n  detUp << detailUpsert(key, row, col, detailFields)\n  letters[row.id] = [(colId): letterOf(nv)]\n  events << ev(key, 'edited', [from: old == null ? '' : (old.value ?: '').toString(), fromEmpty: old == null ? '' : str(old.emptyKind), to: shown, toEmpty: 'none', claviaRead: claviaRead, byChat: true])\n  doneRows << row.id\n}\n// answers that use this column: not verified ones are marked Needs review (r.mentioning-answers-marked)\nList marked = []\nList markCols = []\nfor (Map mc in mentioning) {\n  int count = 0\n  for (String rid in doneRows) {\n    String key = akey(rid, mc.id)\n    Map a = ans[key]\n    if (a == null || str(a.reviewState) == 'verified' || isOn(a.needsReview)) continue\n    Map row = rowById[rid]\n    String letter = (asMap(row.cs)[mc.id] ?: '.').toString()\n    undoCells << undoCellOf(key, rid, mc.id, a, dets[key], letter, ['needsReview', 'updatedAt'], [])\n    Map na = [needsReview: true, updatedAt: now]\n    ansUp << [id: key, updateFields: pathFields(na)]\n    letters[rid][mc.id] = letterOf(a + na)\n    count++\n  }\n  if (count) { marked << [columnId: mc.id, name: str(mc.name), count: count]; markCols << mc.id }\n}\nif (!doneRows) return [ok: true, any: false, changed: 0, rowIds: [], leftOut: leftOut, marked: []]\nList rowUp = letters.collect { rid, m -> rowCs(rid.toString(), m) }\nString token = uuid('u_')\nreturn [ok: true, any: true, changed: doneRows.size(), rowIds: doneRows, leftOut: leftOut, marked: marked, undoToken: token,\n        ansUpserts: ansUp, detailUpserts: detUp, rowUpserts: rowUp, events: events,\n        undos: [undoRec(token, 'answers', [cells: undoCells, rows: doneRows, cols: [colId] + markCols])], rows: doneRows, cols: [colId] + markCols]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        act: t.act,
        columnId: t.columnId,
        value: t.value,
        named: t.named,
        rowIds: theRowsAndAnswers.result.rowIds.map((v) => v),
        tooMany: theRowsAndAnswers.result.tooMany,
        expect: t.expect.map((v) => v),
        rows: readTheTableS.objects.map((v) => v),
        cols: readTheColumns.objects.map((v) => v),
        answers: readTheAnswers.objects.map((v) => v),
        details: readTheAnswerDetails.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(planTheChangeOr.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: planTheChangeOr.result.reason,
        message: planTheChangeOr.result.message,
      };
    }
    // Condition
    if (and(
      eq(t.act, "apply"),
      eq(planTheChangeOr.result.any, true),
    )) {
      // Answers whose save failed twice (LB-1812 PM answer: every batch must succeed; the failed ones are named)
      const answersWhoseSaveFailed = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
        createList: {
          "ua:type": "mappedArray",
        },
        "ua:title": "failedSaves",
        "ua:list_type": "OBJECT",
      }, { disableLogging: false });
      // Save the answers
      for (const saveTheAnswer of each(planTheChangeOr.result.ansUpserts, {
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
        }, { onError: "CONTINUE", disableLogging: false });
        // A new key can fail softly the first time, or the call can fail: send the batch again (it becomes an update)
        if (or(
          gt(storageByUnifyapps.failedCount, 0),
          ne(storageByUnifyapps.success, true),
        )) {
          // Storage by UnifyApps
          const storageByUnifyapps2 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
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
          }, { onError: "CONTINUE", disableLogging: false });
          // Still failing: keep which answers, to name them and retry just those
          if (or(
            gt(storageByUnifyapps2.failedCount, 0),
            ne(storageByUnifyapps2.success, true),
          )) {
            // Variable by UnifyApps
            op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
              itemToAdd: {
                ids: saveTheAnswer.map((v) => v.id),
                errors: storageByUnifyapps2.errors,
              },
              insertLocation: "END",
              captureAddedItem: false,
              listName: answersWhoseSaveFailed.items[0],
            }, { disableLogging: false });
          }
        }
      }
      // What landed: the rows whose answer was saved, and the ones that failed
      const whatLandedTheRows = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: true,
          properties: {
            any: {
              type: "boolean",
            },
            changed: {
              type: "number",
            },
            rowIds: {
              type: "array",
              items: {
                type: "string",
              },
            },
            failedRowIds: {
              type: "array",
              items: {
                type: "string",
              },
            },
            failed: {
              type: "number",
            },
            message: {
              type: "string",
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
            rows: {
              type: "array",
              items: {
                type: "string",
              },
            },
            undoToken: {
              type: "string",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: true,
          properties: {
            v_failed: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            v_colId: {
              type: "string",
            },
            v_rowIds: {
              type: "array",
              items: {
                type: "string",
              },
            },
            v_detailUpserts: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            v_rowUpserts: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            v_events: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            v_undos: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            v_undoToken: {
              type: "string",
            },
          },
        },
        code: "// LB-1812 PM answer: every batch must succeed. An answer whose save failed twice is not changed: its details, cell\n// letter and History are not written, and it is named back (failedRowIds) so the chat can retry just those.\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\nString colId = s(v_colId)\nString tail = ':' + colId\nSet bad = [] as Set\nl(binding.hasVariable('v_failed') ? v_failed : null).each { Object f ->\n  Map x = m(f)\n  Map errs = m(x.errors)\n  List ids = errs ? errs.keySet().collect { s(it) } : l(x.ids).collect { s(it) }\n  ids.findAll { it.endsWith(tail) }.each { bad << it.substring(0, it.length() - tail.length()) }\n}\ndef badKey = { String k -> int i = k.lastIndexOf(':'); bad.contains(i > 0 ? k.substring(0, i) : k) }\nList done = l(v_rowIds).collect { s(it) }\nList failedRows = done.findAll { bad.contains(it) }\nList ok = done.findAll { !bad.contains(it) }\nList det = l(v_detailUpserts).findAll { !badKey(s(m(it).id)) }\nList rowUp = l(v_rowUpserts).findAll { !bad.contains(s(m(it).id)) }\nList evs = l(v_events).findAll { !badKey(s(m(it).answerKey)) }\nint n = failedRows.size()\nString msg = n ? ('The edit failed for ' + (n == 1 ? '1 answer' : (String.format('%,d', n) + ' answers')) + '.') : ''\nresult = [any: !ok.isEmpty(), changed: ok.size(), rowIds: ok, failedRowIds: failedRows, failed: n, message: msg,\n          detailUpserts: det, rowUpserts: rowUp, events: evs, undos: ok ? l(v_undos) : [], rows: ok,\n          undoToken: ok ? s(v_undoToken) : '']\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          v_failed: answersWhoseSaveFailed.items.map((v) => v),
          v_colId: t.columnId,
          v_rowIds: planTheChangeOr.result.rowIds.map((v) => v),
          v_detailUpserts: planTheChangeOr.result.detailUpserts.map((v) => v),
          v_rowUpserts: planTheChangeOr.result.rowUpserts.map((v) => v),
          v_events: planTheChangeOr.result.events.map((v) => v),
          v_undos: planTheChangeOr.result.undos.map((v) => v),
          v_undoToken: planTheChangeOr.result.undoToken,
        },
      }, { disableLogging: false });
      // Save the details: verified by, flag gone, Clavia's reading kept
      for (const saveTheDetailsVerified of each(whatLandedTheRows.result.detailUpserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer_detail",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: saveTheDetailsVerified.map((v) => ({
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
      for (const setTheCellLetter of each(whatLandedTheRows.result.rowUpserts, {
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
      for (const writeTheHistoryLine of each(whatLandedTheRows.result.events, {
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
      for (const keepWhatUndoNeed of each(whatLandedTheRows.result.undos, {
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
          rows: whatLandedTheRows.result.rows.map((v) => v),
          cols: planTheChangeOr.result.cols.map((v) => v),
          kind: "cells",
        },
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        success: true,
        plan: planTheChangeOr.result.plan,
        changed: whatLandedTheRows.result.changed,
        rowIds: whatLandedTheRows.result.rowIds.map((v) => v),
        leftOut: planTheChangeOr.result.leftOut,
        marked: planTheChangeOr.result.marked.map((v) => v),
        undoToken: whatLandedTheRows.result.undoToken,
        undoRef: whatLandedTheRows.result.undoToken,
        failedRowIds: whatLandedTheRows.result.failedRowIds.map((v) => v),
        failed: whatLandedTheRows.result.failed,
        message: whatLandedTheRows.result.message,
      };
    }
    // Callable
    return {
      success: true,
      plan: planTheChangeOr.result.plan,
      changed: planTheChangeOr.result.changed,
      rowIds: planTheChangeOr.result.rowIds.map((v) => v),
      leftOut: planTheChangeOr.result.leftOut,
      marked: planTheChangeOr.result.marked.map((v) => v),
      undoToken: planTheChangeOr.result.undoToken,
      undoRef: planTheChangeOr.result.undoToken,
    };
  },
);
