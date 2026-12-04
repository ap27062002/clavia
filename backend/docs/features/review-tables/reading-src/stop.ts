import { automation, callable, op, each, RUN, and, eq, ne, gt, isIn } from "@ua/automations";

const ACCESS_ID = "6b1136de28436a28f766d612";
const RUN_ID = "6b11579c8a158724af00a881";

export default automation(
  {
    name: "LB | Review Table Reading Stop",
    description: "Review Tables (legal-review-reading.stop; ReviewTableApi.stopReading): stops a waiting or running reading at once. Every answer it wrote stays; each cell it had not reached gets back the letter it had (or none). A reading that already ended is left as it is. Then the next waiting reading of the table runs. Gated: the owner, Edit and Legal Admins, not only the starter.",
    trigger: callable({
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: { type: "string" },
          readingId: { type: "string" },
        },
        required: ["tableId", "readingId"],
      },
      result: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean" },
          reason: { type: "string" },
          message: { type: "string" },
          state: { type: "string" },
        },
      },
    }),
  },
  (t) => {
    if (eq(t.tableId, "")) {
      return { success: false, reason: "BAD_INPUT", message: "Say which table." };
    }
    if (eq(t.readingId, "")) {
      return { success: false, reason: "BAD_INPUT", message: "Say which reading." };
    }
    // Who the caller is on the table
    const gate = op("callables", "callables_call_automation", {
      automationId: ACCESS_ID,
      synchronous: true,
      version: "-1",
      parameters: { tableId: t.tableId },
    }, { onError: "CONTINUE" });
    // The reading
    const rd = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_reading",
      id: t.readingId,
    }, { onError: "CONTINUE" });
    // May they stop it, and is it still on
    const dec = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          gate: { type: "object", additionalProperties: true },
          reading: { type: "object", additionalProperties: true },
          tableId: { type: "string" },
        },
      },
      output: {
        type: "object",
        properties: { ok: { type: "string" }, reason: { type: "string" }, message: { type: "string" }, state: { type: "string" } },
      },
      parameters: { gate: gate, reading: rd, tableId: t.tableId },
      code: "__G:st_decide__",
    });
    if (eq(dec.result.ok, "no")) {
      return { success: false, reason: dec.result.reason, message: dec.result.message };
    }
    if (eq(dec.result.ok, "ended")) {
      return { success: true, state: dec.result.state, message: "This reading has already ended." };
    }
    // Stopped, at once (a reading that ends in between is left as it is)
    const stopped = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
      object_type: "legal_review_reading",
      numberOfRecordsToUpdate: "SINGLE",
      triggerInputCondition: and(eq("id", t.readingId), eq("properties_state", dec.result.state)),
      updateFields: [
        { fieldName: "properties.state", actionType: "SET", setValue: "stopped" },
        { fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime },
      ],
    }, { onError: "CONTINUE" });
    if (ne(stopped.result, true)) {
      return { success: true, state: "done", message: "This reading has already ended." };
    }
    if (eq(dec.result.state, "running")) {
      // Paging through the reading's rows
      const pg = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", { pos: -1, more: "yes", objs: {} });
      while (eq(pg.more, "yes")) {
        if (eq(rd.properties.rows.all, true)) {
          // The next 100 rows of the table
          const pa = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            object_type: "legal_review_row",
            numberOfRecordsToFetch: "MULTIPLE",
            triggerInputCondition: and(eq("properties_tableId", t.tableId), ne("properties_deleted", true), gt("properties_position", pg.pos)),
            sortBy: [{ field: "properties.position", order: "ASC" }],
            page: { limit: 100, paginateBy: "OFFSET" },
            fields: ["id", "properties.position", "properties.cs"],
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: pg.objs, value: { objects: pa.objects } }] });
        } else {
          // The next 100 of the reading's own rows
          const pb = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            object_type: "legal_review_row",
            numberOfRecordsToFetch: "MULTIPLE",
            triggerInputCondition: and(eq("properties_tableId", t.tableId), isIn("id", rd.properties.rows.ids), ne("properties_deleted", true), gt("properties_position", pg.pos)),
            sortBy: [{ field: "properties.position", order: "ASC" }],
            page: { limit: 100, paginateBy: "OFFSET" },
            fields: ["id", "properties.position", "properties.cs"],
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: pg.objs, value: { objects: pb.objects } }] });
        }
        // Their ids
        const ids = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          input: {
            type: "object",
            properties: {
              page: { type: "object", additionalProperties: true },
              tableId: { type: "string" },
              readingId: { type: "string" },
              appId: { type: "string" },
              limit: { type: "number" },
              lastPos: { type: "number" },
            },
          },
          output: {
            type: "object",
            properties: {
              params: { type: "array", items: { type: "object", additionalProperties: true } },
              n: { type: "number" }, lastPos: { type: "number" }, more: { type: "string" },
              rows: { type: "array", items: { type: "string" } },
            },
          },
          parameters: { page: pg.objs, tableId: t.tableId, readingId: t.readingId, appId: "", limit: 100, lastPos: pg.pos },
          code: "__G:rn_page__",
        });
        // Their answers
        const answers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          object_type: "legal_review_answer",
          numberOfRecordsToFetch: "MULTIPLE",
          triggerInputCondition: and(eq("properties_tableId", t.tableId), isIn("properties_rowId", ids.result.rows)),
          page: { limit: 10000, paginateBy: "OFFSET" },
          fields: ["properties.rowId", "properties.columnId", "properties.value", "properties.emptyKind", "properties.reviewState", "properties.needsReview", "properties.hasWaiting"],
        }, { onError: "CONTINUE" });
        // Each cell still shown as being read gets back its own letter
        const back = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          input: {
            type: "object",
            properties: {
              reading: { type: "object", additionalProperties: true },
              page: { type: "object", additionalProperties: true },
              answers: { type: "object", additionalProperties: true },
              limit: { type: "number" },
              lastPos: { type: "number" },
              now: { type: "number" },
            },
          },
          output: {
            type: "object",
            properties: {
              updates: { type: "array", items: { type: "object", additionalProperties: true } },
              rows: { type: "array", items: { type: "string" } },
              rowIds: { type: "array", items: { type: "string" } },
              n: { type: "number" }, lastPos: { type: "number" }, more: { type: "string" },
            },
          },
          parameters: { reading: rd, page: pg.objs, answers: answers, limit: 100, lastPos: pg.pos, now: RUN.currentTime },
          code: "__G:st_restore__",
        });
        for (const part of each(back.result.updates, { repeatMode: "BATCH", batchSize: 100, captureIterations: false })) {
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
            object_type: "legal_review_row",
            skipIfBlank: false,
            skipSchemaValidation: true,
            unsetIfNull: false,
            updates: part.map((u) => ({
              id: u.id,
              updateFields: u.updateFields.map((f) => ({ fieldName: f.fieldName, actionType: f.actionType, setValue: f.setValue })),
            })),
          }, { onError: "CONTINUE" });
        }
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            { source: pg.pos, value: back.result.lastPos },
            { source: pg.more, value: back.result.more },
          ],
        });
      }
      // Tell everyone with the table open: the cells changed
      op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
        input: {
          type: "object",
          additionalProperties: false,
          properties: { tableId: { type: "string" }, cols: { type: "array", items: { type: "string" } }, kind: { type: "string" } },
          required: [],
        },
        topicName: `legal_review_table_${t.tableId}`,
        applicationId: RUN.applicationId,
        parameters: { tableId: t.tableId, cols: rd.properties.columns, kind: "cells" },
      }, { onError: "CONTINUE" });
    }
    // Tell everyone with the table open: the reading is Stopped
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: { tableId: { type: "string" }, kind: { type: "string" } },
        required: [],
      },
      topicName: `legal_review_table_${t.tableId}`,
      applicationId: RUN.applicationId,
      parameters: { tableId: t.tableId, kind: "reading" },
    }, { onError: "CONTINUE" });
    // The next waiting reading of the table
    op("callables", "callables_call_automation", {
      automationId: RUN_ID,
      synchronous: false,
      version: "-1",
      parameters: { tableId: t.tableId, appId: RUN.applicationId },
    }, { onError: "CONTINUE" });
    return { success: true, state: "stopped", message: "Stopped. The answers read so far are kept." };
  },
);
