import { automation, callable, op, RUN, and, eq, ne } from "@ua/automations";

const ACCESS_ID = "6b1136de28436a28f766d612";
const RUN_ID = "6b11579c8a158724af00a881";

export default automation(
  {
    name: "LB | Review Table Reading Start",
    description: "Review Tables (legal-review-reading.start; ReviewTableApi.rerun, and called by Add Columns / Add Documents / other actions): makes one reading of a table for its columns (each after the columns it mentions) and rows, waiting its turn behind a running reading of the same table (FIFO), then starts LB | Review Table Reading Run. Gated: the owner, Edit and Legal Admins; never on an archived table.",
    trigger: callable({
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: { type: "string" },
          kind: { type: "string", title: "one of the 14 reading kinds; left out = a re-run worked out from the scope" },
          columnIds: { type: "array", items: { type: "string" }, title: "the columns to read; left out = every column" },
          rowIds: { type: "array", items: { type: "string" }, title: "the rows to read; left out = every row" },
          alsoVerified: { type: "boolean", title: "re-read the verified answers too (a re-run only)" },
        },
        required: ["tableId"],
      },
      result: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean" },
          reason: { type: "string" },
          message: { type: "string" },
          reading: { type: "object", additionalProperties: true },
        },
      },
    }),
  },
  (t) => {
    if (eq(t.tableId, "")) {
      return { success: false, reason: "BAD_INPUT", message: "Say which table." };
    }
    // Who the caller is on the table, and which asked rows are still in it
    const gate = op("callables", "callables_call_automation", {
      automationId: ACCESS_ID,
      synchronous: true,
      version: "-1",
      parameters: { tableId: t.tableId, rowIds: t.rowIds },
    }, { onError: "CONTINUE" });
    // The table's columns
    const cols = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_column",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId)),
      sortBy: [{ field: "properties.position", order: "ASC" }],
      page: { limit: 200, paginateBy: "OFFSET" },
      fields: ["id", "properties.mentionedColumns", "properties.deleted"],
    });
    // A reading of this table that runs now
    const running = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_reading",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId), eq("properties_state", "running")),
      page: { limit: 1, paginateBy: "OFFSET" },
      fields: ["id"],
    });
    // How many documents the table has
    const rowCount = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      object_type: "legal_review_row",
      triggerInputCondition: and(eq("properties_tableId", t.tableId), ne("properties_deleted", true)),
    });
    // Who may start it, what it reads, its total
    const decide = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          gate: { type: "object", additionalProperties: true },
          cols: { type: "object", additionalProperties: true },
          running: { type: "object", additionalProperties: true },
          tableId: { type: "string" },
          kind: { type: "string" },
          columnIds: { type: "array", items: { type: "string" } },
          rowIds: { type: "array", items: { type: "string" } },
          alsoVerified: { type: "boolean" },
          rowCount: { type: "number" },
          now: { type: "number" },
        },
      },
      output: {
        type: "object",
        properties: {
          ok: { type: "string" }, reason: { type: "string" }, message: { type: "string" },
          record: { type: "object", additionalProperties: true }, state: { type: "string" }, total: { type: "number" },
          columns: { type: "array", items: { type: "string" } }, kind: { type: "string" },
        },
      },
      parameters: {
        gate: gate, cols: cols, running: running, tableId: t.tableId, kind: t.kind, columnIds: t.columnIds, rowIds: t.rowIds,
        alsoVerified: t.alsoVerified, rowCount: rowCount.count, now: RUN.currentTime,
      },
      code: "__G:rs_decide__",
    });
    if (eq(decide.result.ok, "no")) {
      return { success: false, reason: decide.result.reason, message: decide.result.message };
    }
    if (eq(decide.result.ok, "none")) {
      return { success: true, message: "Nothing to read." };
    }
    // The reading, waiting its turn
    const made = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
      object_type: "legal_review_reading",
      useRawPayload: true,
      rawPayload: decide.result.record,
      skipIfBlank: false,
    });
    // Start the table's readings in turn (in the background)
    op("callables", "callables_call_automation", {
      automationId: RUN_ID,
      synchronous: false,
      version: "-1",
      parameters: { tableId: t.tableId, appId: RUN.applicationId },
    }, { onError: "CONTINUE" });
    // Tell everyone with the table open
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
    return {
      success: true,
      reading: { readingId: made.id, kind: decide.result.kind, state: decide.result.state, read: 0, total: decide.result.total, columns: decide.result.columns },
    };
  },
);
