import { automation, callable, op, RUN, TRIGGER, and, each, eq, gt, isIn, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Reading Stop",
    description: "Review Tables (legal-review-reading.stop; ReviewTableApi.stopReading): stops a waiting or running reading at once. Every answer it wrote stays; each cell it had not reached gets back the letter it had (or none). A reading that already ended is left as it is. Then the next waiting reading of the table runs. Gated: the owner, Edit and Legal Admins, not only the starter.",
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
          state: {
            type: "string",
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
          readingId: {
            type: "string",
          },
        },
        required: [
          "tableId",
          "readingId",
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
    // Condition
    if (and(
      eq(t.readingId, ""),
    )) {
      // Callable
      return {
        success: false,
        reason: "BAD_INPUT",
        message: "Say which reading.",
      };
    }
    // Who the caller is on the table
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
    // The reading
    const theReading = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.readingId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // May they stop it, and is it still on
    const mayTheyStopIt = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          state: {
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
          reading: {
            type: "object",
            additionalProperties: true,
          },
          tableId: {
            type: "string",
          },
        },
      },
      code: "// legal-review-reading.stop: who may press Stop, and what the reading is now\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap gate = asMap(v('gate'))\nMap rd = asMap(v('reading'))\nMap p = asMap(rd.properties)\nif (gate.success != true) return [ok: 'no', reason: str(gate.reason) ?: 'FAILED', message: str(gate.message) ?: 'Could not check your access to this table.']\n// the same people who may run a reading may stop it, not only its starter (legal-review-reading.stop.r.who-may-stop)\nif (!(str(gate.role) in ['owner', 'admin', 'edit'])) return [ok: 'no', reason: 'NOT_ALLOWED', message: 'You can’t stop Clavia on this table.']\nif (!str(rd.id) || str(p.tableId) != str(v('tableId'))) return [ok: 'no', reason: 'NOT_FOUND', message: 'This reading is no longer there.']\nString state = str(p.state)\n// a reading that already ended is left as it is\nif (state in ['done', 'stopped']) return [ok: 'ended', state: state]\nreturn [ok: 'yes', state: state]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        reading: theReading,
        tableId: t.tableId,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(mayTheyStopIt.result.ok, "no"),
    )) {
      // Callable
      return {
        success: false,
        reason: mayTheyStopIt.result.reason,
        message: mayTheyStopIt.result.message,
      };
    }
    // Condition
    if (and(
      eq(mayTheyStopIt.result.ok, "ended"),
    )) {
      // Callable
      return {
        success: true,
        state: mayTheyStopIt.result.state,
        message: "This reading has already ended.",
      };
    }
    // Stopped, at once (a reading that ends in between is left as it is)
    const stoppedAtOnceA = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
      numberOfRecordsToUpdate: "SINGLE",
      triggerInputCondition: and(
        eq("id", t.readingId),
        eq("properties_state", mayTheyStopIt.result.state),
      ),
      object_type: "legal_review_reading",
      skipIfBlank: false,
      skipVersionCapture: false,
      updateFields: [
        {
          fieldName: "properties.state",
          actionType: "SET",
          setValue: "stopped",
        },
        {
          fieldName: "properties.updatedAt",
          actionType: "SET",
          setValue: RUN.currentTime,
        },
      ],
      skipSchemaValidation: true,
      unsetIfNull: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Condition
    if (and(
      ne(stoppedAtOnceA.result, true),
    )) {
      // Callable
      return {
        success: true,
        state: "done",
        message: "This reading has already ended.",
      };
    }
    // Condition
    if (and(
      eq(mayTheyStopIt.result.state, "running"),
    )) {
      // Paging through the reading's rows
      const pagingThroughTheReading = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
        pos: -1,
        more: "yes",
        objs: {},
      }, { disableLogging: false });
      // Loop
      while (each(and(
        eq(pagingThroughTheReading.more, "yes"),
      ), {
        captureIterations: true,
      })) {
        // Condition
        if (and(
          eq(theReading.properties.rows.all, true),
        )) {
          // The next 100 rows of the table
          const theNext100Rows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("properties_tableId", t.tableId),
              ne("properties_deleted", true),
              gt("properties_position", pagingThroughTheReading.pos),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "legal_review_row",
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
              limit: 100,
            },
            numberOfRecordsToFetch: "MULTIPLE",
            readThroughSessionVariables: false,
            fields: [
              "id",
              "properties.position",
              "properties.cs",
            ],
            includeTotalCount: false,
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: pagingThroughTheReading.objs,
                value: {
                  objects: theNext100Rows.objects,
                },
              },
            ],
          }, { disableLogging: false });
        } else {
          // The next 100 of the reading's own rows
          const theNext100Of = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("properties_tableId", t.tableId),
              isIn("id", theReading.properties.rows.ids),
              ne("properties_deleted", true),
              gt("properties_position", pagingThroughTheReading.pos),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "legal_review_row",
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
              limit: 100,
            },
            numberOfRecordsToFetch: "MULTIPLE",
            readThroughSessionVariables: false,
            fields: [
              "id",
              "properties.position",
              "properties.cs",
            ],
            includeTotalCount: false,
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: pagingThroughTheReading.objs,
                value: {
                  objects: theNext100Of.objects,
                },
              },
            ],
          }, { disableLogging: false });
        }
        // Their ids
        const theirIds = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              params: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              n: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
              more: {
                type: "string",
              },
              rows: {
                type: "array",
                items: {
                  type: "string",
                },
              },
            },
          },
          input: {
            type: "object",
            properties: {
              page: {
                type: "object",
                additionalProperties: true,
              },
              tableId: {
                type: "string",
              },
              readingId: {
                type: "string",
              },
              appId: {
                type: "string",
              },
              limit: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
            },
          },
          code: "// The next rows of the reading, one Answer Row call each\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nList objs = asList(asMap(v('page')).objects)\nint limit = (v('limit') ?: 20) as int\nlong lastPos = (v('lastPos') ?: -1) as long\nList params = objs.collect { o ->\n  Map m = asMap(o); Map p = asMap(m.properties)\n  if (p.position != null) lastPos = Math.max(lastPos, p.position as long)\n  [tableId: str(v('tableId')), rowId: str(m.id), readingId: str(v('readingId')), appId: str(v('appId'))]\n}\nreturn [params: params, n: objs.size(), lastPos: lastPos, more: objs.size() >= limit ? 'yes' : 'no', rows: params.collect { it.rowId }]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            page: pagingThroughTheReading.objs,
            tableId: t.tableId,
            readingId: t.readingId,
            appId: "",
            limit: 100,
            lastPos: pagingThroughTheReading.pos,
          },
        }, { disableLogging: false });
        // Their answers
        const theirAnswers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_tableId", t.tableId),
            isIn("properties_rowId", theirIds.result.rows),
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
            "properties.rowId",
            "properties.columnId",
            "properties.value",
            "properties.emptyKind",
            "properties.reviewState",
            "properties.needsReview",
            "properties.hasWaiting",
          ],
          includeTotalCount: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Each cell still shown as being read gets back its own letter
        const eachCellStillShown = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              updates: {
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
              rowIds: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              n: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
              more: {
                type: "string",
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
              page: {
                type: "object",
                additionalProperties: true,
              },
              answers: {
                type: "object",
                additionalProperties: true,
              },
              limit: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
              now: {
                type: "number",
              },
            },
          },
          code: "// ---- shared helpers (Review Tables reading) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef rec = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef recs = { Object o -> Map m = asMap(o); asList(m.objects ?: o).collect { rec(it) } }\n// the one letter a cell shows in row.cs, from its answer (same order as the app's sample store)\ndef letterOf = { Map a ->\n  if (!a) return ''\n  if (a.hasWaiting == true) return 'W'\n  if (a.reviewState == 'verified') return 'V'\n  if (a.reviewState == 'flagged') return 'F'\n  if (a.needsReview == true) return 'N'\n  if (a.emptyKind == 'not-found') return 'n'\n  if (a.emptyKind == 'not-applicable') return 'x'\n  if (!str(a.value)) return ''\n  return 'A'\n}\n// ---- typed keys, a port of app/src/data/reviewTable/parseAnswer.ts ----\ndef MONTHS = [jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11]\ndef utc = { int y, int m, int d ->\n  if (m < 0 || m > 11 || d < 1 || d > 31 || y < 1000 || y > 9999) return null\n  def c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone('UTC'))\n  c.setLenient(false); c.clear()\n  try { c.set(y, m, d); return c.getTimeInMillis() } catch (Exception e) { return null }\n}\ndef monthOf = { String name -> String n = name.toLowerCase(); MONTHS.containsKey(n) ? MONTHS[n] : MONTHS[n.length() >= 3 ? n.substring(0, 3) : n] }\ndef parseDate = { String text ->\n  String s = text.trim()\n  def m = (s =~ /^(\\d{1,2})(?:st|nd|rd|th)?\\s+([A-Za-z]{3,9})\\.?,?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(2)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(1) as int) }\n  m = (s =~ /^([A-Za-z]{3,9})\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})$/)\n  if (m.matches()) { def mo = monthOf(m.group(1)); return mo == null ? null : utc(m.group(3) as int, mo as int, m.group(2) as int) }\n  m = (s =~ /^(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})$/)\n  if (m.matches()) return utc(m.group(3) as int, (m.group(2) as int) - 1, m.group(1) as int)\n  m = (s =~ /^(\\d{4})-(\\d{2})-(\\d{2})$/)\n  if (m.matches()) return utc(m.group(1) as int, (m.group(2) as int) - 1, m.group(3) as int)\n  return null\n}\ndef UNIT_DAYS = [[/^(day|days|business days?|working days?|calendar days?)$/, 1], [/^(week|weeks|wk|wks)$/, 7],\n                 [/^(month|months|mo|mos)$/, 30], [/^(year|years|yr|yrs)$/, 365]]\ndef toNumber = { String s -> try { return new BigDecimal(s.replace(',', '')).doubleValue() } catch (Exception e) { return null } }\ndef parseNumber = { String text ->\n  def m = (text =~ /^\\s*(-?\\d[\\d,]*(?:\\.\\d+)?)\\s*([A-Za-z][A-Za-z ]*?)?(?:['’]s?)?(?:\\s+.*)?$/)\n  if (!m.matches()) return null\n  def n = toNumber(m.group(1))\n  if (n == null) return null\n  String unit = (m.group(2) ?: '').trim().toLowerCase()\n  if (!unit) return n\n  for (u in UNIT_DAYS) { if (unit ==~ u[0]) return n * u[1] }\n  String first = unit.split(' ')[0]\n  for (u in UNIT_DAYS) { if (first ==~ u[0]) return n * u[1] }\n  return n\n}\ndef SYMBOLS = ['$': 'USD', '£': 'GBP', '€': 'EUR', '¥': 'JPY', '₹': 'INR']\ndef SCALE = [k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, bn: 1e9, b: 1e9, billion: 1e9]\ndef amount = { String cur, String n, String scale ->\n  def x = toNumber(n)\n  if (x == null) return null\n  [cur: cur, amt: scale ? x * SCALE[scale.toLowerCase()] : x]\n}\ndef parseCurrency = { String text ->\n  String s = text.trim()\n  String num = '(\\\\d[\\\\d,]*(?:\\\\.\\\\d+)?)\\\\s*(k|m|mn|bn|b|thousand|million|billion)?\\\\b'\n  def m = java.util.regex.Pattern.compile('^([A-Za-z]{3})\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find() && m.group(1) ==~ /[A-Za-z]{3}/ && m.group(1) == m.group(1).toUpperCase()) return amount(m.group(1).toUpperCase(), m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^([$£€¥₹])\\\\s?' + num, java.util.regex.Pattern.CASE_INSENSITIVE).matcher(s)\n  if (m.find()) return amount(SYMBOLS[m.group(1)], m.group(2), m.group(3))\n  m = java.util.regex.Pattern.compile('^' + num + '\\\\s*([A-Z]{3})$').matcher(s)\n  if (m.find()) return amount(m.group(3), m.group(1), m.group(2))\n  return null\n}\ndef parseOptions = { String text, List options, boolean many ->\n  Map byLabel = [:]\n  options.each { o -> Map om = asMap(o); byLabel[str(om.label).toLowerCase()] = str(om.key) }\n  def whole = byLabel[text.trim().toLowerCase()]\n  if (whole) return [whole]\n  if (!many) return null\n  List keys = []\n  text.split(/\\s*[,;]\\s*|\\s+and\\s+/).each { part -> def k = byLabel[part.trim().toLowerCase()]; if (k && !keys.contains(k)) keys << k }\n  return keys ? keys : null\n}\ndef parseAnswer = { String type, String text, List options ->\n  String s = (text ?: '').trim()\n  if (!s) return [:]\n  switch (type) {\n    case 'date': def d = parseDate(s); return d == null ? [:] : [date: d]\n    case 'number': def n = parseNumber(s); return n == null ? [:] : [num: n]\n    case 'currency': return parseCurrency(s) ?: [:]\n    case 'yes-no': if (s ==~ /(?i)^yes\\b.*/) return [yn: 'yes']; if (s ==~ /(?i)^no\\b.*/) return [yn: 'no']; return [:]\n    case 'pick-one': case 'pick-many': def o = parseOptions(s, options, type == 'pick-many'); return o ? [opts: o] : [:]\n    default: return [:]\n  }\n}\n// ---- end helpers ----\n\n// Stop: each cell of the reading still shown as being read (G) gets back the letter of the answer it has, or none\nMap rd = asMap(asMap(v('reading')).properties)\nList cols = asList(rd.columns).collect { str(it) }\nList objs = asList(asMap(v('page')).objects)\nint limit = (v('limit') ?: 100) as int\nlong lastPos = (v('lastPos') ?: -1) as long\nlong now = (v('now') ?: System.currentTimeMillis()) as long\nMap ans = [:]\nrecs(v('answers')).each { a -> ans[str(a.rowId) + ':' + str(a.columnId)] = a }\nList updates = []\nList rows = []\nobjs.each { o ->\n  Map m = asMap(o); Map p = asMap(m.properties); Map cs = asMap(p.cs)\n  if (p.position != null) lastPos = Math.max(lastPos, p.position as long)\n  List f = []\n  cols.each { c ->\n    if (str(cs[c]) != 'G') return\n    String l = letterOf(ans[str(m.id) + ':' + c])\n    f << (l ? [fieldName: 'properties.cs.' + c, actionType: 'SET', setValue: l] : [fieldName: 'properties.cs.' + c, actionType: 'UNSET', setValue: ''])\n  }\n  if (f) { updates << [id: str(m.id), updateFields: f + [[fieldName: 'properties.updatedAt', actionType: 'SET', setValue: now]]]; rows << str(m.id) }\n}\nreturn [updates: updates, rows: rows, n: objs.size(), lastPos: lastPos, more: objs.size() >= limit ? 'yes' : 'no',\n        rowIds: objs.collect { str(asMap(it).id) }]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            reading: theReading,
            page: pagingThroughTheReading.objs,
            answers: theirAnswers,
            limit: 100,
            lastPos: pagingThroughTheReading.pos,
            now: RUN.currentTime,
          },
        }, { disableLogging: false });
        // Loop
        for (const loop2 of each(eachCellStillShown.result.updates, {
          repeatMode: "BATCH",
          captureIterations: true,
          batchSize: 100,
        })) {
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
            object_type: "legal_review_row",
            skipIfBlank: false,
            skipSchemaValidation: true,
            updates: loop2.map((v) => ({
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
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: pagingThroughTheReading.pos,
              value: eachCellStillShown.result.lastPos,
            },
            {
              source: pagingThroughTheReading.more,
              value: eachCellStillShown.result.more,
            },
          ],
        }, { disableLogging: false });
      }
      // Tell everyone with the table open: the cells changed
      op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            tableId: {
              type: "string",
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
        applicationId: RUN.applicationId,
        parameters: {
          tableId: t.tableId,
          cols: theReading.properties.columns.map((v) => v),
          kind: "cells",
        },
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Tell everyone with the table open: the reading is Stopped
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
    // The next waiting reading of the table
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
    // Callable
    return {
      success: true,
      state: "stopped",
      message: "Stopped. The answers read so far are kept.",
    };
  },
);
