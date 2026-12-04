import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Rename Table",
    description: "Review Tables: renames the table (legal-review-table.rename): owner, Edit and Legal Admins, not while archived; up to 100 characters; an empty name keeps the old one; only the name and Last updated change; the later save wins. The chat title is not changed here (left for the chat side). Live event.",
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
          name: {
            type: "string",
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
          name: {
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
    // Check the name
    const checkTheName = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          any: {
            type: "boolean",
          },
          name: {
            type: "string",
          },
          tableUpserts: {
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
          cols: {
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
          name: {
            type: "string",
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Rename Table (legal-review-table.rename) ----\nif (who) return who\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins rename this table.')\nString n = v('name') == null ? '' : v('name').toString().trim().replaceAll(/\\s+/, ' ')\n// an empty box keeps the old name\nif (!n || n == str(table.name)) return [ok: true, any: false, name: str(table.name), tableUpserts: [], rows: [], cols: []]\nif (n.length() > 100) return fail('BAD_INPUT', 'A table name is at most 100 characters.')\n// only the name and Last updated change; two at once: the later save wins\nreturn [ok: true, any: true, name: n, tableUpserts: [[id: str(table.id), updateFields: [setF('name', n), setF('lastUpdated', now)]]], rows: [], cols: []]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        name: t.name,
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheName.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheName.result.reason,
        message: checkTheName.result.message,
      };
    }
    // Condition
    if (and(
      eq(checkTheName.result.any, true),
    )) {
      // Save the name
      for (const saveTheName of each(checkTheName.result.tableUpserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_table",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: saveTheName.map((v) => ({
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
    }
    // Callable
    return {
      success: true,
      name: checkTheName.result.name,
    };
  },
);
