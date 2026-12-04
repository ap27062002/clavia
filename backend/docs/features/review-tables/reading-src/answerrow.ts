import { automation, callable, op, each, RUN, and, eq, ne, gt, exists } from "@ua/automations";

const AGENT_ID = "e_6b113846592ad16c7bbb8757";
const DOC_TEXT_ID = "6b11531dbd4e1d2f5de9bd06";
const MARK_MENTIONS_ID = "6b11adae11d71a1b67f4d91c";
const LLM_ID = "66ac70650f725f5b425d12d8";
const SYSTEM_PROMPT = "__J:agent__";

export default automation(
  {
    name: "LB | Review Table Answer Row",
    description: "Review Tables, internal (a child of LB | Review Table Reading Run): reads ONE row of a running reading. Gets the file text once, asks the model for up to 10 columns per call in mention order (a column after the columns it mentions, their answers passed in), applies the re-run outcomes (legal-review-answer.read / .reread), writes answers + typed keys, details, history lines and the row's cell letters, and sends one live event. A failed call is tried once more, then the cell counts as not read. Not for the browser.",
    trigger: callable({
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: { type: "string" },
          rowId: { type: "string" },
          readingId: { type: "string" },
          appId: { type: "string" },
        },
        required: ["tableId", "rowId", "readingId"],
      },
      result: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean" },
          reason: { type: "string" },
          message: { type: "string" },
          rowId: { type: "string" },
          skipped: { type: "boolean" },
          counts: { type: "object", additionalProperties: true },
          startedAt: { type: "number" },
          endedAt: { type: "number" },
        },
      },
    }),
  },
  (t) => {
    // Internal only: a browser call has no parent run
    if (and(eq(RUN.parentExecutionId, ""), ne(RUN.workflowRunTimeType, "TEST"))) {
      return { success: false, reason: "NOT_ALLOWED", message: "Internal step of a reading." };
    }
    // The reading
    const reading = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_reading",
      id: t.readingId,
    }, { onError: "CONTINUE" });
    // The row
    const row = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_row",
      id: t.rowId,
    }, { onError: "CONTINUE" });
    // The table's columns
    const cols = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_column",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId)),
      sortBy: [{ field: "properties.position", order: "ASC" }],
      page: { limit: 200, paginateBy: "OFFSET" },
      fields: ["id", "properties.name", "properties.prompt", "properties.answerType", "properties.options", "properties.mentionedColumns", "properties.deleted"],
    });
    // The row's answers before reading (mentioned answers; cells a first reading leaves as they are)
    const ans0 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_answer",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId), eq("properties_rowId", t.rowId)),
      page: { limit: 200, paginateBy: "OFFSET" },
    });
    // The reader agent's model
    const agent = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "ai_agent",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("id", AGENT_ID)),
      page: { limit: 1, paginateBy: "OFFSET" },
      fields: ["properties.topicExecutionSettings.topicExecutionModel"],
    }, { onError: "CONTINUE" });
    // What this row reads, in mention order, cut into model calls
    const plan = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          reading: { type: "object", additionalProperties: true },
          row: { type: "object", additionalProperties: true },
          cols: { type: "object", additionalProperties: true },
          ans0: { type: "object", additionalProperties: true },
          agent: { type: "object", additionalProperties: true },
          tableId: { type: "string" },
          rowId: { type: "string" },
        },
      },
      output: {
        type: "object",
        properties: {
          go: { type: "string" }, why: { type: "string" }, cat: { type: "string" }, kind: { type: "string" },
          targets: { type: "array", items: { type: "string" } }, skipped: { type: "array", items: { type: "string" } },
          batches: { type: "array", items: { type: "object", additionalProperties: true } },
          names: { type: "object", additionalProperties: true }, modelId: { type: "string" }, rereadVerified: { type: "string" },
          prevLetters: { type: "object", additionalProperties: true },
          restore: { type: "object", additionalProperties: true },
        },
      },
      parameters: { reading: reading, row: row, cols: cols, ans0: ans0, agent: agent, tableId: t.tableId, rowId: t.rowId },
      code: "__G:ar_plan__",
    });
    if (eq(plan.result.go, "no")) {
      return { success: true, skipped: true, rowId: t.rowId, message: plan.result.why };
    }
    // Shared state of this row: what it has read so far
    const acc = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", { state: {}, unreadable: "no", docName: "" });
    if (eq(plan.result.go, "yes")) {
      // The file's text, read once for every column
      const doc = op("callables", "callables_call_automation", {
        automationId: DOC_TEXT_ID,
        synchronous: true,
        version: "-1",
        parameters: { tableId: t.tableId, rowId: t.rowId },
      }, { onError: "CONTINUE" });
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [{ source: acc.docName, value: doc.name }],
      });
      if (eq(doc.unreadable, true)) {
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [{ source: acc.unreadable, value: "yes" }],
        });
      } else {
        // The table's standing instructions
        const instr = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          object_type: "legal_review_instruction",
          numberOfRecordsToFetch: "MULTIPLE",
          triggerInputCondition: and(eq("properties_tableId", t.tableId)),
          sortBy: [{ field: "properties.number", order: "ASC" }],
          page: { limit: 100, paginateBy: "OFFSET" },
          fields: ["properties.number", "properties.rule"],
        }, { onError: "CONTINUE" });
        for (const batch of plan.result.batches) {
          // The model's message for this call
          const prompt = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            input: {
              type: "object",
              properties: {
                batch: { type: "object", additionalProperties: true },
                docText: { type: "string" },
                docName: { type: "string" },
                instr: { type: "object", additionalProperties: true },
                ans0: { type: "object", additionalProperties: true },
                acc: { type: "object", additionalProperties: true },
                names: { type: "object", additionalProperties: true },
              },
            },
            output: {
              type: "object",
              properties: {
                message: { type: "array", items: { type: "object", additionalProperties: true } },
                chars: { type: "number" }, cut: { type: "string" },
                columnIds: { type: "array", items: { type: "string" } }, instructions: { type: "number" },
              },
            },
            parameters: { batch: batch, docText: doc.text, docName: doc.name, instr: instr, ans0: ans0, acc: acc.state, names: plan.result.names },
            code: "__G:ar_prompt__",
          });
          // Ask the model
          const llm = op("callables", "callables_call_automation", {
            automationId: LLM_ID,
            runtimeConnections: {},
            inheritParentRuntimeConnections: false,
            synchronous: true,
            version: "-1",
            executeOnSameVM: false,
            parameters: {
              logProbs: false,
              maxTokens: 8000,
              temperature: 0,
              message: prompt.result.message.map((v) => ({ content: v.content, role: v.role })),
              modelId: batch.modelId,
              parentExecutionId: RUN.executionId,
              parentType: "LB | Review Table Answer Row",
              parentWorkflowId: RUN.workflowId,
              responseFormat: { type: "json_object" },
              systemPrompt: SYSTEM_PROMPT,
            },
          }, { onError: "CONTINUE" });
          // Keep what it read
          const parsed = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            input: {
              type: "object",
              properties: {
                llm: { type: "object", additionalProperties: true },
                batch: { type: "object", additionalProperties: true },
                acc: { type: "object", additionalProperties: true },
                last: { type: "string" },
              },
            },
            output: {
              type: "object",
              properties: { ok: { type: "string" }, err: { type: "string" }, acc: { type: "object", additionalProperties: true } },
            },
            parameters: { llm: llm, batch: batch, acc: acc.state, last: "no" },
            code: "__G:ar_parse__",
          });
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [{ source: acc.state, value: parsed.result.acc }],
          });
          if (ne(parsed.result.ok, "yes")) {
            // A failed read is tried once more
            const llm2 = op("callables", "callables_call_automation", {
              automationId: LLM_ID,
              runtimeConnections: {},
              inheritParentRuntimeConnections: false,
              synchronous: true,
              version: "-1",
              executeOnSameVM: false,
              parameters: {
                logProbs: false,
                maxTokens: 8000,
                temperature: 0,
                message: prompt.result.message.map((v) => ({ content: v.content, role: v.role })),
                modelId: batch.modelId,
                parentExecutionId: RUN.executionId,
                parentType: "LB | Review Table Answer Row (retry)",
                parentWorkflowId: RUN.workflowId,
                responseFormat: { type: "json_object" },
                systemPrompt: SYSTEM_PROMPT,
              },
            }, { onError: "CONTINUE" });
            // Keep what the second try read; what is still missing counts as not read
            const parsed2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
              input: {
                type: "object",
                properties: {
                  llm: { type: "object", additionalProperties: true },
                  batch: { type: "object", additionalProperties: true },
                  acc: { type: "object", additionalProperties: true },
                  last: { type: "string" },
                },
              },
              output: {
                type: "object",
                properties: { ok: { type: "string" }, err: { type: "string" }, acc: { type: "object", additionalProperties: true } },
              },
              parameters: { llm: llm2, batch: batch, acc: acc.state, last: "yes" },
              code: "__G:ar_parse__",
            });
            op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
              variables: [{ source: acc.state, value: parsed2.result.acc }],
            });
          }
        }
      }
    }
    // Is the reading still running (a Stop pressed while this row was read writes no half-read answer)
    const rd2 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_reading",
      id: t.readingId,
    }, { onError: "CONTINUE" });
    // The row's answers and details now (re-run outcomes compare with what is there at write time)
    const ans1 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_answer",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId), eq("properties_rowId", t.rowId)),
      page: { limit: 200, paginateBy: "OFFSET" },
    });
    const det1 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_answer_detail",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("properties_tableId", t.tableId), eq("properties_rowId", t.rowId)),
      page: { limit: 200, paginateBy: "OFFSET" },
      fields: ["properties.columnId", "properties.reasoning", "properties.citations", "properties.twoAnswers", "properties.claviasReading", "properties.verifiedBy", "properties.verifiedOn", "properties.flaggedBy"],
    });
    // Every write of this row
    const write = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          plan: { type: "object", additionalProperties: true },
          acc: { type: "object", additionalProperties: true },
          ans1: { type: "object", additionalProperties: true },
          det1: { type: "object", additionalProperties: true },
          tableId: { type: "string" },
          rowId: { type: "string" },
          readingId: { type: "string" },
          now: { type: "number" },
          unreadable: { type: "string" },
          rstate: { type: "string" },
        },
      },
      output: {
        type: "object",
        properties: {
          answerUpdates: { type: "array", items: { type: "object", additionalProperties: true } },
          detailUpdates: { type: "array", items: { type: "object", additionalProperties: true } },
          events: { type: "array", items: { type: "object", additionalProperties: true } },
          rowUpdates: { type: "array", items: { type: "object", additionalProperties: true } },
          cols: { type: "array", items: { type: "string" } },
          undos: { type: "array", items: { type: "object", additionalProperties: true } },
          changedCols: { type: "array", items: { type: "string" } },
          anyChanged: { type: "string" },
          counts: { type: "object", additionalProperties: true },
        },
      },
      parameters: {
        plan: plan.result, acc: acc.state, ans1: ans1, det1: det1, tableId: t.tableId, rowId: t.rowId,
        readingId: t.readingId, now: RUN.currentTime, unreadable: acc.unreadable, rstate: rd2.properties.state,
      },
      code: "__G:ar_write__",
    });
    // The answers (a new key can fail softly the first time: the batch is sent again, as an update)
    for (const part of each(write.result.answerUpdates, { repeatMode: "BATCH", batchSize: 100, captureIterations: false })) {
      const wa = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer",
        skipIfBlank: false,
        skipSchemaValidation: true,
        unsetIfNull: false,
        updates: part.map((u) => ({
          id: u.id,
          updateFields: u.updateFields.map((f) => ({ fieldName: f.fieldName, actionType: f.actionType, setValue: f.setValue })),
        })),
      }, { onError: "CONTINUE" });
      if (gt(wa.failedCount, 0)) {
        // Send the answers again
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer",
          skipIfBlank: false,
          skipSchemaValidation: true,
          unsetIfNull: false,
          updates: part.map((u) => ({
            id: u.id,
            updateFields: u.updateFields.map((f) => ({ fieldName: f.fieldName, actionType: f.actionType, setValue: f.setValue })),
          })),
        }, { onError: "CONTINUE" });
      }
    }
    // The details (reasoning, citations, readings)
    for (const part of each(write.result.detailUpdates, { repeatMode: "BATCH", batchSize: 100, captureIterations: false })) {
      const wd = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_detail",
        skipIfBlank: false,
        skipSchemaValidation: true,
        unsetIfNull: false,
        updates: part.map((u) => ({
          id: u.id,
          updateFields: u.updateFields.map((f) => ({ fieldName: f.fieldName, actionType: f.actionType, setValue: f.setValue })),
        })),
      }, { onError: "CONTINUE" });
      if (gt(wd.failedCount, 0)) {
        // Send the details again
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer_detail",
          skipIfBlank: false,
          skipSchemaValidation: true,
          unsetIfNull: false,
          updates: part.map((u) => ({
            id: u.id,
            updateFields: u.updateFields.map((f) => ({ fieldName: f.fieldName, actionType: f.actionType, setValue: f.setValue })),
          })),
        }, { onError: "CONTINUE" });
      }
    }
    // The History lines
    for (const part of each(write.result.events, { repeatMode: "BATCH", batchSize: 500, captureIterations: false })) {
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        object_type: "legal_review_answer_event",
        useRawPayload: true,
        rawPayload: part,
        skipIfBlank: false,
        skipUpdate: false,
      }, { onError: "CONTINUE" });
    }
    // The row's cell letters, each by its own path (several readers of one row never lose a letter)
    for (const part of each(write.result.rowUpdates, { repeatMode: "BATCH", batchSize: 50, captureIterations: false })) {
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
    // What Undo under Answer updated needs (legal-review-answer.reread.r.undo-puts-the-old-answer-back)
    for (const part of each(write.result.undos, { repeatMode: "BATCH", batchSize: 100, captureIterations: false })) {
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipSchemaValidation: true,
        unsetIfNull: false,
        updates: part.map((u) => ({
          id: u.id,
          updateFields: u.updateFields.map((f) => ({ fieldName: f.fieldName, actionType: f.actionType, setValue: f.setValue })),
        })),
      }, { onError: "CONTINUE" });
    }
    // Answers that mention a changed answer are marked Needs review (legal-review-answer.mark-a-mentioning-answer); the
    // columns this reading reads in this row are read with the new answers and are left out
    if (eq(write.result.anyChanged, "yes")) {
      op("callables", "callables_call_automation", {
        automationId: MARK_MENTIONS_ID,
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: { tableId: t.tableId, rowIds: [t.rowId], columnIds: write.result.changedCols, skipColumnIds: plan.result.targets },
        executeOnSameVM: false,
      }, { onError: "CONTINUE" });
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
      applicationId: t.appId,
      parameters: { tableId: t.tableId, rows: [t.rowId], cols: write.result.cols, kind: "cells" },
    }, { onError: "CONTINUE" });
    return {
      success: true, skipped: false, rowId: t.rowId, counts: write.result.counts,
      startedAt: RUN.workflowStartTime, endedAt: RUN.currentTime,
    };
  },
);
