import { automation, callable, op, RUN, TRIGGER, and, breakIf, each, eq, isIn, range } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Mark Mentions",
    description: "Review Tables, internal (called by Edit Answer, Choose Reading and Answer Row): given a table, rows and the columns whose answers changed, finds the columns whose prompts mention them and marks the same rows' Not yet verified answers Needs review (legal-review-answer.mark-a-mentioning-answer). Verified and Flagged answers stay as they are; nothing is read again. Each mark is a guarded save (updatedAt, 3 tries), sets the cell letter by its path, writes the History line 'marked it Needs review: <column> changed' under Clavia, and sends one live event. Not for the browser.",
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
          marked: {
            type: "number",
          },
          already: {
            type: "number",
          },
          columns: {
            type: "array",
            items: {
              type: "string",
            },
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
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          columnIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "the columns whose answers changed",
          },
          skipColumnIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "columns the caller writes itself in this act (read after the ones they mention)",
          },
        },
        required: [
          "tableId",
          "rowIds",
          "columnIds",
        ],
      },
    }),
  },
  (t) => {
    // A run with no parent run (a browser, a builder's test run, a deployed run started from the tools) is refused.
    const aRunWithNo = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      parentLen: `=LEN(${RUN.parentExecutionId})`,
    }, { disableLogging: false });
    // Refuse a run with no parent run
    if (and(
      eq(aRunWithNo.parentLen, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "Internal step of a change to an answer.",
      };
    }
    // The table's columns and what they mention
    const theTableSColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      fields: [
        "id",
        "properties.tableId",
        "properties.name",
        "properties.mentionedColumns",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Which answers mention the changed ones
    const whichAnswersMentionThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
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
          keys: {
            type: "array",
            items: {
              type: "string",
            },
          },
          mentioning: {
            type: "array",
            items: {
              type: "string",
            },
          },
          names: {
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
        properties: {
          tableId: {
            type: "string",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          columnIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          skipColumnIds: {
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
        },
      },
      code: "// ---- LB | Review Table Mark Mentions: which answers mention the changed ones (legal-review-answer.mark-a-mentioning-answer) ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof Collection) ? (o as List) : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef ids = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined', '-']) }.unique() }\nString tableId = str(v('tableId'))\nList rowIds = ids(v('rowIds'))\nSet changed = ids(v('columnIds')) as Set\nSet skip = (ids(v('skipColumnIds')) as Set) + changed\nif (!tableId || !rowIds || !changed) return [ok: false, reason: 'BAD_INPUT', message: 'Say the table, the rows and the changed columns.', keys: ['-'], mentioning: [], names: [:]]\nList cols = asList(v('cols')).collect { Map m = asMap(it); [id: str(m.id)] + asMap(m.properties) }.findAll { str(it.tableId) == tableId && it.deleted != true }\nMap nameOf = cols.collectEntries { [(it.id): str(it.name)] }\n// a column whose prompt mentions a changed column (legal-review-column.f.mentions); one changed in this same act is left out\nList mentioning = cols.findAll { c -> !skip.contains(c.id) && ids(c.mentionedColumns).any { changed.contains(it) } }\nMap names = mentioning.collectEntries { c -> [(c.id): ids(c.mentionedColumns).findAll { changed.contains(it) }.collect { nameOf[it] ?: it }.join(', ')] }\nList keys = rowIds.collectMany { r -> mentioning.collect { c -> r + ':' + c.id } }\n// one answer per mentioning column in each row (k.read-cap): at most 100 columns\nif (keys.size() > 5000) return [ok: false, reason: 'TOO_MANY', message: 'At most 5,000 answers are marked at a time.', keys: ['-'], mentioning: [], names: [:]]\nreturn [ok: true, keys: keys ?: ['-'], mentioning: mentioning.collect { it.id }, names: names, rowIds: rowIds]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        tableId: t.tableId,
        rowIds: t.rowIds.map((v) => v),
        columnIds: t.columnIds.map((v) => v),
        skipColumnIds: t.skipColumnIds.map((v) => v),
        cols: theTableSColumns.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whichAnswersMentionThe.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: whichAnswersMentionThe.result.reason,
        message: whichAnswersMentionThe.result.message,
      };
    }
    // Their answers in these rows
    const theirAnswersInThese = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", whichAnswersMentionThe.result.keys),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 5000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.answer_key",
        "properties.tableId",
        "properties.rowId",
        "properties.columnId",
        "properties.reviewState",
        "properties.needsReview",
        "properties.hasWaiting",
        "properties.updatedAt",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The answers that get the mark
    const theAnswersThatGet = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          cells: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          count: {
            type: "number",
          },
          already: {
            type: "number",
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
          tableId: {
            type: "string",
          },
          now: {
            type: "number",
          },
          answers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- which of those answers get the mark: Not yet verified only (r.an-unverified-mentioning-answer-is-marked-needs-review);\n// Verified stays as it is (r.a-verified-answer-stays-verified); Flagged stays Flagged; Not run has no answer to mark ----\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof Collection) ? (o as List) : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap plan = asMap(v('plan'))\nMap names = asMap(plan.names)\nString tableId = str(v('tableId'))\nlong now = (v('now') ?: System.currentTimeMillis()) as long\nList cells = []\nint already = 0\nasList(v('answers')).each { Object o ->\n  Map a = [id: str(asMap(o).id)] + asMap(asMap(o).properties)\n  if (str(a.tableId) != tableId) return\n  if ((str(a.reviewState) ?: 'not-yet-verified') != 'not-yet-verified') return\n  String key = str(a.answer_key) ?: a.id\n  Map ev = [answerKey: key, tableId: tableId, kind: 'marked-needs-review-column-changed', by: 'clavia', at: now, detail: [column: str(names[str(a.columnId)])]]\n  // the mark already set stays set; the line is still written (k.same-time)\n  boolean has = a.needsReview == true\n  if (has) already++\n  cells << [key: key, rowId: str(a.rowId), columnId: str(a.columnId), oldAt: a.updatedAt ?: 0, has: has,\n            letter: a.hasWaiting == true ? 'W' : 'N', event: [ev]]\n}\nreturn [cells: cells, count: cells.size(), already: already]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        plan: whichAnswersMentionThe.result,
        tableId: t.tableId,
        now: RUN.currentTime,
        answers: theirAnswersInThese.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Loop
    for (const loop of each(theAnswersThatGet.result.cells, {
      captureIterations: true,
    })) {
      // Save the mark: guarded by the updatedAt read (spike rule 5); a lost race is read again and tried up to 3 times
      const saveTheMarkGuarded = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
        oldAt: loop.oldAt,
        done: loop.has,
      }, { disableLogging: false });
      // Loop
      for (const loop2 of range({
        start: 0,
        limit: 3,
        step: 1,
        captureIterations: true,
      })) {
        // Break
        breakIf(and(
          eq(saveTheMarkGuarded.done, true),
        ));
        // Write only if nobody wrote since the read, and it is still Not yet verified
        const writeOnlyIfNobody = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "SINGLE",
          triggerInputCondition: and(
            eq("properties_answer_key", loop.key),
            eq("properties_updatedAt", saveTheMarkGuarded.oldAt),
            eq("properties_reviewState", "not-yet-verified"),
          ),
          object_type: "legal_review_answer",
          skipIfBlank: false,
          skipVersionCapture: false,
          updateFields: [
            {
              fieldName: "properties.needsReview",
              actionType: "SET",
              setValue: true,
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
        // Read the answer again for the next try
        const readTheAnswerAgain = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_answer_key", loop.key),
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
              source: saveTheMarkGuarded.done,
              value: writeOnlyIfNobody.result,
            },
            {
              source: saveTheMarkGuarded.oldAt,
              value: readTheAnswerAgain.objects[0].properties.updatedAt,
            },
          ],
        }, { disableLogging: false });
      }
      // Condition
      if (and(
        eq(saveTheMarkGuarded.done, true),
      )) {
        // The cell's letter, by its own path
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_row",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: [
            {
              id: loop.rowId,
              updateFields: [
                {
                  fieldName: `properties.cs.${loop.columnId}`,
                  actionType: "SET",
                  setValue: loop.letter,
                },
              ],
            },
          ],
          unsetIfNull: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // History: marked it Needs review: <column> changed
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
          useRawPayload: true,
          rawPayload: loop.event,
          object_type: "legal_review_answer_event",
          skipIfBlank: false,
          skipUpdate: false,
          skipSchemaValidation: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
    }
    // Tell everyone with the table open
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
        rows: whichAnswersMentionThe.result.rowIds.map((v) => v),
        cols: whichAnswersMentionThe.result.mentioning.map((v) => v),
        kind: "cells",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      marked: theAnswersThatGet.result.count,
      already: theAnswersThatGet.result.already,
      columns: whichAnswersMentionThe.result.mentioning.map((v) => v),
    };
  },
);
