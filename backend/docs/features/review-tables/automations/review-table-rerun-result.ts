import { automation, callable, op, TRIGGER, and, eq, isIn, missing, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Rerun Result",
    description: "Review Tables: what a re-run reading found, for the toolbar's re-run box (legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box, r.show-changed-shows-only-the-changed-rows): the reading's kind, state, columns, rows (its ids; none when it read every row), changed and toChoose (written by LB | Review Table Reading Run), and the rows with an answer that read differently (answer details of the reading's columns whose rerunOutcome is updated or different, saved between the reading's start and its end), at most 10,000. Anyone with access to the table (the box is for everyone on it). Gated by LB | Review Table Access. Reads only.",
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
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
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
          readingId: {
            type: "string",
          },
        },
        required: [],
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
    // Refuse a caller with no access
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
    // Read the reading
    const readTheReading = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(LEN(${t.readingId})>0, ${t.readingId}, "-")`),
        eq("properties_tableId", t.tableId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.kind",
        "properties.state",
        "properties.columns",
        "properties.rows",
        "properties.changed",
        "properties.toChoose",
        "properties.total",
        "properties.startedOn",
        "properties.updatedAt",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Refuse a reading that is not this table's
    if (and(
      missing(readTheReading.objects[0].id),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_FOUND",
        message: "That reading is no longer there.",
      };
    }
    // The outcomes that read differently
    const theOutcomesThatRead = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      outcomes: [
        "updated",
        "different",
      ],
    }, { disableLogging: false });
    // Read the answers of its columns that read differently
    const readTheAnswersOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_columnId", readTheReading.objects[0].properties.columns),
        isIn("properties_rerunOutcome", theOutcomesThatRead.outcomes),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_detail",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_updatedAt",
          order: "DESC",
        },
      ],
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
        "properties.updatedAt",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Keep those saved while the reading ran, one row id each
    const keepThoseSavedWhile = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          reading: {
            type: "object",
            additionalProperties: true,
          },
          rowIds: {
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
          reading: {
            type: "object",
            additionalProperties: true,
          },
          recs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef num = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return new BigDecimal(str(x)).longValue() } catch (Exception e) { return 0L } }\nMap r = asMap(v('reading')); Map p = asMap(r.properties)\nlong from = num(p.startedOn)\nString state = str(p.state)\n// a reading still running has no end yet: up to now\nlong to = state == 'done' || state == 'stopped' ? num(p.updatedAt) : Long.MAX_VALUE\nLinkedHashSet ids = new LinkedHashSet()\nasList(v('recs')).each { Object o ->\n  Map q = asMap(asMap(o).properties)\n  long at = num(q.updatedAt)\n  if (at >= from && at <= to && str(q.rowId)) ids << str(q.rowId)\n}\nreturn [reading: [readingId: str(r.id), kind: str(p.kind), state: state, columns: asList(p.columns), total: num(p.total), changed: num(p.changed), toChoose: num(p.toChoose), rows: asList(asMap(p.rows).ids).collect { str(it) }], rowIds: ids as List]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        reading: readTheReading.objects[0],
        recs: readTheAnswersOf.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      reading: keepThoseSavedWhile.result.reading,
      rowIds: keepThoseSavedWhile.result.rowIds.map((v) => v),
    };
  },
);
