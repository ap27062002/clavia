import { automation, callable, op, RUN, TRIGGER, and, each, eq, gt, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Answer Row",
    description: "Review Tables, internal (a child of LB | Review Table Reading Run): reads ONE row of a running reading. Gets the file text once, asks the model for up to 10 columns per call in mention order (a column after the columns it mentions, their answers passed in), applies the re-run outcomes (legal-review-answer.read / .reread), writes answers + typed keys, details, history lines and the row's cell letters, and sends one live event. A failed call is tried once more, then the cell counts as not read. Not for the browser.",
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
          rowId: {
            type: "string",
          },
          skipped: {
            type: "boolean",
          },
          counts: {
            type: "object",
            additionalProperties: true,
          },
          startedAt: {
            type: "number",
          },
          endedAt: {
            type: "number",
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
          rowId: {
            type: "string",
          },
          readingId: {
            type: "string",
          },
          appId: {
            type: "string",
          },
        },
        required: [
          "tableId",
          "rowId",
          "readingId",
        ],
      },
    }),
  },
  (t) => {
    // The reading
    const theReading = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.readingId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The row
    const theRow = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.rowId,
      readThroughSessionVariables: false,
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
        "properties.name",
        "properties.prompt",
        "properties.answerType",
        "properties.options",
        "properties.mentionedColumns",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The row's answers before reading (mentioned answers; cells a first reading leaves as they are)
    const theRowSAnswers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_rowId", t.rowId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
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
    // The reader agent's model
    const theReaderAgentS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", "e_6b113846592ad16c7bbb8757"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "ai_agent",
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
        "properties.topicExecutionSettings.topicExecutionModel",
      ],
      includeTotalCount: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // What this row reads, in mention order, cut into model calls
    const whatThisRowReads = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          go: {
            type: "string",
          },
          why: {
            type: "string",
          },
          cat: {
            type: "string",
          },
          kind: {
            type: "string",
          },
          targets: {
            type: "array",
            items: {
              type: "string",
            },
          },
          skipped: {
            type: "array",
            items: {
              type: "string",
            },
          },
          batches: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          names: {
            type: "object",
            additionalProperties: true,
          },
          modelId: {
            type: "string",
          },
          rereadVerified: {
            type: "string",
          },
          prevLetters: {
            type: "object",
            additionalProperties: true,
          },
          restore: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      input: {
        type: "object",
        properties: {
          reading: {
            type: "object",
            additionalProperties: true,
          },
          row: {
            type: "object",
            additionalProperties: true,
          },
          cols: {
            type: "object",
            additionalProperties: true,
          },
          ans0: {
            type: "object",
            additionalProperties: true,
          },
          agent: {
            type: "object",
            additionalProperties: true,
          },
          tableId: {
            type: "string",
          },
          rowId: {
            type: "string",
          },
        },
      },
      code: "// ---- shared helpers (Review Tables reading) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }\n// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)\ndef letterOf = { Map a ->\n  if (!a) return ''\n  if (a.hasWaiting == true) return 'W'\n  if (a.reviewState == 'verified') return 'V'\n  if (a.reviewState == 'flagged') return 'F'\n  if (a.needsReview == true) return 'N'\n  if (a.emptyKind == 'not-found') return 'n'\n  if (a.emptyKind == 'not-applicable') return 'x'\n  if (!str(a.value)) return ''\n  return 'A'\n}\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n// ---- end helpers ----\n\n// What this row reads: the reading's columns still in the table, in mention order, cut into model calls\nMap rd = rec(v('reading'))\nMap row = rec(v('row'))\nString tableId = str(v('tableId'))\nString rowId = str(v('rowId'))\nList cols = recs(v('cols'))\nList ans0 = recs(v('ans0'))\nMap agent = asMap(asList(asMap(v('agent')).objects)[0])\nString modelId = str(asMap(asMap(agent.properties).topicExecutionSettings).topicExecutionModel) ?: 'e_69b9900c5739ad5159baa133'\n// legal-review-reading.start.r.each-cell-is-read-by-the-model (dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns):\n// a smaller model reads Date, Number, Single select, Multi-select and Yes / No; the chat's model reads Free text.\n// Currency is not in the decision's list (it may hold a rule in words), so the chat's model reads it (asked of the PM).\nString SMALL_MODEL = 'e_69b549c736087f520ed91276' // Claude Haiku 4.5 (Bedrock)\nList FIXED = ['date', 'number', 'pick-one', 'pick-many', 'yes-no']\ndef modelFor = { Map c -> FIXED.contains(str(c.answerType)) ? SMALL_MODEL : modelId }\nif (!rd.id || str(rd.tableId) != tableId) return [go: 'no', why: 'reading not found']\nif (str(rd.state) != 'running') return [go: 'no', why: 'reading is ' + str(rd.state)]\nif (!row.id || str(row.tableId) != tableId || row.deleted == true) return [go: 'no', why: 'row removed']\n// Read the other N reads as the stopped reading would have (legal-review-reading.read-the-rest)\nString kind = str(rd.restKind) ?: str(rd.kind)\nString restOf = str(rd.restOf)\nlong restSince = (rd.restSince ?: 0) as long\nList RERUN = ['rerun-column', 'rerun-row', 'rerun-rows', 'rerun-answer', 'rerun-after-an-instruction', 'update-changed-files']\nList OVERWRITE = ['better-copy', 'preview-again']\nString cat = RERUN.contains(kind) ? 'rerun' : (OVERWRITE.contains(kind) ? 'overwrite' : 'first')\nMap byId = [:]\ncols.each { c -> if (c.deleted != true) byId[c.id] = c }\nMap answered = [:]\nans0.each { a -> answered[str(a.columnId)] = a }\n// the reading's columns that are still there, in its order (a removed column leaves the reading)\nList want = asList(rd.columns).collect { str(it) }.findAll { byId.containsKey(it) }\n// a first reading leaves a cell that already has an answer as it is (Run on a preview keeps its 5 answers)\n// a cell this reading already wrote (a reading picked up again after its runner stopped) is not read twice\nList doneHere = want.findAll { str(answered[it]?.readingId) == str(rd.id) || (restOf && str(answered[it]?.readingId) == restOf) }\n// the rest leaves out a cell another reading wrote since the Stop (r.leaves-out-what-is-gone-or-read-since)\nif (restOf) doneHere += want.findAll { c -> Map a = answered[c]; a && !doneHere.contains(c) && str(a.readingId) && ((a.updatedAt ?: 0) as long) > restSince }\nList skipped = cat == 'first' ? want.findAll { answered.containsKey(it) && !doneHere.contains(it) } : []\nList targets = want.findAll { !skipped.contains(it) && !doneHere.contains(it) }\n// mention levels: a column is read after the columns it mentions that this row also reads\nMap level = [:]\nboolean moved = true\ntargets.each { level[it] = 0 }\nint guard = 0\nwhile (moved && guard < 200) {\n  moved = false; guard++\n  targets.each { id ->\n    asList(byId[id].mentionedColumns).collect { str(it) }.each { m ->\n      if (level.containsKey(m) && level[m] + 1 > level[id] && level[m] + 1 < 100) { level[id] = level[m] + 1; moved = true }\n    }\n  }\n}\nList batches = []\n(0..(targets ? (targets.collect { level[it] }.max()) : -1)).each { lv ->\n  List ids = targets.findAll { level[it] == lv }\n  // one model call per model: the fixed-answer columns of a level together, then its Free text columns\n  [SMALL_MODEL, modelId].unique().each { mid ->\n  ids.findAll { modelFor(byId[it]) == mid }.collate(10).each { part ->\n    batches << [level: lv, modelId: mid, columns: part.collect { id ->\n      Map c = byId[id]\n      [columnId: id, name: str(c.name), prompt: str(c.prompt), answerType: str(c.answerType) ?: 'free-text',\n       options: asList(c.options).collect { asMap(it) }, mentions: asList(c.mentionedColumns).collect { str(it) }]\n    }]\n  }\n  }\n}\nMap names = [:]\ncols.each { c -> names[c.id] = str(c.name) }\nreturn [go: targets ? 'yes' : 'none', why: targets ? '' : 'nothing to read', cat: cat, kind: kind, targets: targets, skipped: skipped,\n        batches: batches, names: names, modelId: modelId, rereadVerified: rd.rereadVerified == true ? 'yes' : 'no',\n        prevLetters: targets.collectEntries { [(it): letterOf(answered[it])] },\n        restore: (doneHere + skipped).collectEntries { [(it): letterOf(answered[it])] }]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        reading: theReading,
        row: theRow,
        cols: theTableSColumns,
        ans0: theRowSAnswers,
        agent: theReaderAgentS,
        tableId: t.tableId,
        rowId: t.rowId,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whatThisRowReads.result.go, "no"),
    )) {
      // Callable
      return {
        success: true,
        skipped: true,
        rowId: t.rowId,
        message: whatThisRowReads.result.why,
      };
    }
    // Shared state of this row: what it has read so far
    const sharedStateOfThis = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      unreadable: "no",
      docName: "",
      state: {},
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whatThisRowReads.result.go, "yes"),
    )) {
      // The file's text, read once for every column
      const theFileSText = op("callables", "callables_call_automation", {
        automationId: "6b11531dbd4e1d2f5de9bd06",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          rowId: t.rowId,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: sharedStateOfThis.docName,
            value: theFileSText.name,
          },
        ],
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(theFileSText.unreadable, true),
      )) {
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: sharedStateOfThis.unreadable,
              value: "yes",
            },
          ],
        }, { disableLogging: false });
      } else {
        // The table's standing instructions
        const theTableSStanding = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_tableId", t.tableId),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "legal_review_instruction",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          sortBy: [
            {
              field: "properties_number",
              order: "ASC",
            },
          ],
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 100,
          },
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
          fields: [
            "properties.number",
            "properties.rule",
          ],
          includeTotalCount: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Loop
        for (const loop of each(whatThisRowReads.result.batches, {
          captureIterations: true,
        })) {
          // The model's message for this call
          const theModelSMessage = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              type: "object",
              properties: {
                message: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: true,
                  },
                },
                chars: {
                  type: "number",
                },
                cut: {
                  type: "string",
                },
                columnIds: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                instructions: {
                  type: "number",
                },
              },
            },
            input: {
              type: "object",
              properties: {
                batch: {
                  type: "object",
                  additionalProperties: true,
                },
                docText: {
                  type: "string",
                },
                docName: {
                  type: "string",
                },
                instr: {
                  type: "object",
                  additionalProperties: true,
                },
                ans0: {
                  type: "object",
                  additionalProperties: true,
                },
                acc: {
                  type: "object",
                  additionalProperties: true,
                },
                names: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
            code: "// ---- shared helpers (Review Tables reading) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }\n// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)\ndef letterOf = { Map a ->\n  if (!a) return ''\n  if (a.hasWaiting == true) return 'W'\n  if (a.reviewState == 'verified') return 'V'\n  if (a.reviewState == 'flagged') return 'F'\n  if (a.needsReview == true) return 'N'\n  if (a.emptyKind == 'not-found') return 'n'\n  if (a.emptyKind == 'not-applicable') return 'x'\n  if (!str(a.value)) return ''\n  return 'A'\n}\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n// ---- end helpers ----\n\n// The model's message for one call: the table's instructions, the whole document, the mentioned answers, the columns\nMap batch = asMap(v('batch'))\nList cols = asList(batch.columns)\nString text = str(v('docText'))\nString docName = str(v('docName'))\nList instr = recs(v('instr')).sort { (it.number ?: 0) as int }\nMap names = asMap(v('names'))\nMap acc = asMap(asMap(v('acc')).answers)\nMap existing = [:]\nrecs(v('ans0')).each { a -> existing[str(a.columnId)] = a }\ndef shown = { Map a ->\n  if (!a) return null\n  if (a.emptyKind == 'not-found') return 'Not found'\n  if (a.emptyKind == 'not-applicable') return 'Not applicable'\n  return str(a.value) ?: null\n}\nMap mentioned = [:]\ncols.each { c ->\n  asList(asMap(c).mentions).each { m ->\n    String id = str(m)\n    def val = acc.containsKey(id) ? shown(asMap(acc[id])) : shown(existing[id])\n    String nm = str(names[id]) ?: id\n    mentioned[nm] = val ?: 'Not read yet'\n  }\n}\n// a very long file is cut at 600,000 characters (about 150,000 tokens); the cut is said to the model\nint MAX = 600000\nboolean cut = text.length() > MAX\nString body = cut ? text.substring(0, MAX) + '\\n[[The rest of the document was cut: it is too long to read in one call.]]' : text\nStringBuilder sb = new StringBuilder()\nsb.append('TABLE INSTRUCTIONS:\\n')\nif (instr) { instr.eachWithIndex { it, i -> sb.append(i + 1).append('. ').append(str(it.rule)).append('\\n') } } else { sb.append('(none)\\n') }\nsb.append('\\nDOCUMENT: ').append(docName).append('\\n').append(body).append('\\n')\nsb.append('\\nANSWERS ALREADY ON THIS ROW:\\n').append(mentioned ? groovy.json.JsonOutput.toJson(mentioned) : '(none)').append('\\n')\nsb.append('\\nCOLUMNS:\\n')\nsb.append(groovy.json.JsonOutput.toJson(cols.collect { c -> Map cm = asMap(c)\n  Map o = [columnId: cm.columnId, name: cm.name, prompt: cm.prompt, answerType: cm.answerType]\n  if (cm.answerType in ['pick-one', 'pick-many']) o.options = asList(cm.options).collect { str(asMap(it).label) }\n  o }))\nreturn [message: [[role: 'user', content: [[type: 'text', text: sb.toString()]]]], chars: sb.length(), cut: cut ? 'yes' : 'no',\n        columnIds: cols.collect { str(asMap(it).columnId) }, instructions: instr.size()]\n",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              batch: loop,
              docText: theFileSText.text,
              docName: theFileSText.name,
              instr: theTableSStanding,
              ans0: theRowSAnswers,
              acc: sharedStateOfThis.state,
              names: whatThisRowReads.result.names,
            },
          }, { disableLogging: false });
          // Ask the model
          const askTheModel = op("callables", "callables_call_automation", {
            automationId: "66ac70650f725f5b425d12d8",
            runtimeConnections: {},
            inheritParentRuntimeConnections: false,
            synchronous: true,
            version: "-1",
            parameters: {
              logProbs: false,
              maxTokens: 8000,
              temperature: 0,
              message: theModelSMessage.result.message.map((v) => ({
                content: {
                  "ua:type": "mappedArray",
                  source: v.content,
                  items: v.content[0],
                },
                role: v.role,
              })),
              modelId: loop.modelId,
              parentExecutionId: RUN.executionId,
              parentType: "LB | Review Table Answer Row",
              parentWorkflowId: RUN.workflowId,
              responseFormat: {
                type: "json_object",
              },
              systemPrompt: "You are Clavia's review table reader. You read ONE legal document and answer a few columns of a review table for it.\nYou answer with ONE JSON object and nothing else.\n\n## What you are given (in the user message)\n- TABLE INSTRUCTIONS: standing rules for this table. Follow every one of them in every answer.\n- DOCUMENT: the whole text of the row's file. Pages are marked [[Page N]].\n- ANSWERS ALREADY ON THIS ROW: the answers of other columns of the same document that a column's prompt mentions (@Name).\n- COLUMNS: the columns to answer, in order. Each has columnId, name, prompt, answerType and, for a pick list, its options.\n\n## How you read\n- Read the whole document: body, schedules, annexes, everything in it. Answer each column from this document alone:\n  never from another document, from what such contracts usually say, or from general knowledge.\n- Follow the column's prompt, its answer type and its options, and the table instructions.\n- When a prompt mentions other columns, take their answers from ANSWERS ALREADY ON THIS ROW, check them against the\n  document, work the answer out, and show the working in the reasoning. When a mentioned answer is Not found or Not\n  applicable, the worked-out answer is Not found or Not applicable too, and the reasoning says why (for example: There is\n  no notice period, so there is no notice deadline.).\n- Month arithmetic keeps to the month's end: 31 Jan less 2 months is 30 Nov.\n- Never state a figure you did not read in the document or work out from figures read in it.\n- No place in the document to cite means no value: the answer is Not found.\n\n## How each answer type is written (value)\n- free-text: one or two plain sentences that answer the prompt, the key figure first.\n- date: one date written as 30 Jun 2027. When the document gives a rule instead of a date, write the date the rule works\n  out to, and put the rule in the reasoning.\n- number: the number with its unit as the document puts it, such as 90 days or 3 years.\n- currency: the amount with its ISO currency code, such as USD 627,000. When the document gives no figure, write the\n  rule in words, such as 12 months of fees.\n- pick-one: exactly one option label, copied exactly from the options.\n- pick-many: every option label that applies, copied exactly, joined with \", \".\n- yes-no: Yes or No, nothing else.\n- For a pick list, never write a value outside the options; when no option fits, the answer is Not applicable.\n\n## Empty answers\n- Not found: the document does not say what the column asks. value \"\", emptyKind \"not-found\". Reasoning such as\n  This contract has no clause on <topic>., saying where you looked.\n- Not applicable: the question does not apply to this document (for example a notice period on a fixed-term contract\n  that does not renew). value \"\", emptyKind \"not-applicable\". Never write Not found for this. An answer like\n  None (doesn't renew) is Not applicable.\n- An empty answer still cites, with citation numbers, each place you looked.\n\n## Reasoning and citations\n- reasoning: a few sentences: what the document says, where, and how you got from those words to the answer; what else\n  you checked (schedules, amendments) and what you found there; what you are not sure of.\n- End every fact in the reasoning with its citation number in square brackets before the full stop, like this [1].\n  Never start a line with a citation.\n- citations: one entry per number: {\"number\": 1, \"clause\": \"6\", \"heading\": \"Liability\", \"page\": 3, \"quote\": \"<the exact\n  words from the document>\"}. quote is copied word for word. page is the [[Page N]] the words are on (leave it out when\n  the document has no page marks). clause and heading as the document numbers and titles them, or leave them out.\n\n## Needs review (needsReview true), and say which case in the reasoning\nSet needsReview true when any of these holds, and name the case in the reasoning:\n1. the document allows two answers (also fill twoAnswers);\n2. the words the answer rests on are unclear, or two parts of the document say different things;\n3. the answer is found only in a schedule, a side letter or what looks like an amendment;\n4. the answer comes from a page whose text is hard to read (garbled or broken text);\n5. a mentioned answer it rests on looks wrong against the document;\n6. nothing is found where the column expects an answer (for example no notice period in a contract that renews):\n   write Not found and set needsReview true.\nOtherwise needsReview is false. Never give a confidence number.\n\n## Two answers\nWhen the document allows two answers, set value to the first, needsReview true, and twoAnswers to both:\n[{\"value\": \"...\", \"clause\": \"...\", \"page\": 2}, {\"value\": \"...\", \"clause\": \"...\", \"page\": 7}].\n\n## Output (strict JSON, nothing before or after it)\n{\"answers\": [\n  {\"columnId\": \"<as given>\", \"value\": \"<text or empty>\", \"emptyKind\": \"none\" | \"not-found\" | \"not-applicable\",\n   \"needsReview\": true | false, \"reasoning\": \"<text with [n] marks>\",\n   \"citations\": [{\"number\": 1, \"clause\": \"\", \"heading\": \"\", \"page\": 1, \"quote\": \"\"}],\n   \"twoAnswers\": [{\"value\": \"\", \"clause\": \"\", \"page\": 1}]}\n]}\n- One entry per column given, in the order given, with the columnId exactly as given. twoAnswers only when there are two.\n- emptyKind is \"none\" whenever value is not empty.\n",
            },
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
          // Keep what it read
          const keepWhatItRead = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              type: "object",
              properties: {
                ok: {
                  type: "string",
                },
                err: {
                  type: "string",
                },
                acc: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
            input: {
              type: "object",
              properties: {
                llm: {
                  type: "object",
                  additionalProperties: true,
                },
                batch: {
                  type: "object",
                  additionalProperties: true,
                },
                acc: {
                  type: "object",
                  additionalProperties: true,
                },
                last: {
                  type: "string",
                },
              },
            },
            code: "// ---- shared helpers (Review Tables reading) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }\n// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)\ndef letterOf = { Map a ->\n  if (!a) return ''\n  if (a.hasWaiting == true) return 'W'\n  if (a.reviewState == 'verified') return 'V'\n  if (a.reviewState == 'flagged') return 'F'\n  if (a.needsReview == true) return 'N'\n  if (a.emptyKind == 'not-found') return 'n'\n  if (a.emptyKind == 'not-applicable') return 'x'\n  if (!str(a.value)) return ''\n  return 'A'\n}\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n// ---- end helpers ----\n\n// Read the model's JSON answer for one call, keep what follows the column's type, and add it to what this row has read\nMap llm = asMap(v('llm'))\nMap batch = asMap(v('batch'))\nMap acc = asMap(asMap(v('acc')))\nboolean last = str(v('last')) == 'yes'\nMap answers = new LinkedHashMap(asMap(acc.answers))\nList failed = new ArrayList(asList(acc.failed))\nint calls = ((acc.calls ?: 0) as int) + 1\nMap usage = llm.inputTokens != null ? llm : asMap(llm.usage ?: asMap(llm.result).usage)\nlong inTok = ((acc.inTok ?: 0) as long) + ((usage.inputTokens ?: usage.input_tokens ?: usage.promptTokens ?: usage.prompt_tokens ?: 0) as long)\nlong outTok = ((acc.outTok ?: 0) as long) + ((usage.outputTokens ?: usage.output_tokens ?: usage.completionTokens ?: usage.completion_tokens ?: 0) as long)\nString raw = str(llm.llmResponse)\nMap parsed = [:]\nString err = ''\ntry {\n  String s = raw.replaceAll(/(?s)^```(?:json)?\\s*/, '').replaceAll(/(?s)\\s*```\\s*$/, '')\n  int a = s.indexOf('{'); int b = s.lastIndexOf('}')\n  if (a >= 0 && b > a) s = s.substring(a, b + 1)\n  parsed = asMap(new groovy.json.JsonSlurper().parseText(s))\n} catch (Exception e) { err = 'not JSON: ' + e.getMessage() }\nMap got = [:]\nasList(parsed.answers).each { x -> Map m = asMap(x); if (str(m.columnId)) got[str(m.columnId)] = m }\nList missing = []\nasList(batch.columns).each { c ->\n  Map col = asMap(c)\n  String id = str(col.columnId)\n  Map m = got[id]\n  if (!m) { missing << id; return }\n  String type = str(col.answerType)\n  String value = str(m.value)\n  String empty = str(m.emptyKind)\n  if (!(empty in ['none', 'not-found', 'not-applicable'])) empty = 'none'\n  boolean nr = m.needsReview == true || str(m.needsReview) == 'true'\n  String reasoning = str(m.reasoning)\n  if (empty != 'none') value = ''\n  if (empty == 'none' && !value) empty = 'not-found'\n  // a pick list never holds a value outside its options; Yes / No is Yes or No (conv.review-reading)\n  if (empty == 'none' && type in ['pick-one', 'pick-many']) {\n    List labels = asList(col.options).collect { str(asMap(it).label) }\n    List keep = []\n    (type == 'pick-many' ? value.split(/\\s*[,;]\\s*/) as List : [value]).each { p ->\n      String hit = labels.find { it.equalsIgnoreCase(str(p)) }\n      if (hit && !keep.contains(hit)) keep << hit\n    }\n    if (!keep) { empty = 'not-applicable'; value = ''; nr = true; reasoning = (reasoning + ' No option of the column fits what the document says.').trim() }\n    else value = keep.join(', ')\n  }\n  if (empty == 'none' && type == 'yes-no') {\n    if (value ==~ /(?i)^yes\\b.*/) value = 'Yes' else if (value ==~ /(?i)^no\\b.*/) value = 'No' else { empty = 'not-found'; value = ''; nr = true }\n  }\n  List cites = asList(m.citations).collect { ci -> Map cm = asMap(ci)\n    Map o = [number: (cm.number ?: 0) as int, quote: str(cm.quote)]\n    if (str(cm.clause)) o.clause = str(cm.clause)\n    if (str(cm.heading)) o.heading = str(cm.heading)\n    if (cm.page != null && str(cm.page) ==~ /\\d+/) o.page = str(cm.page) as int\n    o }\n  List two = asList(m.twoAnswers).collect { ta -> Map tm = asMap(ta)\n    Map o = [value: str(tm.value)]\n    if (str(tm.clause)) o.clause = str(tm.clause)\n    if (tm.page != null && str(tm.page) ==~ /\\d+/) o.page = str(tm.page) as int\n    o }.findAll { it.value }\n  if (two.size() >= 2) nr = true else two = []\n  answers[id] = [value: value, emptyKind: empty, needsReview: nr, reasoning: reasoning, citations: cites, twoAnswers: two]\n  failed.remove(id)\n}\nboolean ok = parsed && missing.isEmpty()\nif (!ok && last) { missing.each { if (!failed.contains(it)) failed << it } }\nif (!ok && !last) { missing.each { answers.remove(it) } }\nreturn [ok: ok ? 'yes' : 'no', err: err ?: (missing ? 'missing ' + missing.join(',') : ''),\n        acc: [answers: answers, failed: failed, calls: calls, inTok: inTok, outTok: outTok]]\n",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              llm: askTheModel,
              batch: loop,
              acc: sharedStateOfThis.state,
              last: "no",
            },
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: sharedStateOfThis.state,
                value: keepWhatItRead.result.acc,
              },
            ],
          }, { disableLogging: false });
          // Condition
          if (and(
            ne(keepWhatItRead.result.ok, "yes"),
          )) {
            // A failed read is tried once more
            const aFailedReadIs = op("callables", "callables_call_automation", {
              automationId: "66ac70650f725f5b425d12d8",
              runtimeConnections: {},
              inheritParentRuntimeConnections: false,
              synchronous: true,
              version: "-1",
              parameters: {
                logProbs: false,
                maxTokens: 8000,
                temperature: 0,
                message: theModelSMessage.result.message.map((v) => ({
                  content: {
                    "ua:type": "mappedArray",
                    source: v.content,
                    items: v.content[0],
                  },
                  role: v.role,
                })),
                modelId: loop.modelId,
                parentExecutionId: RUN.executionId,
                parentType: "LB | Review Table Answer Row (retry)",
                parentWorkflowId: RUN.workflowId,
                responseFormat: {
                  type: "json_object",
                },
                systemPrompt: "You are Clavia's review table reader. You read ONE legal document and answer a few columns of a review table for it.\nYou answer with ONE JSON object and nothing else.\n\n## What you are given (in the user message)\n- TABLE INSTRUCTIONS: standing rules for this table. Follow every one of them in every answer.\n- DOCUMENT: the whole text of the row's file. Pages are marked [[Page N]].\n- ANSWERS ALREADY ON THIS ROW: the answers of other columns of the same document that a column's prompt mentions (@Name).\n- COLUMNS: the columns to answer, in order. Each has columnId, name, prompt, answerType and, for a pick list, its options.\n\n## How you read\n- Read the whole document: body, schedules, annexes, everything in it. Answer each column from this document alone:\n  never from another document, from what such contracts usually say, or from general knowledge.\n- Follow the column's prompt, its answer type and its options, and the table instructions.\n- When a prompt mentions other columns, take their answers from ANSWERS ALREADY ON THIS ROW, check them against the\n  document, work the answer out, and show the working in the reasoning. When a mentioned answer is Not found or Not\n  applicable, the worked-out answer is Not found or Not applicable too, and the reasoning says why (for example: There is\n  no notice period, so there is no notice deadline.).\n- Month arithmetic keeps to the month's end: 31 Jan less 2 months is 30 Nov.\n- Never state a figure you did not read in the document or work out from figures read in it.\n- No place in the document to cite means no value: the answer is Not found.\n\n## How each answer type is written (value)\n- free-text: one or two plain sentences that answer the prompt, the key figure first.\n- date: one date written as 30 Jun 2027. When the document gives a rule instead of a date, write the date the rule works\n  out to, and put the rule in the reasoning.\n- number: the number with its unit as the document puts it, such as 90 days or 3 years.\n- currency: the amount with its ISO currency code, such as USD 627,000. When the document gives no figure, write the\n  rule in words, such as 12 months of fees.\n- pick-one: exactly one option label, copied exactly from the options.\n- pick-many: every option label that applies, copied exactly, joined with \", \".\n- yes-no: Yes or No, nothing else.\n- For a pick list, never write a value outside the options; when no option fits, the answer is Not applicable.\n\n## Empty answers\n- Not found: the document does not say what the column asks. value \"\", emptyKind \"not-found\". Reasoning such as\n  This contract has no clause on <topic>., saying where you looked.\n- Not applicable: the question does not apply to this document (for example a notice period on a fixed-term contract\n  that does not renew). value \"\", emptyKind \"not-applicable\". Never write Not found for this. An answer like\n  None (doesn't renew) is Not applicable.\n- An empty answer still cites, with citation numbers, each place you looked.\n\n## Reasoning and citations\n- reasoning: a few sentences: what the document says, where, and how you got from those words to the answer; what else\n  you checked (schedules, amendments) and what you found there; what you are not sure of.\n- End every fact in the reasoning with its citation number in square brackets before the full stop, like this [1].\n  Never start a line with a citation.\n- citations: one entry per number: {\"number\": 1, \"clause\": \"6\", \"heading\": \"Liability\", \"page\": 3, \"quote\": \"<the exact\n  words from the document>\"}. quote is copied word for word. page is the [[Page N]] the words are on (leave it out when\n  the document has no page marks). clause and heading as the document numbers and titles them, or leave them out.\n\n## Needs review (needsReview true), and say which case in the reasoning\nSet needsReview true when any of these holds, and name the case in the reasoning:\n1. the document allows two answers (also fill twoAnswers);\n2. the words the answer rests on are unclear, or two parts of the document say different things;\n3. the answer is found only in a schedule, a side letter or what looks like an amendment;\n4. the answer comes from a page whose text is hard to read (garbled or broken text);\n5. a mentioned answer it rests on looks wrong against the document;\n6. nothing is found where the column expects an answer (for example no notice period in a contract that renews):\n   write Not found and set needsReview true.\nOtherwise needsReview is false. Never give a confidence number.\n\n## Two answers\nWhen the document allows two answers, set value to the first, needsReview true, and twoAnswers to both:\n[{\"value\": \"...\", \"clause\": \"...\", \"page\": 2}, {\"value\": \"...\", \"clause\": \"...\", \"page\": 7}].\n\n## Output (strict JSON, nothing before or after it)\n{\"answers\": [\n  {\"columnId\": \"<as given>\", \"value\": \"<text or empty>\", \"emptyKind\": \"none\" | \"not-found\" | \"not-applicable\",\n   \"needsReview\": true | false, \"reasoning\": \"<text with [n] marks>\",\n   \"citations\": [{\"number\": 1, \"clause\": \"\", \"heading\": \"\", \"page\": 1, \"quote\": \"\"}],\n   \"twoAnswers\": [{\"value\": \"\", \"clause\": \"\", \"page\": 1}]}\n]}\n- One entry per column given, in the order given, with the columnId exactly as given. twoAnswers only when there are two.\n- emptyKind is \"none\" whenever value is not empty.\n",
              },
              executeOnSameVM: false,
            }, { onError: "CONTINUE", disableLogging: false });
            // Keep what the second try read; what is still missing counts as not read
            const keepWhatTheSecond = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
              output: {
                type: "object",
                properties: {
                  ok: {
                    type: "string",
                  },
                  err: {
                    type: "string",
                  },
                  acc: {
                    type: "object",
                    additionalProperties: true,
                  },
                },
              },
              input: {
                type: "object",
                properties: {
                  llm: {
                    type: "object",
                    additionalProperties: true,
                  },
                  batch: {
                    type: "object",
                    additionalProperties: true,
                  },
                  acc: {
                    type: "object",
                    additionalProperties: true,
                  },
                  last: {
                    type: "string",
                  },
                },
              },
              code: "// ---- shared helpers (Review Tables reading) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }\n// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)\ndef letterOf = { Map a ->\n  if (!a) return ''\n  if (a.hasWaiting == true) return 'W'\n  if (a.reviewState == 'verified') return 'V'\n  if (a.reviewState == 'flagged') return 'F'\n  if (a.needsReview == true) return 'N'\n  if (a.emptyKind == 'not-found') return 'n'\n  if (a.emptyKind == 'not-applicable') return 'x'\n  if (!str(a.value)) return ''\n  return 'A'\n}\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n// ---- end helpers ----\n\n// Read the model's JSON answer for one call, keep what follows the column's type, and add it to what this row has read\nMap llm = asMap(v('llm'))\nMap batch = asMap(v('batch'))\nMap acc = asMap(asMap(v('acc')))\nboolean last = str(v('last')) == 'yes'\nMap answers = new LinkedHashMap(asMap(acc.answers))\nList failed = new ArrayList(asList(acc.failed))\nint calls = ((acc.calls ?: 0) as int) + 1\nMap usage = llm.inputTokens != null ? llm : asMap(llm.usage ?: asMap(llm.result).usage)\nlong inTok = ((acc.inTok ?: 0) as long) + ((usage.inputTokens ?: usage.input_tokens ?: usage.promptTokens ?: usage.prompt_tokens ?: 0) as long)\nlong outTok = ((acc.outTok ?: 0) as long) + ((usage.outputTokens ?: usage.output_tokens ?: usage.completionTokens ?: usage.completion_tokens ?: 0) as long)\nString raw = str(llm.llmResponse)\nMap parsed = [:]\nString err = ''\ntry {\n  String s = raw.replaceAll(/(?s)^```(?:json)?\\s*/, '').replaceAll(/(?s)\\s*```\\s*$/, '')\n  int a = s.indexOf('{'); int b = s.lastIndexOf('}')\n  if (a >= 0 && b > a) s = s.substring(a, b + 1)\n  parsed = asMap(new groovy.json.JsonSlurper().parseText(s))\n} catch (Exception e) { err = 'not JSON: ' + e.getMessage() }\nMap got = [:]\nasList(parsed.answers).each { x -> Map m = asMap(x); if (str(m.columnId)) got[str(m.columnId)] = m }\nList missing = []\nasList(batch.columns).each { c ->\n  Map col = asMap(c)\n  String id = str(col.columnId)\n  Map m = got[id]\n  if (!m) { missing << id; return }\n  String type = str(col.answerType)\n  String value = str(m.value)\n  String empty = str(m.emptyKind)\n  if (!(empty in ['none', 'not-found', 'not-applicable'])) empty = 'none'\n  boolean nr = m.needsReview == true || str(m.needsReview) == 'true'\n  String reasoning = str(m.reasoning)\n  if (empty != 'none') value = ''\n  if (empty == 'none' && !value) empty = 'not-found'\n  // a pick list never holds a value outside its options; Yes / No is Yes or No (conv.review-reading)\n  if (empty == 'none' && type in ['pick-one', 'pick-many']) {\n    List labels = asList(col.options).collect { str(asMap(it).label) }\n    List keep = []\n    (type == 'pick-many' ? value.split(/\\s*[,;]\\s*/) as List : [value]).each { p ->\n      String hit = labels.find { it.equalsIgnoreCase(str(p)) }\n      if (hit && !keep.contains(hit)) keep << hit\n    }\n    if (!keep) { empty = 'not-applicable'; value = ''; nr = true; reasoning = (reasoning + ' No option of the column fits what the document says.').trim() }\n    else value = keep.join(', ')\n  }\n  if (empty == 'none' && type == 'yes-no') {\n    if (value ==~ /(?i)^yes\\b.*/) value = 'Yes' else if (value ==~ /(?i)^no\\b.*/) value = 'No' else { empty = 'not-found'; value = ''; nr = true }\n  }\n  List cites = asList(m.citations).collect { ci -> Map cm = asMap(ci)\n    Map o = [number: (cm.number ?: 0) as int, quote: str(cm.quote)]\n    if (str(cm.clause)) o.clause = str(cm.clause)\n    if (str(cm.heading)) o.heading = str(cm.heading)\n    if (cm.page != null && str(cm.page) ==~ /\\d+/) o.page = str(cm.page) as int\n    o }\n  List two = asList(m.twoAnswers).collect { ta -> Map tm = asMap(ta)\n    Map o = [value: str(tm.value)]\n    if (str(tm.clause)) o.clause = str(tm.clause)\n    if (tm.page != null && str(tm.page) ==~ /\\d+/) o.page = str(tm.page) as int\n    o }.findAll { it.value }\n  if (two.size() >= 2) nr = true else two = []\n  answers[id] = [value: value, emptyKind: empty, needsReview: nr, reasoning: reasoning, citations: cites, twoAnswers: two]\n  failed.remove(id)\n}\nboolean ok = parsed && missing.isEmpty()\nif (!ok && last) { missing.each { if (!failed.contains(it)) failed << it } }\nif (!ok && !last) { missing.each { answers.remove(it) } }\nreturn [ok: ok ? 'yes' : 'no', err: err ?: (missing ? 'missing ' + missing.join(',') : ''),\n        acc: [answers: answers, failed: failed, calls: calls, inTok: inTok, outTok: outTok]]\n",
              compile_static: false,
              captureStdOutput: false,
              parameters: {
                llm: aFailedReadIs,
                batch: loop,
                acc: sharedStateOfThis.state,
                last: "yes",
              },
            }, { disableLogging: false });
            // Variable by UnifyApps
            op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
              variables: [
                {
                  source: sharedStateOfThis.state,
                  value: keepWhatTheSecond.result.acc,
                },
              ],
            }, { disableLogging: false });
          }
        }
      }
    }
    // Is the reading still running (a Stop pressed while this row was read writes no half-read answer)
    const isTheReadingStill = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.readingId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The row's answers and details now (re-run outcomes compare with what is there at write time)
    const theRowSAnswers2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_rowId", t.rowId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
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
    // Storage by UnifyApps
    const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_rowId", t.rowId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_detail",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "properties.columnId",
        "properties.reasoning",
        "properties.citations",
        "properties.twoAnswers",
        "properties.claviasReading",
        "properties.verifiedBy",
        "properties.verifiedOn",
        "properties.flaggedBy",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Every write of this row
    const everyWriteOfThis = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          answerUpdates: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          detailUpdates: {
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
          rowUpdates: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cols: {
            type: "array",
            items: {
              type: "string",
            },
          },
          undos: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          changedCols: {
            type: "array",
            items: {
              type: "string",
            },
          },
          anyChanged: {
            type: "string",
          },
          counts: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      input: {
        type: "object",
        properties: {
          plan: {
            type: "object",
            additionalProperties: true,
          },
          acc: {
            type: "object",
            additionalProperties: true,
          },
          ans1: {
            type: "object",
            additionalProperties: true,
          },
          det1: {
            type: "object",
            additionalProperties: true,
          },
          tableId: {
            type: "string",
          },
          rowId: {
            type: "string",
          },
          readingId: {
            type: "string",
          },
          now: {
            type: "number",
          },
          unreadable: {
            type: "string",
          },
          rstate: {
            type: "string",
          },
        },
      },
      code: "// ---- shared helpers (Review Tables reading) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }\n// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)\ndef letterOf = { Map a ->\n  if (!a) return ''\n  if (a.hasWaiting == true) return 'W'\n  if (a.reviewState == 'verified') return 'V'\n  if (a.reviewState == 'flagged') return 'F'\n  if (a.needsReview == true) return 'N'\n  if (a.emptyKind == 'not-found') return 'n'\n  if (a.emptyKind == 'not-applicable') return 'x'\n  if (!str(a.value)) return ''\n  return 'A'\n}\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n// ---- end helpers ----\n\n// Every write of this row: answers (+ typed keys), details, history lines and the row's cell letters,\n// by legal-review-answer.read (no answer yet) and legal-review-answer.reread (re-run outcomes)\nMap plan = asMap(v('plan'))\nMap acc = asMap(v('acc'))\nString tableId = str(v('tableId'))\nString rowId = str(v('rowId'))\nString readingId = str(v('readingId'))\nlong now = (v('now') ?: System.currentTimeMillis()) as long\nboolean unreadable = str(v('unreadable')) == 'yes'\n// Stopped while this row was being read: no half-read answer is written, its cells keep what they had\nboolean stopped = v('rstate') != null && str(v('rstate')) != 'running'\nMap got = asMap(acc.answers)\nList failed = asList(acc.failed).collect { str(it) }\nMap colById = [:]\nasList(plan.batches).each { b -> asList(asMap(b).columns).each { c -> Map cm = asMap(c); colById[str(cm.columnId)] = cm } }\nMap ans = [:]\nrecs(v('ans1')).each { a -> ans[str(a.columnId)] = a }\nMap det = [:]\nrecs(v('det1')).each { d -> det[str(d.columnId)] = d }\nString cat = str(plan.cat)\nboolean rereadVerified = str(plan.rereadVerified) == 'yes'\nList aUp = []; List dUp = []; List events = []; List cs = []; List undos = []; List changedCols = []\nint same = 0, updated = 0, different = 0, fresh = 0, notRead = 0\nList TYPED = ['num', 'date', 'cur', 'amt', 'opts', 'yn']\ndef set = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unset = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\ndef norm = { Object s -> str(s).toLowerCase().replaceAll(/\\s+/, ' ').replaceAll(/[.\\s]+$/, '') }\ndef ev = { String key, String kind, Map detail -> events << [answerKey: key, tableId: tableId, kind: kind, by: 'clavia', at: now, detail: detail + [readingId: readingId]] }\n// two readings the document allows show as <A> or <B> (legal-review-answer.read.r.two-readings-are-both-kept)\ndef shownOf = { Map r -> List two = asList(r.twoAnswers).collect { str(asMap(it).value) }.findAll { it }; two.size() >= 2 ? two.join(' or ') : str(r.value) }\ndef reading = { Map r -> [value: shownOf(r), emptyKind: str(r.emptyKind) ?: 'none', reasoning: str(r.reasoning), citations: asList(r.citations)] }\n// what a History line keeps of Clavia's reading, so Restore this answer brings back its reasoning and citations (legal-review-answer.restore)\ndef why = { Map r -> [reasoning: str(r.reasoning), citations: asList(r.citations)] }\ndef firstClause = { Map r -> Map c0 = asMap(asList(r.citations)[0]); str(c0.clause) ? 'clause ' + str(c0.clause) : (c0.page ? 'page ' + c0.page : '') }\n// the answer's own words and typed keys from a reading\ndef valueFields = { String colId, Map r ->\n  Map col = colById[colId] ?: [:]\n  List f = [set('value', shownOf(r)), set('emptyKind', str(r.emptyKind) ?: 'none'), set('hasTwo', asList(r.twoAnswers).size() >= 2)]\n  Map keys = str(r.emptyKind) == 'none' ? parseAnswer(str(col.answerType), str(r.value), asList(col.options)) : [:]\n  TYPED.each { k -> f << (keys.containsKey(k) ? set(k, keys[k]) : unset(k)) }\n  f\n}\ndef base = { String key, String colId -> [set('answer_key', key), set('tableId', tableId), set('rowId', rowId), set('columnId', colId)] }\n// Undo under Answer updated (legal-review-answer.reread.r.undo-puts-the-old-answer-back): one record per cell, read by\n// LB | Review Table Undo; anyone who may review the row may press it while the answer is still the re-run's\nList UNDO_A = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId']\ndef wordsOf = { Map a -> str(a.emptyKind) == 'not-found' ? 'Not found' : str(a.emptyKind) == 'not-applicable' ? 'Not applicable' : str(a.value) }\ndef undoFor = { String key, String colId, Map e, Map d ->\n  String token = 'rr_' + UUID.randomUUID().toString().replace('-', '')\n  // aKeys / dKeys: a stored record drops empty values, so Undo unsets the named fields this cell does not hold\n  Map cell = [key: key, rowId: rowId, columnId: colId, existed: true, after: now, letter: letterOf(e) ?: '.', aKeys: UNDO_A,\n              dKeys: ['reasoning', 'citations', 'twoAnswers', 'claviasReading', 'verifiedBy', 'verifiedOn', 'flaggedBy', 'waitingReading', 'rerunOutcome', 'rerunUndo'],\n              a: UNDO_A.collectEntries { k -> [k, e[k]] },\n              d: [reasoning: d.reasoning, citations: d.citations, twoAnswers: d.twoAnswers, claviasReading: d.claviasReading,\n                  verifiedBy: d.verifiedBy, verifiedOn: d.verifiedOn, flaggedBy: d.flaggedBy, waitingReading: null, rerunOutcome: null, rerunUndo: null]]\n  // until: the line shows until the person opens another answer; the server keeps Undo a day (an ask in ledger-reading2)\n  Map undoDetail = [act: 'rerun', until: now + 86400000L, used: false, cells: [cell], rows: [rowId], cols: [colId], liveKind: 'cells',\n             undoEvents: [[answerKey: key, kind: 'undid-rerun', detail: [old: wordsOf(e)]]]]\n  undos << [id: token, updateFields: [set('answerKey', 'undo:' + token), set('tableId', tableId), set('by', 'clavia'), set('at', now), set('detail', undoDetail)]]\n  token\n}\nList targets = asList(plan.targets).collect { str(it) }\n// cells this reading leaves as they are get back their own letter (a G set when the reading started)\nasMap(plan.restore).each { k, l -> cs << (str(l) ? set('cs.' + str(k), str(l)) : unset('cs.' + str(k))) }\nif (stopped) {\n  targets.each { colId -> String l = letterOf(ans[colId]); cs << (l ? set('cs.' + colId, l) : unset('cs.' + colId)) }\n  if (cs) cs << set('updatedAt', now)\n  return [answerUpdates: [], detailUpdates: [], events: [], rowUpdates: cs ? [[id: rowId, updateFields: cs]] : [], cols: targets, undos: [], changedCols: ['-'], anyChanged: 'no',\n          counts: [fresh: 0, same: 0, updated: 0, different: 0, notRead: 0, stopped: true, calls: acc.calls ?: 0, inTok: acc.inTok ?: 0, outTok: acc.outTok ?: 0]]\n}\ntargets.each { colId ->\n  String key = rowId + ':' + colId\n  Map e = ans[colId]\n  Map d = det[colId] ?: [:]\n  if (unreadable) {\n    // the file gave no text: the row is Unreadable (its flag); answers a person already has are left as they are\n    if (!e) { aUp << [id: key, updateFields: base(key, colId) + [set('emptyKind', 'none'), set('reviewState', 'not-yet-verified'), set('needsReview', false), set('editedByHand', false), set('hasWaiting', false), set('hasTwo', false), set('readingId', readingId), set('updatedAt', now)]] }\n    else { aUp << [id: key, updateFields: [set('readingId', readingId)]] }\n    ev(key, 'could-not-read', [:])\n    String l = letterOf(e)\n    cs << (l ? set('cs.' + colId, l) : unset('cs.' + colId))\n    return\n  }\n  if (failed.contains(colId) || !got.containsKey(colId)) {\n    // tried twice and failed: the cell is left as it was, and counts as not read\n    notRead++\n    String l = letterOf(e)\n    cs << set('cs.' + colId, l ?: '!')\n    return\n  }\n  Map r = asMap(got[colId])\n  boolean nr = r.needsReview == true\n  boolean firstRead = !e || cat != 'rerun'\n  if (firstRead) {\n    fresh++\n    List f = base(key, colId) + valueFields(colId, r) + [set('reviewState', 'not-yet-verified'), set('needsReview', nr), set('editedByHand', false), set('hasWaiting', false), set('readingId', readingId), set('updatedAt', now)]\n    aUp << [id: key, updateFields: f]\n    List df = base(key, colId) + [set('reasoning', str(r.reasoning)), set('citations', asList(r.citations)), set('claviasReading', reading(r)), unset('waitingReading'), unset('rerunOutcome'), unset('rerunUndo'), unset('verifiedBy'), unset('verifiedOn'), unset('flaggedBy'), set('updatedAt', now)]\n    df << (asList(r.twoAnswers).size() >= 2 ? set('twoAnswers', asList(r.twoAnswers)) : unset('twoAnswers'))\n    dUp << [id: key, updateFields: df]\n    if (str(r.emptyKind) == 'not-found') ev(key, 'found-nothing', why(r))\n    else if (str(r.emptyKind) == 'not-applicable') ev(key, 'marked-not-applicable', why(r))\n    else ev(key, 'found-a-value', [value: shownOf(r), clause: firstClause(r)] + why(r))\n    if (nr) ev(key, 'marked-needs-review', [:])\n    cs << set('cs.' + colId, letterOf([value: r.value, emptyKind: r.emptyKind, needsReview: nr, reviewState: 'not-yet-verified']))\n    return\n  }\n  // a re-run of a cell that holds an answer (legal-review-answer.reread)\n  boolean isSame = norm(e.value) == norm(shownOf(r)) && (str(e.emptyKind) ?: 'none') == (str(r.emptyKind) ?: 'none')\n  boolean verified = str(e.reviewState) == 'verified'\n  boolean flagged = str(e.reviewState) == 'flagged'\n  boolean edited = e.editedByHand == true\n  Map old = [value: str(e.value), emptyKind: str(e.emptyKind) ?: 'none', reviewState: str(e.reviewState), needsReview: e.needsReview == true,\n             editedByHand: edited, reasoning: str(d.reasoning), citations: asList(d.citations), twoAnswers: asList(d.twoAnswers),\n             verifiedBy: str(d.verifiedBy), verifiedOn: d.verifiedOn, flaggedBy: str(d.flaggedBy)]\n  if (verified && rereadVerified) {\n    // Re-read the verified ones too: replaced outright, Not yet verified, whatever it reads\n    if (isSame) same++ else { updated++; changedCols << colId }\n    String tok = isSame ? '' : undoFor(key, colId, e, d)\n    List f = base(key, colId) + valueFields(colId, r) + [set('reviewState', 'not-yet-verified'), set('needsReview', nr), set('editedByHand', false), set('hasWaiting', false), set('readingId', readingId), set('updatedAt', now)]\n    aUp << [id: key, updateFields: f]\n    List df = [set('reasoning', str(r.reasoning)), set('citations', asList(r.citations)), set('claviasReading', reading(r)), unset('waitingReading'), set('rerunOutcome', isSame ? 'same' : 'updated'), tok ? set('rerunUndo', tok) : unset('rerunUndo'), unset('verifiedBy'), unset('verifiedOn'), set('updatedAt', now)]\n    df << (asList(r.twoAnswers).size() >= 2 ? set('twoAnswers', asList(r.twoAnswers)) : unset('twoAnswers'))\n    dUp << [id: key, updateFields: base(key, colId) + df]\n    if (isSame) ev(key, 'reran-same', [old: old]) else ev(key, 'reran-now-reads', [value: shownOf(r), old: old, undo: tok] + why(r))\n    cs << set('cs.' + colId, letterOf([value: r.value, emptyKind: r.emptyKind, needsReview: nr, reviewState: 'not-yet-verified']))\n    return\n  }\n  if (isSame) {\n    // the same answer keeps its state, flag, verification, reasoning and mark\n    same++\n    aUp << [id: key, updateFields: [set('readingId', readingId)]]\n    dUp << [id: key, updateFields: base(key, colId) + [set('rerunOutcome', 'same'), unset('rerunUndo'), set('updatedAt', now)]]\n    ev(key, 'reran-same', [:])\n    String l = letterOf(e)\n    cs << (l ? set('cs.' + colId, l) : unset('cs.' + colId))\n    return\n  }\n  if (verified || edited) {\n    // a different reading of a verified or hand-edited answer waits for Accept or Reject; the answer stays\n    different++\n    aUp << [id: key, updateFields: [set('hasWaiting', true), set('readingId', readingId), set('updatedAt', now)]]\n    dUp << [id: key, updateFields: base(key, colId) + [set('waitingReading', reading(r)), set('rerunOutcome', 'different'), unset('rerunUndo'), set('updatedAt', now)]]\n    cs << set('cs.' + colId, 'W')\n    return\n  }\n  // a different reading replaces an answer nobody verified or edited: Needs review, a flag stays (by the same person)\n  updated++\n  changedCols << colId\n  String tok = undoFor(key, colId, e, d)\n  List f = base(key, colId) + valueFields(colId, r) + [set('reviewState', flagged ? 'flagged' : 'not-yet-verified'), set('needsReview', true), set('editedByHand', false), set('hasWaiting', false), set('readingId', readingId), set('updatedAt', now)]\n  aUp << [id: key, updateFields: f]\n  List df = [set('reasoning', str(r.reasoning)), set('citations', asList(r.citations)), set('claviasReading', reading(r)), unset('waitingReading'), set('rerunOutcome', 'updated'), set('rerunUndo', tok), set('updatedAt', now)]\n  df << (asList(r.twoAnswers).size() >= 2 ? set('twoAnswers', asList(r.twoAnswers)) : unset('twoAnswers'))\n  dUp << [id: key, updateFields: base(key, colId) + df]\n  ev(key, 'reran-now-reads', [value: shownOf(r), old: old, undo: tok] + why(r))\n  cs << set('cs.' + colId, flagged ? 'F' : 'N')\n}\n// a first reading that left a cell with an answer as it is still counts it as read by this reading\nasList(plan.skipped).each { colId -> aUp << [id: rowId + ':' + str(colId), updateFields: [set('readingId', readingId)]] }\n// the cells of this row read in all, for the reading's count\nif (cs) cs << set('updatedAt', now)\nreturn [answerUpdates: aUp, detailUpdates: dUp, events: events, rowUpdates: cs ? [[id: rowId, updateFields: cs]] : [], cols: targets,\n        undos: undos, changedCols: changedCols ?: ['-'], anyChanged: changedCols ? 'yes' : 'no',\n        counts: [fresh: fresh, same: same, updated: updated, different: different, notRead: notRead, calls: acc.calls ?: 0,\n                 inTok: acc.inTok ?: 0, outTok: acc.outTok ?: 0]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        plan: whatThisRowReads.result,
        acc: sharedStateOfThis.state,
        ans1: theRowSAnswers2,
        det1: storageByUnifyapps,
        tableId: t.tableId,
        rowId: t.rowId,
        readingId: t.readingId,
        now: RUN.currentTime,
        unreadable: sharedStateOfThis.unreadable,
        rstate: isTheReadingStill.properties.state,
      },
    }, { disableLogging: false });
    // The answers (a new key can fail softly the first time: the batch is sent again, as an update)
    for (const theAnswersANew of each(everyWriteOfThis.result.answerUpdates, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 100,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps2 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: theAnswersANew.map((v) => ({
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
      // Condition
      if (and(
        gt(storageByUnifyapps2.failedCount, 0),
      )) {
        // Send the answers again
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: theAnswersANew.map((v) => ({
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
      }
    }
    // The details (reasoning, citations, readings)
    for (const theDetailsReasoningCitation of each(everyWriteOfThis.result.detailUpdates, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 100,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps3 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_detail",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: theDetailsReasoningCitation.map((v) => ({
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
      // Condition
      if (and(
        gt(storageByUnifyapps3.failedCount, 0),
      )) {
        // Send the details again
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer_detail",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: theDetailsReasoningCitation.map((v) => ({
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
      }
    }
    // The History lines
    for (const theHistoryLine of each(everyWriteOfThis.result.events, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 500,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: theHistoryLine,
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // The row's cell letters, each by its own path (several readers of one row never lose a letter)
    for (const theRowSCell of each(everyWriteOfThis.result.rowUpdates, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 50,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: theRowSCell.map((v) => ({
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
    }
    // What Undo under Answer updated needs (legal-review-answer.reread.r.undo-puts-the-old-answer-back)
    for (const whatUndoUnderAnswer of each(everyWriteOfThis.result.undos, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 100,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: whatUndoUnderAnswer.map((v) => ({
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
    }
    // columns this reading reads in this row are read with the new answers and are left out
    if (and(
      eq(everyWriteOfThis.result.anyChanged, "yes"),
    )) {
      // Callable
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
          columnIds: everyWriteOfThis.result.changedCols.map((v) => v),
          skipColumnIds: whatThisRowReads.result.targets.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      success: true,
      skipped: false,
      rowId: t.rowId,
      counts: everyWriteOfThis.result.counts,
      startedAt: RUN.workflowStartTime,
      endedAt: RUN.currentTime,
    };
  },
);
