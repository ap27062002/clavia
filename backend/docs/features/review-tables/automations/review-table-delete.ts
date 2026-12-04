import { automation, callable, op, RUN, TRIGGER, and, each, eq, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Delete",
    description: "Review Tables: deletes a table for good (legal-review-table.delete): the owner and Legal Admins, Active or Archived; no Undo. A waiting or running reading is stopped, the table record goes at once (it leaves every list; an open page reads NOT_FOUND), a live event tells open pages, then LB | Review Table Erase (6b11636eb0aff84c019d14f0; the call is retried with backoff, and Erase re-queues itself until nothing is left) erases its rows, columns, answers, details, History, comments, readings, views, instructions, watched folders and document text 500 at a time (at once for up to 500 rows, in the background for more). The documents stay where they came from.",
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
            title: "NOT_ALLOWED|NOT_FOUND|BAD_INPUT|TOO_MANY|CONFLICT|FAILED",
          },
          message: {
            type: "string",
          },
          deleted: {
            type: "boolean",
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
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Who the caller is on this table (LB | Review Table Access)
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
    // Read the table
    const readTheTable = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Its readings
    const itsReadings = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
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
        "properties.state",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // May the caller delete it?
    const mayTheCallerDelete = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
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
          readingUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasReadings: {
            type: "boolean",
          },
          big: {
            type: "boolean",
          },
          name: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          gate: {
            type: "object",
            additionalProperties: true,
          },
          callerId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          readings: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Delete (legal-review-table.delete) ----\nif (who) return who\n// delete.r.owner-and-legal-admins-only: in either status\nif (!full) return fail('NOT_ALLOWED', 'Only the owner and Legal Admins delete this table.')\n// delete.r.what-else-goes-with-the-table: a running or waiting reading is stopped first, so it writes nothing more\nList readingUps = recsOf(v('readings')).findAll { str(it.state) in ['waiting', 'running'] }.collect { Map r -> [id: r.id, updateFields: [setF('state', 'stopped'), setF('updatedAt', now)]] }\nlong rows = numOr(table.rowCount, 0L)\nreturn [ok: true, readingUpserts: readingUps, hasReadings: !readingUps.isEmpty(), big: rows > 500, name: str(table.name)]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        readings: itsReadings.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(mayTheCallerDelete.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: mayTheCallerDelete.result.reason,
        message: mayTheCallerDelete.result.message,
      };
    }
    // Condition
    if (and(
      eq(mayTheCallerDelete.result.hasReadings, true),
    )) {
      // Stop its readings
      for (const stopItsReading of each(mayTheCallerDelete.result.readingUpserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_reading",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: stopItsReading.map((v) => ({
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
        }, { retryConfig: {
          captureRetries: false,
          count: 1,
          enabled: true,
          initialDelay: 300,
        }, disableLogging: false });
      }
    }
    // Delete the table (it leaves every list at once)
    op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
      triggerInputCondition: and(
        eq("id", t.tableId),
      ),
      writeThroughSessionVariables: false,
      object_type: "legal_review_table",
      numberOfRecordsToDelete: "SINGLE",
    }, { disableLogging: false });
    // Tell open tables (live event)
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
        rows: [],
        cols: [],
        kind: "table",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Condition
    if (or(
      eq(mayTheCallerDelete.result.big, true),
      eq(mayTheCallerDelete.result.hasReadings, true),
    )) {
      // Erase everything that was the table's (LB | Review Table Erase, in the background)
      op("callables", "callables_call_automation", {
        automationId: "6b11636eb0aff84c019d14f0",
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          settle: true,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 2000,
        maxDelay: 30000,
      }, disableLogging: false });
    } else {
      // Erase everything that was the table's (LB | Review Table Erase)
      op("callables", "callables_call_automation", {
        automationId: "6b11636eb0aff84c019d14f0",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          settle: false,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 2000,
        maxDelay: 30000,
      }, disableLogging: false });
    }
    // Callable
    return {
      success: true,
      deleted: true,
    };
  },
);
