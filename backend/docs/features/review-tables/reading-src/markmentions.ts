import { automation, callable, op, each, range, breakIf, RUN, and, eq, ne, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Mark Mentions",
    description: "Review Tables, internal (called by Edit Answer, Choose Reading and Answer Row): given a table, rows and the columns whose answers changed, finds the columns whose prompts mention them and marks the same rows' Not yet verified answers Needs review (legal-review-answer.mark-a-mentioning-answer). Verified and Flagged answers stay as they are; nothing is read again. Each mark is a guarded save (updatedAt, 3 tries), sets the cell letter by its path, writes the History line 'marked it Needs review: <column> changed' under Clavia, and sends one live event. Not for the browser.",
    trigger: callable({
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: { type: "string" },
          rowIds: { type: "array", items: { type: "string" } },
          columnIds: { type: "array", items: { type: "string" }, title: "the columns whose answers changed" },
          skipColumnIds: { type: "array", items: { type: "string" }, title: "columns the caller writes itself in this act (read after the ones they mention)" },
        },
        required: ["tableId", "rowIds", "columnIds"],
      },
      result: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean" },
          reason: { type: "string" },
          message: { type: "string" },
          marked: { type: "number" },
          already: { type: "number" },
          columns: { type: "array", items: { type: "string" } },
        },
      },
    }),
  },
  (t) => {
    // Internal only: a browser call has no parent run
    if (and(eq(RUN.parentExecutionId, ""), ne(RUN.workflowRunTimeType, "TEST"))) {
      return { success: false, reason: "NOT_ALLOWED", message: "Internal step of a change to an answer." };
    }
    // The table's columns and what they mention
    const cols = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_column",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`)),
      page: { limit: 200, paginateBy: "OFFSET" },
      fields: ["id", "properties.tableId", "properties.name", "properties.mentionedColumns", "properties.deleted"],
    });
    // Which answers mention the changed ones
    const plan = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          tableId: { type: "string" },
          rowIds: { type: "array", items: { type: "string" } },
          columnIds: { type: "array", items: { type: "string" } },
          skipColumnIds: { type: "array", items: { type: "string" } },
          cols: { type: "array", items: { type: "object", additionalProperties: true } },
        },
      },
      output: {
        type: "object",
        properties: {
          ok: { type: "boolean" },
          reason: { type: "string" },
          message: { type: "string" },
          keys: { type: "array", items: { type: "string" } },
          mentioning: { type: "array", items: { type: "string" } },
          names: { type: "object", additionalProperties: true },
          rowIds: { type: "array", items: { type: "string" } },
        },
      },
      parameters: {
        tableId: t.tableId, rowIds: t.rowIds, columnIds: t.columnIds, skipColumnIds: t.skipColumnIds,
        cols: cols.objects.map((v) => v),
      },
      code: "__G:mm_plan__",
    });
    if (eq(plan.result.ok, false)) {
      return { success: false, reason: plan.result.reason, message: plan.result.message };
    }
    // Their answers in these rows
    const answers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_answer",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(isIn("properties_answer_key", plan.result.keys)),
      page: { limit: 5000, paginateBy: "OFFSET" },
      fields: ["id", "properties.answer_key", "properties.tableId", "properties.rowId", "properties.columnId", "properties.reviewState", "properties.needsReview", "properties.hasWaiting", "properties.updatedAt"],
    });
    // The answers that get the mark
    const pick = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          plan: { type: "object", additionalProperties: true },
          tableId: { type: "string" },
          now: { type: "number" },
          answers: { type: "array", items: { type: "object", additionalProperties: true } },
        },
      },
      output: {
        type: "object",
        properties: {
          cells: { type: "array", items: { type: "object", additionalProperties: true } },
          count: { type: "number" },
          already: { type: "number" },
        },
      },
      parameters: { plan: plan.result, tableId: t.tableId, now: RUN.currentTime, answers: answers.objects.map((v) => v) },
      code: "__G:mm_cells__",
    });
    for (const cell of each(pick.result.cells, { captureIterations: false })) {
      // Save the mark: guarded by the updatedAt read (spike rule 5); a lost race is read again and tried up to 3 times
      const g = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", { oldAt: cell.oldAt, done: cell.has });
      for (const tryN of range({ start: 0, limit: 3, step: 1, captureIterations: false })) {
        breakIf(and(eq(g.done, true)));
        // Write only if nobody wrote since the read, and it is still Not yet verified
        const w = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "SINGLE",
          triggerInputCondition: and(
            eq("properties_answer_key", cell.key),
            eq("properties_updatedAt", g.oldAt),
            eq("properties_reviewState", "not-yet-verified"),
          ),
          object_type: "legal_review_answer",
          skipIfBlank: false,
          updateFields: [
            { fieldName: "properties.needsReview", actionType: "SET", setValue: true },
            { fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime },
          ],
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { onError: "CONTINUE" });
        // Read the answer again for the next try
        const again = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          object_type: "legal_review_answer",
          numberOfRecordsToFetch: "MULTIPLE",
          triggerInputCondition: and(eq("properties_answer_key", cell.key)),
          page: { limit: 1, paginateBy: "OFFSET" },
          fields: ["id", "properties.updatedAt"],
        });
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            { source: g.done, value: w.result },
            { source: g.oldAt, value: again.objects[0].properties.updatedAt },
          ],
        });
      }
      if (eq(g.done, true)) {
        // The cell's letter, by its own path
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_row",
          skipIfBlank: false,
          skipSchemaValidation: true,
          unsetIfNull: false,
          updates: [{ id: cell.rowId, updateFields: [{ fieldName: `properties.cs.${cell.columnId}`, actionType: "SET", setValue: cell.letter }] }],
        }, { onError: "CONTINUE" });
        // History: marked it Needs review: <column> changed
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
          object_type: "legal_review_answer_event",
          useRawPayload: true,
          rawPayload: cell.event,
          skipIfBlank: false,
          skipUpdate: false,
        }, { onError: "CONTINUE" });
      }
    }
    // Tell everyone with the table open
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: { type: "string" },
          rows: { type: "array", items: { type: "string" } },
          cols: { type: "array", items: { type: "string" } },
          kind: { type: "string" },
        },
        required: [],
      },
      topicName: `legal_review_table_${t.tableId}`,
      applicationId: "app-7d0745e1e831",
      parameters: { tableId: t.tableId, rows: plan.result.rowIds, cols: plan.result.mentioning, kind: "cells" },
    }, { onError: "CONTINUE" });
    return { success: true, marked: pick.result.count, already: pick.result.already, columns: plan.result.mentioning };
  },
);
