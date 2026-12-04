import { automation, callable, op, RUN, TRIGGER, and, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Reading Start",
    description: "Review Tables (legal-review-reading.start; ReviewTableApi.rerun, and called by Add Columns / Add Documents / other actions): makes one reading of a table for its columns (each after the columns it mentions) and rows, waiting its turn behind a running reading of the same table (FIFO), then starts LB | Review Table Reading Run. Gated: the owner, Edit and Legal Admins; never on an archived table.",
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
          reading: {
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
          },
          kind: {
            type: "string",
            title: "one of the 14 reading kinds; left out = a re-run worked out from the scope",
          },
          columnIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "the columns to read; left out = every column",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "the rows to read; left out = every row",
          },
          alsoVerified: {
            type: "boolean",
            title: "re-read the verified answers too (a re-run only)",
          },
          fromReadingId: {
            type: "string",
            title: "Read the other N: the stopped reading whose rest to read (kind read-the-rest)",
          },
        },
        required: [
          "tableId",
        ],
      },
    }),
  },
  (t) => {
    // Condition
    if (and(
      eq(t.tableId, ""),
    )) {
      // Callable
      return {
        success: false,
        reason: "BAD_INPUT",
        message: "Say which table.",
      };
    }
    // Who the caller is on the table, and which asked rows are still in it
    const whoTheCallerIs = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        rowIds: t.rowIds.map((v) => v),
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The table's columns
    const theTableSColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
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
        limit: 200,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.mentionedColumns",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // A reading of this table that runs now
    const aReadingOfThis = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_state", "running"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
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
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // How many documents the table has
    const howManyDocumentsThe = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        ne("properties_deleted", true),
      ),
      object_type: "legal_review_row",
    }, { disableLogging: false });
    // Read the other N: the stopped reading
    const readTheOtherN = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: `=IF(ISBLANK(${t.fromReadingId}), "-", ${t.fromReadingId})`,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Who may start it, what it reads, its total
    const whoMayStartIt = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          ok: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          record: {
            type: "object",
            additionalProperties: true,
          },
          state: {
            type: "string",
          },
          readingId: {
            type: "string",
          },
          restOf: {
            type: "string",
          },
          total: {
            type: "number",
          },
          columns: {
            type: "array",
            items: {
              type: "string",
            },
          },
          kind: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        properties: {
          gate: {
            type: "object",
            additionalProperties: true,
          },
          cols: {
            type: "object",
            additionalProperties: true,
          },
          running: {
            type: "object",
            additionalProperties: true,
          },
          tableId: {
            type: "string",
          },
          kind: {
            type: "string",
          },
          columnIds: {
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
          alsoVerified: {
            type: "boolean",
          },
          rowCount: {
            type: "number",
          },
          now: {
            type: "number",
          },
          from: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// ---- shared helpers (Review Tables reading) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }\n// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)\ndef letterOf = { Map a ->\n  if (!a) return ''\n  if (a.hasWaiting == true) return 'W'\n  if (a.reviewState == 'verified') return 'V'\n  if (a.reviewState == 'flagged') return 'F'\n  if (a.needsReview == true) return 'N'\n  if (a.emptyKind == 'not-found') return 'n'\n  if (a.emptyKind == 'not-applicable') return 'x'\n  if (!str(a.value)) return ''\n  return 'A'\n}\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n// ---- end helpers ----\n// legal-review-reading.start: who may start it, which columns (each after the columns it mentions) and rows, its total\nMap gate = asMap(v('gate'))\nList cols = recs(v('cols')).findAll { it.deleted != true }\nList running = recs(v('running'))\nString kindIn = str(v('kind'))\nList colIds = asList(v('columnIds')).collect { str(it) }.findAll { it }.unique()\nList rowIdsIn = asList(v('rowIds')).collect { str(it) }.findAll { it }.unique()\nboolean alsoVerified = v('alsoVerified') == true || str(v('alsoVerified')) == 'true'\nlong rowCount = (v('rowCount') ?: 0) as long\nlong now = (v('now') ?: System.currentTimeMillis()) as long\nString me = str(gate.myId)\ndef fail = { String r, String m -> [ok: 'no', reason: r, message: m] }\nif (gate.success != true) return fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nString role = str(gate.role)\nif (gate.readOnly == true) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it is read.')\n// the owner, Edit and Legal Admins run readings (legal-review-table.r.what-each-role-can-do)\nif (!(role in ['owner', 'admin', 'edit'])) return fail('NOT_ALLOWED', 'You can’t run Clavia on this table.')\nList KINDS = ['new-column', 'new-rows', 'preview', 'run-preview', 'preview-again', 'rerun-column', 'rerun-row', 'rerun-rows', 'rerun-answer',\n              'rerun-after-an-instruction', 'update-changed-files', 'better-copy', 'duplicate', 'read-the-rest']\nString kind = kindIn\nif (!kind) {\n  // the browser's rerun(scope): a column, a row, ticked rows, or one answer\n  if (colIds.size() == 1 && rowIdsIn.size() == 1) kind = 'rerun-answer'\n  else if (colIds && !rowIdsIn) kind = 'rerun-column'\n  else if (rowIdsIn.size() == 1) kind = 'rerun-row'\n  else if (rowIdsIn) kind = 'rerun-rows'\n}\nif (!(kind in KINDS)) return fail('BAD_INPUT', 'Say what to read.')\n// Read the other N (legal-review-reading.read-the-rest): the stopped reading's columns, for the documents it did not reach,\n// read as that reading would have read them; a second press starts nothing (r.a-second-press-reads-nothing-twice)\nMap from = rec(v('from'))\nif (kind == 'read-the-rest') {\n  if (!from.id || str(from.tableId) != str(v('tableId'))) return fail('NOT_FOUND', 'This reading is no longer there.')\n  if (str(from.state) != 'stopped') return fail('BAD_INPUT', 'Only a stopped reading has documents left to read.')\n  if (str(from.restReadingId)) return [ok: 'existing', readingId: str(from.restReadingId)]\n  colIds = asList(from.columns).collect { str(it) }\n  Map fr = asMap(from.rows)\n  rowIdsIn = fr.all == true ? [] : asList(fr.ids).collect { str(it) }\n}\nif (colIds.size() > 100) return fail('TOO_MANY', 'A table has at most 100 columns.')\nif (rowIdsIn.size() > 10000) return fail('TOO_MANY', 'A table has at most 10,000 documents.')\nMap byId = [:]\ncols.each { byId[it.id] = it }\n// no columns named: every column of the table (new rows, a duplicate, a better copy, a re-run of rows)\nList pick = colIds ? colIds.findAll { byId.containsKey(it) } : cols.collect { it.id }\nif (colIds && !pick) return fail('NOT_FOUND', 'Those columns are no longer in the table.')\n// a column is read after the columns it mentions (stable: otherwise the table's order)\nList ordered = []\nSet seen = new HashSet()\ndef visit\nvisit = { String id, int depth ->\n  if (seen.contains(id) || depth > 100) return\n  seen << id\n  asList(byId[id]?.mentionedColumns).collect { str(it) }.each { m -> if (pick.contains(m)) visit(m, depth + 1) }\n  ordered << id\n}\npick.each { visit(it, 0) }\nMap rows\nlong total\nif (rowIdsIn) {\n  List gone = kind == 'read-the-rest' ? [] : asList(gate.rowsMissing).collect { str(it) }\n  List ids = rowIdsIn.findAll { !gone.contains(it) }\n  if (!ids) return fail('NOT_FOUND', 'Those documents are no longer in the table.')\n  rows = [ids: ids]; total = ids.size()\n} else {\n  rows = [all: true]; total = rowCount\n}\nMap rest = [:]\nif (kind == 'read-the-rest') {\n  // N counts what is left at the press; Answer Row leaves out the cells the stopped reading wrote, and the cells another\n  // reading wrote since the Stop (r.leaves-out-what-is-gone-or-read-since)\n  total = Math.max(0L, ((from.total ?: 0) as long) - ((from.readRows ?: 0) as long))\n  if (!rowIdsIn) total = Math.min(total, rowCount)\n  alsoVerified = from.rereadVerified == true\n  rest = [restOf: str(from.id), restKind: str(from.kind), restSince: (from.updatedAt ?: now) as long]\n}\n// a reading with no cell to read is not made (legal-review-reading.start.r.a-reading-with-nothing-to-read)\nif (!ordered || total == 0) return [ok: 'none']\nString readAs = str(rest.restKind) ?: kind\nboolean rerun = readAs.startsWith('rerun') || readAs == 'update-changed-files'\nMap record = [tableId: str(v('tableId')), kind: kind, columns: ordered, rows: rows, state: 'waiting', startedBy: me, total: total,\n              changed: 0, toChoose: 0, rereadVerified: rerun && alsoVerified, startedOn: now, updatedAt: now] + rest\nreturn [ok: 'yes', record: record, state: running ? 'waiting' : 'running', total: total, columns: ordered, kind: kind, restOf: str(rest.restOf)]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        cols: theTableSColumns,
        running: aReadingOfThis,
        tableId: t.tableId,
        kind: t.kind,
        alsoVerified: t.alsoVerified,
        rowCount: howManyDocumentsThe.count,
        now: RUN.currentTime,
        from: readTheOtherN,
        columnIds: t.columnIds.map((v) => v),
        rowIds: t.rowIds.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whoMayStartIt.result.ok, "no"),
    )) {
      // Callable
      return {
        success: false,
        reason: whoMayStartIt.result.reason,
        message: whoMayStartIt.result.message,
      };
    }
    // Condition
    if (and(
      eq(whoMayStartIt.result.ok, "none"),
    )) {
      // Callable
      return {
        success: true,
        message: "Nothing to read.",
      };
    }
    // Read the other N pressed again: the rest is already being read
    if (and(
      eq(whoMayStartIt.result.ok, "existing"),
    )) {
      // Callable
      return {
        success: true,
        reading: {
          readingId: whoMayStartIt.result.readingId,
          kind: "read-the-rest",
          state: "waiting",
          read: 0,
          total: 0,
          columns: [],
        },
      };
    }
    // The reading, waiting its turn
    const theReadingWaitingIts = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
      useRawPayload: true,
      writeThroughSessionVariables: false,
      rawPayload: whoMayStartIt.result.record,
      object_type: "legal_review_reading",
      skipIfBlank: false,
      inlineRefresh: false,
      skipSchemaValidation: true,
      useUuid: false,
      batching: false,
    }, { disableLogging: false });
    // The stopped reading's rest is this reading (a second press starts nothing)
    if (and(
      ne(whoMayStartIt.result.restOf, ""),
    )) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_reading",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: [
          {
            id: whoMayStartIt.result.restOf,
            updateFields: [
              {
                fieldName: "properties.restReadingId",
                actionType: "SET",
                setValue: theReadingWaitingIts.id,
              },
            ],
          },
        ],
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Start the table's readings in turn (in the background)
    op("callables", "callables_call_automation", {
      automationId: "6b11579c8a158724af00a881",
      distributeLoad: false,
      inheritParentRuntimeConnections: false,
      synchronous: false,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        appId: RUN.applicationId,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Tell everyone with the table open
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          kind: {
            type: "string",
          },
        },
        required: [],
      },
      topicName: `legal_review_table_${t.tableId}`,
      applicationId: RUN.applicationId,
      parameters: {
        tableId: t.tableId,
        kind: "reading",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      reading: {
        readingId: theReadingWaitingIts.id,
        kind: whoMayStartIt.result.kind,
        state: whoMayStartIt.result.state,
        read: 0,
        total: whoMayStartIt.result.total,
        columns: whoMayStartIt.result.columns,
      },
    };
  },
);
