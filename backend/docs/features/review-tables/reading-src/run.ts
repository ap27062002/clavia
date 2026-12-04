import { automation, callable, op, each, RUN, and, eq, ne, gt, lt, isIn } from "@ua/automations";

const ANSWER_ROW_ID = "6b1154d6e214b10c69fef041";
const GROUPS = 5; // groups of 20 rows per run; then the run hands the rest to a fresh run of itself

export default automation(
  {
    name: "LB | Review Table Reading Run",
    description: "Review Tables, internal (started by LB | Review Table Reading Start and by itself): runs a table's readings one at a time, oldest first (legal-review-reading.start.r.one-reading-at-a-time-per-table). It takes the next waiting reading, shows its cells as being read (G), then reads its rows 20 at a time with LB | Review Table Answer Row, checking for a Stop between groups. After 5 groups it hands the rest to a fresh run of itself, so a 10,000-document reading never meets a run time limit. At the end it sets the reading Done with its counts and starts the next waiting reading. A running reading that has not moved for 15 minutes is picked up again. Not for the browser.",
    trigger: callable({
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: { type: "string" },
          appId: { type: "string" },
          readingId: { type: "string", title: "set by the run itself when it hands the rest of a reading on" },
          lastPos: { type: "number" },
          acc: { type: "object", additionalProperties: true },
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
          mode: { type: "string" },
          readingId: { type: "string" },
          acc: { type: "object", additionalProperties: true },
        },
      },
    }),
  },
  (t) => {
    // Internal only: a browser call has no parent run
    if (and(eq(RUN.parentExecutionId, ""), ne(RUN.workflowRunTimeType, "TEST"))) {
      return { success: false, reason: "NOT_ALLOWED", message: "Internal step of a reading." };
    }
    // The table's running reading
    const running = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_reading",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId), eq("properties_state", "running")),
      sortBy: [{ field: "properties.startedOn", order: "ASC" }],
      page: { limit: 5, paginateBy: "OFFSET" },
      fields: ["id", "properties.updatedAt", "properties.startedOn"],
    });
    // The table's oldest waiting reading
    const waiting = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_reading",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId), eq("properties_state", "waiting")),
      sortBy: [{ field: "properties.startedOn", order: "ASC" }],
      page: { limit: 1, paginateBy: "OFFSET" },
      fields: ["id", "properties.startedOn"],
    });
    // Which reading this run works on
    const route = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          readingId: { type: "string" },
          running: { type: "object", additionalProperties: true },
          waiting: { type: "object", additionalProperties: true },
          now: { type: "number" },
        },
      },
      output: {
        type: "object",
        properties: { mode: { type: "string" }, id: { type: "string" }, oldUpdatedAt: { type: "number" } },
      },
      parameters: { readingId: t.readingId, running: running, waiting: waiting, now: RUN.currentTime },
      code: "__G:rn_route__",
    });
    if (eq(route.result.mode, "busy")) {
      return { success: true, mode: "busy", readingId: route.result.id, message: "Another reading of this table runs; this one waits its turn." };
    }
    if (eq(route.result.mode, "idle")) {
      return { success: true, mode: "idle", message: "No reading waits on this table." };
    }
    if (eq(route.result.mode, "takeover")) {
      // Pick up a reading whose runner stopped (only one run wins it)
      const took = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        object_type: "legal_review_reading",
        numberOfRecordsToUpdate: "SINGLE",
        triggerInputCondition: and(eq("id", route.result.id), eq("properties_state", "running"), eq("properties_updatedAt", route.result.oldUpdatedAt)),
        updateFields: [{ fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime }],
      }, { onError: "CONTINUE" });
      if (ne(took.result, true)) {
        return { success: true, mode: "busy", readingId: route.result.id, message: "Another run picked the reading up." };
      }
      // Read the rest of it (cells it already wrote are not read twice)
      op("callables", "callables_call_automation", {
        automationId: RUN.workflowId,
        synchronous: false,
        version: "-1",
        parameters: { tableId: t.tableId, appId: t.appId, readingId: route.result.id, lastPos: -1, acc: {} },
      });
      return { success: true, mode: "takeover", readingId: route.result.id };
    }
    if (eq(route.result.mode, "claim")) {
      // Claim the oldest waiting reading (only one run wins it)
      const claimed = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        object_type: "legal_review_reading",
        numberOfRecordsToUpdate: "SINGLE",
        triggerInputCondition: and(eq("id", route.result.id), eq("properties_state", "waiting")),
        updateFields: [
          { fieldName: "properties.state", actionType: "SET", setValue: "running" },
          { fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime },
        ],
      }, { onError: "CONTINUE" });
      if (ne(claimed.result, true)) {
        return { success: true, mode: "busy", readingId: route.result.id, message: "Another run claimed the reading." };
      }
      // Two runs that claimed two readings at once: the older reading runs, the other waits again
      const runningNow = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        object_type: "legal_review_reading",
        numberOfRecordsToFetch: "MULTIPLE",
        triggerInputCondition: and(eq("properties_tableId", t.tableId), eq("properties_state", "running")),
        sortBy: [{ field: "properties.startedOn", order: "ASC" }],
        page: { limit: 1, paginateBy: "OFFSET" },
        fields: ["id"],
      });
      if (ne(runningNow.objects[0].id, route.result.id)) {
        // Wait again
        op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          object_type: "legal_review_reading",
          numberOfRecordsToUpdate: "SINGLE",
          triggerInputCondition: and(eq("id", route.result.id), eq("properties_state", "running")),
          updateFields: [{ fieldName: "properties.state", actionType: "SET", setValue: "waiting" }],
        }, { onError: "CONTINUE" });
        return { success: true, mode: "busy", readingId: route.result.id, message: "An older reading of this table runs first." };
      }
      // The reading
      const rd = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_review_reading",
        id: route.result.id,
      });
      // The table's columns
      const cols = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        object_type: "legal_review_column",
        numberOfRecordsToFetch: "MULTIPLE",
        triggerInputCondition: and(eq("properties_tableId", t.tableId)),
        page: { limit: 200, paginateBy: "OFFSET" },
        fields: ["id", "properties.deleted"],
      });
      // Paging through the reading's rows
      const mk = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", { pos: -1, more: "yes", objs: {} });
      while (eq(mk.more, "yes")) {
        if (eq(rd.properties.rows.all, true)) {
          // The next 500 rows of the table
          const pa = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            object_type: "legal_review_row",
            numberOfRecordsToFetch: "MULTIPLE",
            triggerInputCondition: and(eq("properties_tableId", t.tableId), ne("properties_deleted", true), gt("properties_position", mk.pos)),
            sortBy: [{ field: "properties.position", order: "ASC" }],
            page: { limit: 500, paginateBy: "OFFSET" },
            fields: ["id", "properties.position", "properties.cs"],
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: mk.objs, value: { objects: pa.objects } }] });
        } else {
          // The next 500 of the reading's own rows
          const pb = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            object_type: "legal_review_row",
            numberOfRecordsToFetch: "MULTIPLE",
            triggerInputCondition: and(eq("properties_tableId", t.tableId), isIn("id", rd.properties.rows.ids), ne("properties_deleted", true), gt("properties_position", mk.pos)),
            sortBy: [{ field: "properties.position", order: "ASC" }],
            page: { limit: 500, paginateBy: "OFFSET" },
            fields: ["id", "properties.position", "properties.cs"],
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: mk.objs, value: { objects: pb.objects } }] });
        }
        // Its cells still to be read
        const marks = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          input: {
            type: "object",
            properties: {
              reading: { type: "object", additionalProperties: true },
              page: { type: "object", additionalProperties: true },
              cols: { type: "object", additionalProperties: true },
              limit: { type: "number" },
              lastPos: { type: "number" },
              now: { type: "number" },
            },
          },
          output: {
            type: "object",
            properties: {
              updates: { type: "array", items: { type: "object", additionalProperties: true } },
              n: { type: "number" }, lastPos: { type: "number" }, more: { type: "string" },
              cols: { type: "array", items: { type: "string" } },
            },
          },
          parameters: { reading: rd, page: mk.objs, cols: cols, limit: 500, lastPos: mk.pos, now: RUN.currentTime },
          code: "__G:rn_mark__",
        });
        // Show them as being read
        for (const part of each(marks.result.updates, { repeatMode: "BATCH", batchSize: 100, captureIterations: false })) {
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
            { source: mk.pos, value: marks.result.lastPos },
            { source: mk.more, value: marks.result.more },
          ],
        });
      }
      // Tell everyone with the table open: the reading runs, its cells are being read
      op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
        input: {
          type: "object",
          additionalProperties: false,
          properties: { tableId: { type: "string" }, cols: { type: "array", items: { type: "string" } }, kind: { type: "string" } },
          required: [],
        },
        topicName: `legal_review_table_${t.tableId}`,
        applicationId: t.appId,
        parameters: { tableId: t.tableId, cols: rd.properties.columns, kind: "cells" },
      }, { onError: "CONTINUE" });
      op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
        input: {
          type: "object",
          additionalProperties: false,
          properties: { tableId: { type: "string" }, kind: { type: "string" } },
          required: [],
        },
        topicName: `legal_review_table_${t.tableId}`,
        applicationId: t.appId,
        parameters: { tableId: t.tableId, kind: "reading" },
      }, { onError: "CONTINUE" });
      // Read its rows in a fresh run
      op("callables", "callables_call_automation", {
        automationId: RUN.workflowId,
        synchronous: false,
        version: "-1",
        parameters: { tableId: t.tableId, appId: t.appId, readingId: route.result.id, lastPos: -1, acc: {} },
      });
      return { success: true, mode: "claim", readingId: route.result.id };
    }
    // ---- mode read: up to 5 groups of 20 rows of the handed reading ----
    const st = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", { pos: t.lastPos, more: "yes", groups: 0, acc: t.acc, objs: {} });
    while (and(eq(st.more, "yes"), lt(st.groups, GROUPS))) {
      // Stopped? (checked before every group)
      const rdx = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_review_reading",
        id: t.readingId,
      }, { onError: "CONTINUE" });
      if (ne(rdx.properties.state, "running")) {
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: st.more, value: "stopped" }] });
      } else {
        if (eq(rdx.properties.rows.all, true)) {
          // The next 20 rows of the table
          const ra = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            object_type: "legal_review_row",
            numberOfRecordsToFetch: "MULTIPLE",
            triggerInputCondition: and(eq("properties_tableId", t.tableId), ne("properties_deleted", true), gt("properties_position", st.pos)),
            sortBy: [{ field: "properties.position", order: "ASC" }],
            page: { limit: 20, paginateBy: "OFFSET" },
            fields: ["id", "properties.position"],
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: st.objs, value: { objects: ra.objects } }] });
        } else {
          // The next 20 of the reading's own rows
          const rb = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            object_type: "legal_review_row",
            numberOfRecordsToFetch: "MULTIPLE",
            triggerInputCondition: and(eq("properties_tableId", t.tableId), isIn("id", rdx.properties.rows.ids), ne("properties_deleted", true), gt("properties_position", st.pos)),
            sortBy: [{ field: "properties.position", order: "ASC" }],
            page: { limit: 20, paginateBy: "OFFSET" },
            fields: ["id", "properties.position"],
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: st.objs, value: { objects: rb.objects } }] });
        }
        // One Answer Row call per row
        const pg = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          parameters: { page: st.objs, tableId: t.tableId, readingId: t.readingId, appId: t.appId, limit: 20, lastPos: st.pos },
          code: "__G:rn_page__",
        });
        if (gt(pg.result.n, 0)) {
          // Read the 20 rows at once, and wait for them
          const rows = op("callables", "callables_call_automation_batch", {
            automationId: ANSWER_ROW_ID,
            version: "-1",
            synchronous: true,
            distributeWorkflowLoad: true,
            parametersList: pg.result.params.map((p) => ({ tableId: p.tableId, rowId: p.rowId, readingId: p.readingId, appId: p.appId })),
          }, { onError: "CONTINUE" });
          // Add them to the reading's counts
          const sum = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            input: {
              type: "object",
              properties: {
                acc: { type: "object", additionalProperties: true },
                results: { type: "array", items: { type: "object", additionalProperties: true } },
              },
            },
            output: { type: "object", properties: { acc: { type: "object", additionalProperties: true } } },
            parameters: { acc: st.acc, results: rows.result },
            code: "__G:rn_sum__",
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", { variables: [{ source: st.acc, value: sum.result.acc }] });
          // The reading is alive (a Stop in between is never overwritten)
          op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
            object_type: "legal_review_reading",
            numberOfRecordsToUpdate: "SINGLE",
            triggerInputCondition: and(eq("id", t.readingId), eq("properties_state", "running")),
            updateFields: [{ fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime }],
          }, { onError: "CONTINUE" });
          // Tell everyone with the table open: Reading N of M moved
          op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
            input: {
              type: "object",
              additionalProperties: false,
              properties: { tableId: { type: "string" }, kind: { type: "string" } },
              required: [],
            },
            topicName: `legal_review_table_${t.tableId}`,
            applicationId: t.appId,
            parameters: { tableId: t.tableId, kind: "reading" },
          }, { onError: "CONTINUE" });
        }
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            { source: st.pos, value: pg.result.lastPos },
            { source: st.more, value: pg.result.more },
            { source: st.groups, value: `=SUM(${st.groups},1)` },
          ],
        });
      }
    }
    if (eq(st.more, "stopped")) {
      return { success: true, mode: "stopped", readingId: t.readingId, acc: st.acc };
    }
    if (eq(st.more, "yes")) {
      // Hand the rest to a fresh run
      op("callables", "callables_call_automation", {
        automationId: RUN.workflowId,
        synchronous: false,
        version: "-1",
        parameters: { tableId: t.tableId, appId: t.appId, readingId: t.readingId, lastPos: st.pos, acc: st.acc },
      });
      return { success: true, mode: "continued", readingId: t.readingId, acc: st.acc };
    }
    // Every row is read: the reading is Done, with its counts (unless a Stop came first)
    const fin = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
      object_type: "legal_review_reading",
      numberOfRecordsToUpdate: "SINGLE",
      triggerInputCondition: and(eq("id", t.readingId), eq("properties_state", "running")),
      updateFields: [
        { fieldName: "properties.state", actionType: "SET", setValue: "done" },
        { fieldName: "properties.changed", actionType: "SET", setValue: st.acc.changed },
        { fieldName: "properties.toChoose", actionType: "SET", setValue: st.acc.toChoose },
        { fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime },
      ],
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
      applicationId: t.appId,
      parameters: { tableId: t.tableId, kind: "reading" },
    }, { onError: "CONTINUE" });
    // The next waiting reading of the table
    op("callables", "callables_call_automation", {
      automationId: RUN.workflowId,
      synchronous: false,
      version: "-1",
      parameters: { tableId: t.tableId, appId: t.appId },
    }, { onError: "CONTINUE" });
    return { success: true, mode: "done", readingId: t.readingId, acc: st.acc, message: "Done." };
  },
);
