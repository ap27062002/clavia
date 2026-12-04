import { automation, callable, op, TRIGGER, and, each, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Chat Answers",
    description: "Review Tables chat tool (clavia_review_tables_agent): answers a question from the table's own answers, counted from the cells: the asked columns' answers, filtered by conditions, by named documents or the asker's own rows, sorted, counted (matched, not verified among those cited, not read yet), grouped by option or summed per currency, with up to 50 rows listed, each cell a chip link (#rvt-cell/<rowId>/<columnId>). A Review person's list holds only their own rows. Read only. Gated by LB | Review Table Access; View is refused.",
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
          },
          message: {
            type: "string",
          },
          answer: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
            title: "The review table id, from the chat runtime context reviewTableId",
          },
          columns: {
            type: "array",
            items: {
              type: "string",
            },
            title: "The columns to answer from, by name (or id); at most 10",
          },
          where: {
            type: "array",
            title: "Conditions, all must hold: {column, op, value, value2}. op: equals, notEquals, contains, notContains, gt, gte, lt, lte, before, after, between (value..value2), isEmpty, notEmpty, notFound, notApplicable, status (value: verified|needsReview|flagged|notVerified|notRead|failed)",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowNames: {
            type: "array",
            items: {
              type: "string",
            },
            title: "Only rows whose document name contains one of these (a counterparty, a document)",
          },
          onlyMine: {
            type: "boolean",
            title: "Only rows assigned to the asker",
          },
          sortBy: {
            type: "object",
            additionalProperties: true,
            title: "{column, dir: asc|desc}",
          },
          limit: {
            type: "number",
            title: "Rows to list, 1 to 50 (default 20); counts always cover every match",
          },
        },
        required: [
          "tableId",
        ],
      },
    }),
  },
  (t) => {
    // Check who the caller is on this table
    const checkWhoTheCaller = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Refuse a caller with no access, and View: View has no chat (feat.review-table-chat.scope.view-has-no-chat)
    if (and(
      ne(checkWhoTheCaller.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: checkWhoTheCaller.reason,
        message: checkWhoTheCaller.message,
      };
    }
    // Condition
    if (and(
      eq(checkWhoTheCaller.role, "view"),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "View has no chat: you can look at this table but not ask about it.",
      };
    }
    // Read the table's columns in order
    const readTheTableS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        ne("properties_deleted", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_position",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 500,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.name",
        "properties.prompt",
        "properties.answerType",
        "properties.options",
        "properties.position",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the table's rows
    const readTheTableS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        ne("properties_deleted", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.name",
        "properties.position",
        "properties.assigneeId",
        "properties.unreadable",
        "properties.deleted",
        "properties.cs",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Which columns the question reads
    const whichColumnsTheQuestion = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          columns: {
            type: "array",
            items: {},
          },
          where: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          sortBy: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// which columns a question reads, by name or id: the asked ones, plus those its conditions and its sort name\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef norm = { Object n -> str(n).toLowerCase().replaceAll(/\\s+/, ' ') }\nList cols = asList(v('cols')).collect { Map m = asMap(it); [id: str(m.id), name: str(asMap(m.properties).name)] }\ndef findCol = { Object ref -> String r = norm(ref); if (!r) return null\n  cols.find { it.id == str(ref) } ?: cols.find { norm(it.name) == r } ?: cols.find { norm(it.name).contains(r) || r.contains(norm(it.name)) } }\nList refs = asList(v('columns')) + asList(v('where')).collect { asMap(it).column } + (asMap(v('sortBy')).column ? [asMap(v('sortBy')).column] : [])\nList ids = refs.collect { findCol(it)?.id }.findAll { it }.unique()\n// at most 11 are read: more than 10 is refused below (TOO_MANY), so the reads stay bounded\nreturn [ids: (ids ?: ['-']).take(11)]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        cols: readTheTableS.objects.map((v) => v),
        columns: t.columns.map((v) => v),
        where: t.where.map((v) => v),
        sortBy: t.sortBy,
      },
    }, { disableLogging: false });
    // document, so 10,000 per column is every answer at the book's 10,000 documents (at most 10 columns)
    const documentSo10000 = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "answers",
      "ua:list_type": "OBJECT",
    }, { disableLogging: false });
    // Loop
    for (const loop of each(whichColumnsTheQuestion.result.ids, {
      captureIterations: true,
    })) {
      // One column's answers
      const oneColumnSAnswers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
          eq("properties_columnId", loop),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_answer",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          paginateBy: "OFFSET",
          limit: 10000,
          offset: 0,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
        fields: [
          "id",
          "properties.rowId",
          "properties.columnId",
          "properties.value",
          "properties.emptyKind",
          "properties.reviewState",
          "properties.num",
          "properties.date",
          "properties.cur",
          "properties.amt",
          "properties.opts",
          "properties.yn",
        ],
        includeTotalCount: false,
      }, { disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_add_items_to_list", {
        captureAddedItems: false,
        insertLocation: "END",
        itemsToAdd: oneColumnSAnswers.objects,
        listName: documentSo10000.items[0],
      }, { disableLogging: false });
    }
    // Filter, count and list
    const filterCountAndList = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          gate: {
            type: "object",
            additionalProperties: true,
          },
          cols: {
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
          answers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          columns: {
            type: "array",
            items: {},
          },
          where: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowNames: {
            type: "array",
            items: {},
          },
          onlyMine: {
            type: "boolean",
          },
          sortBy: {
            type: "object",
            additionalProperties: true,
          },
          limit: {
            type: "number",
          },
        },
      },
      code: "// LB | Review Table Chat Answers: the table's answers for a question asked beside it, counted from the cells, never from\n// the question's words (legal-review-chat.answer-from-the-table.r.table-answers-first-counted-cells-never).\n// Filters, sorts, counts and lists; a Review person's list holds only their own rows, while the count may cover the whole\n// table (conv.review-table-chat.r.can-ask-whole-table-clavia-may, r.a-review-person-cites-only-their-rows).\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x ->\n  if (x instanceof String && x.toString().trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.toString()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numL = { Object x -> x instanceof Number ? ((Number) x).longValue() : (str(x) ==~ /-?\\d+(\\.\\d+)?/ ? new BigDecimal(str(x)).longValue() : 0L) }\ndef props = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef norm = { Object n -> str(n).toLowerCase().replaceAll(/\\s+/, ' ') }\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n\n\nMap gate = asMap(v('gate'))\nString role = str(gate.role)\nString me = str(gate.myId)\nboolean review = role == 'review'\nList cols = asList(v('cols')).collect { props(it) }\nMap colById = [:]\ncols.each { colById[it.id] = it }\ndef findCol = { Object ref ->\n  String r = norm(ref)\n  if (!r) return null\n  cols.find { it.id == str(ref) } ?: cols.find { norm(it.name) == r } ?: cols.find { norm(it.name).contains(r) || r.contains(norm(it.name)) }\n}\n// which columns the answer reads: the asked ones, plus those the conditions and the sort name\nList asked = asList(v('columns')).collect { findCol(it) }\nList unknown = []\nasList(v('columns')).eachWithIndex { Object ref, int i -> if (asked[i] == null) unknown << str(ref) }\nList where = asList(v('where')).collect { asMap(it) }\nwhere.each { Map w -> Map c = findCol(w.column); if (c == null) unknown << str(w.column) else w.col = c }\nMap sortBy = asMap(v('sortBy'))\nMap sortCol = sortBy.column ? findCol(sortBy.column) : null\nif (sortBy.column && sortCol == null) unknown << str(sortBy.column)\nif (unknown) {\n  result = [ok: false, reason: 'NOT_FOUND', message: 'The table has no column called ' + unknown.unique().join(', ') + '. Its columns: ' + cols.collect { str(it.name) }.join(', ') + '.',\n            columnNames: cols.collect { str(it.name) }]\n  return result\n}\nList useCols = (asked.findAll { it != null } + where.collect { it.col } + (sortCol ? [sortCol] : [])).unique { it.id }\nif (useCols.size() > 10) { result = [ok: false, reason: 'TOO_MANY', message: 'Ask about at most 10 columns at a time.']; return result }\n\nList rows = asList(v('rows')).collect { props(it) }.findAll { it.deleted != true }\nMap ans = [:]\nasList(v('answers')).each { Object o -> Map a = props(o); ans[str(a.rowId) + ':' + str(a.columnId)] = a }\n\nString statusOf(String l) {\n  switch (l) {\n    case 'V': return 'verified'\n    case 'N': return 'needs review'\n    case 'F': return 'flagged'\n    case 'W': return 'waiting for Accept or Reject'\n    case 'A': return 'not verified yet'\n    case 'n': return 'Not found, not verified yet'\n    case 'x': return 'Not applicable, not verified yet'\n    case 'G': return 'being read'\n    case '!': return 'could not be read'\n    default: return 'not read yet'\n  }\n}\ndef letter = { Map r, Map c -> str(asMap(r.cs)[c.id]) }\ndef isRead = { String l -> l in ['A', 'N', 'V', 'F', 'W', 'n', 'x'] }\ndef optLabel = { Map c, Object key -> str(asMap(asList(c.options).find { str(asMap(it).key) == str(key) }).label) ?: str(key) }\n\n// one condition on one cell (the answer's typed keys; the words when the column has none)\ndef test = { Map w, Map r ->\n  Map c = w.col\n  String l = letter(r, c)\n  Map a = asMap(ans[r.id + ':' + c.id])\n  String op = str(w.op) ?: 'equals'\n  String val = str(w.value)\n  String type = str(c.answerType) ?: 'free-text'\n  switch (op) {\n    case 'isEmpty': return !isRead(l) || l in ['n', 'x']\n    case 'notEmpty': case 'present': return l in ['A', 'N', 'V', 'F', 'W'] && str(a.value)\n    case 'notFound': return l == 'n'\n    case 'notApplicable': return l == 'x'\n    case 'status':\n      switch (val) {\n        case 'verified': return l == 'V'\n        case 'needsReview': return l == 'N'\n        case 'flagged': return l == 'F'\n        case 'notVerified': return l in ['A', 'N', 'F', 'W', 'n', 'x']\n        case 'notRead': return !isRead(l)\n        case 'failed': return l == '!'\n        default: return false\n      }\n  }\n  if (!(l in ['A', 'N', 'V', 'F', 'W'])) return false\n  String words = str(a.value)\n  if (op == 'contains') return words.toLowerCase().contains(val.toLowerCase())\n  if (op == 'notContains') return !words.toLowerCase().contains(val.toLowerCase())\n  if (type in ['pick-one', 'pick-many', 'yes-no']) {\n    List have = type == 'yes-no' ? [str(a.yn) ?: (words ==~ /(?i)^yes\\b.*/ ? 'yes' : (words ==~ /(?i)^no\\b.*/ ? 'no' : ''))] :\n      (asList(a.opts) ?: asList(parseOptions(words, asList(c.options), type == 'pick-many'))).collect { optLabel(c, it).toLowerCase() }\n    List want = val.split(/\\s*[,;]\\s*/).collect { it.toLowerCase() }.findAll { it }\n    boolean hit = have.any { it in want }\n    return op == 'notEquals' ? !hit : hit\n  }\n  def cmpKey = { ->\n    if (type == 'date') return a.date != null ? numL(a.date) : parseDate(words)\n    if (type == 'number') return a.num != null ? (a.num as double) : parseNumber(words)\n    if (type == 'currency') { Map p = a.amt != null ? [cur: str(a.cur), amt: a.amt as double] : asMap(parseCurrency(words)); return p ? p : null }\n    return null\n  }\n  def mine = cmpKey()\n  def other = null\n  def other2 = null\n  if (type == 'date') { other = parseDate(val); other2 = parseDate(str(w.value2)) }\n  else if (type == 'number') { other = parseNumber(val); other2 = parseNumber(str(w.value2)) }\n  else if (type == 'currency') { other = parseCurrency(val); other2 = parseCurrency(str(w.value2)) }\n  if (op in ['equals', 'notEquals'] && (mine == null || other == null)) {\n    boolean same = norm(words) == norm(val)\n    return op == 'equals' ? same : !same\n  }\n  if (mine == null || other == null) return false\n  double x, y, y2 = 0\n  if (type == 'currency') {\n    // amounts compare only in one currency; others are left out and counted (answer-which-ones)\n    if (str(mine.cur) != str(other.cur)) return null\n    x = mine.amt as double; y = other.amt as double; y2 = other2 ? (other2.amt as double) : 0\n  } else { x = mine as double; y = other as double; y2 = other2 != null ? (other2 as double) : 0 }\n  switch (op) {\n    case 'equals': return x == y\n    case 'notEquals': return x != y\n    case 'gt': case 'after': return x > y\n    case 'gte': return x >= y\n    case 'lt': case 'before': return x < y\n    case 'lte': return x <= y\n    case 'between': return x >= y && x <= y2\n    default: return false\n  }\n}\n\n// rows named in the question (a counterparty, a document)\nList names = asList(v('rowNames')).collect { norm(it) }.findAll { it }\nList pool = rows\nList namesNotFound = []\nif (names) {\n  pool = rows.findAll { Map r -> String n = norm(r.name); names.any { n.contains(it) } }\n  namesNotFound = names.findAll { String nm -> !rows.any { norm(it.name).contains(nm) } }\n}\nif (v('onlyMine') == true) pool = pool.findAll { str(it.assigneeId) == me }\nint otherCurrency = 0\nList matched = pool.findAll { Map r ->\n  boolean ok = true\n  for (Map w in where) {\n    def t = test(w, r)\n    if (t == null) { otherCurrency++; ok = false; break }\n    if (!t) { ok = false; break }\n  }\n  ok\n}\n// rows not read yet in the columns asked (a reading still running, or stopped)\nint notReadYet = pool.count { Map r -> useCols.any { !isRead(letter(r, it)) && letter(r, it) != '!' } }\nif (sortCol) {\n  String type = str(sortCol.answerType)\n  def key = { Map r ->\n    Map a = asMap(ans[r.id + ':' + sortCol.id])\n    if (type == 'date') return a.date != null ? numL(a.date) : parseDate(str(a.value))\n    if (type == 'number') return a.num != null ? (a.num as double) : parseNumber(str(a.value))\n    if (type == 'currency') return a.amt != null ? (a.amt as double) : asMap(parseCurrency(str(a.value))).amt\n    return str(a.value).toLowerCase() ?: null\n  }\n  boolean desc = str(sortBy.dir) == 'desc'\n  matched = matched.sort { Map p, Map q ->\n    def x = key(p), y = key(q)\n    if (x == null && y == null) return numL(p.position) <=> numL(q.position)\n    if (x == null) return 1\n    if (y == null) return -1\n    int c = x <=> y\n    desc ? -c : c\n  }\n} else matched = matched.sort { numL(it.position) }\n\n// a Review person: counts over the whole table, rows listed and cited only their own\nList citable = review ? matched.findAll { str(it.assigneeId) == me } : matched\nint limit = Math.max(1, Math.min(50, (int) numL(v('limit') ?: 20)))\nList listed = citable.take(limit)\nList showCols = asked.findAll { it != null } ?: useCols\n// the document link opens the document at the answer the question is about (legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document): the column asked about, else\n// the one sorted by, else a condition's column, else the table's first answer column; the view jumps to its first citation\nMap docCol = asked.find { it != null } ?: sortCol ?: useCols.find { it != null } ?: cols.find { it.preview != true && it.deleted != true }\nint cited = 0, notVerified = 0\nList out = listed.collect { Map r ->\n  Map cells = [:]\n  showCols.each { Map c ->\n    String l = letter(r, c)\n    Map a = asMap(ans[r.id + ':' + c.id])\n    if (isRead(l)) { cited++; if (l != 'V') notVerified++ }\n    String words = l == 'n' ? 'Not found' : (l == 'x' ? 'Not applicable' : str(a.value))\n    cells[str(c.name)] = isRead(l) ? [value: words, state: statusOf(l), chip: '#rvt-cell/' + r.id + '/' + c.id] : [value: '', state: statusOf(l)]\n  }\n  Map row = [rowId: r.id, name: str(r.name), document: '#rvt-doc/' + r.id + (docCol ? '/' + docCol.id : ''), cells: cells]\n  if (str(r.assigneeId) == me) row.yours = true\n  row\n}\n// counts by option for pick lists and Yes / No, a sum per currency, over the matched rows\nList groups = []\nshowCols.each { Map c ->\n  String type = str(c.answerType)\n  if (type in ['pick-one', 'pick-many', 'yes-no']) {\n    Map by = [:]\n    matched.each { Map r ->\n      String l = letter(r, c)\n      Map a = asMap(ans[r.id + ':' + c.id])\n      List labels = []\n      if (l == 'n') labels = ['Not found']\n      else if (l == 'x') labels = ['Not applicable']\n      else if (!isRead(l)) labels = ['Not read yet']\n      else if (type == 'yes-no') labels = [str(a.yn) == 'yes' ? 'Yes' : (str(a.yn) == 'no' ? 'No' : str(a.value))]\n      else labels = (asList(a.opts) ?: asList(parseOptions(str(a.value), asList(c.options), type == 'pick-many'))).collect { optLabel(c, it) } ?: [str(a.value)]\n      labels.each { by[it] = (by[it] ?: 0) + 1 }\n    }\n    groups << [column: str(c.name), counts: by]\n  } else if (type == 'currency') {\n    Map sums = [:]\n    int counted = 0, notCounted = 0\n    matched.each { Map r ->\n      Map a = asMap(ans[r.id + ':' + c.id])\n      if (!(letter(r, c) in ['A', 'N', 'V', 'F', 'W'])) return\n      Map p = a.amt != null ? [cur: str(a.cur), amt: a.amt as double] : asMap(parseCurrency(str(a.value)))\n      if (p) { sums[p.cur] = (sums[p.cur] ?: 0d) + (p.amt as double); counted++ } else notCounted++\n    }\n    groups << [column: str(c.name), sums: sums, counted: counted, wordsThatCannotBeCompared: notCounted]\n  }\n}\nresult = [ok: true, role: role,\n  columns: useCols.collect { [id: it.id, name: str(it.name), answerType: str(it.answerType) ?: 'free-text'] },\n  documents: rows.size(), searched: pool.size(), matched: matched.size(),\n  matchedYours: review ? citable.size() : null,\n  listed: out.size(), more: Math.max(0, citable.size() - out.size()),\n  rows: out,\n  citedAnswers: cited, citedNotVerified: notVerified,\n  notReadYet: notReadYet,\n  otherCurrencyLeftOut: otherCurrency,\n  namesNotInTable: namesNotFound,\n  groups: groups,\n  onlyYourRowsListed: review]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: checkWhoTheCaller,
        cols: readTheTableS.objects.map((v) => v),
        rows: readTheTableS2.objects.map((v) => v),
        answers: documentSo10000.items.map((v) => v),
        columns: t.columns.map((v) => v),
        where: t.where.map((v) => v),
        rowNames: t.rowNames.map((v) => v),
        onlyMine: t.onlyMine,
        sortBy: t.sortBy,
        limit: t.limit,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      ne(filterCountAndList.result.ok, true),
    )) {
      // Callable
      return {
        success: false,
        reason: filterCountAndList.result.reason,
        message: filterCountAndList.result.message,
      };
    }
    // Callable
    return {
      success: true,
      answer: filterCountAndList.result,
    };
  },
);
