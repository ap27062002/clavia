import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Better Copy",
    description: "Review Tables: Upload a better copy (legal-review-row.upload-a-better-copy). The owner, Edit people and Legal Admins replace a row's stored file with a PDF, DOC or DOCX copy; the row keeps its name, place and assignee; the copy gets a new fileVersion (copy-<time>, so its text is read afresh) and betterCopy true; a Repository or folder document's own file is untouched. Then every column is read for that row (LB | Review Table Reading Start kind better-copy); the reading clears Unreadable once text is read, or leaves it. Archived: NOT_ALLOWED. Other type: BAD_INPUT. Row gone: NOT_FOUND.",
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
          name: {
            type: "string",
          },
          fileVersion: {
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
          rowId: {
            type: "string",
          },
          file: {
            type: "string",
            title: "the stored copy (link or JSON)",
          },
          name: {
            type: "string",
            title: "the copy's file name, for the message",
          },
          fileKind: {
            type: "string",
            title: "pdf | doc | docx",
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
    // Read the row
    const readTheRow = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.rowId}), "-", ${t.rowId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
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
        "properties.tableId",
        "properties.name",
        "properties.deleted",
        "properties.fileVersion",
        "properties.folderVersion",
        "properties.folderItemId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Decide
    const decide = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          name: {
            type: "string",
          },
          rowUps: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          fileVersion: {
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
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowId: {
            type: "string",
          },
          file: {
            type: "string",
          },
          fileKind: {
            type: "string",
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Better Copy (legal-review-row.upload-a-better-copy) ----\nif (who) return who\n// r.only-who-may-add-documents-uploads\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins upload a better copy.')\nString rowId = str(v('rowId'))\nString file = str(v('file'))\nString kind = str(v('fileKind'))\n// r.another-type-is-refused (legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx)\nif (!(kind in ['pdf', 'doc', 'docx'])) return fail('BAD_INPUT', 'Only PDF, DOC and DOCX files can be added.')\nif (!rowId || !file) return fail('BAD_INPUT', 'Choose a file.')\nMap row = recsOf(v('rows')).find { it.id == rowId }\nif (row == null || str(row.tableId) != str(table.id) || row.deleted == true) return fail('NOT_FOUND', 'This document is no longer in the table.')\n// the row keeps its name, place and assignee; the copy is a new file version, so its text is read afresh\n// (r.upload-better-copy-file-no-text); a Repository or folder document's own file is left as it was\n// (r.a-better-copy-of-a-repository-or-folder-document); two copies at once: the later write wins (r.two-copies-at-once)\nString ver = 'copy-' + now\n// a folder row remembers the folder's version it was last read from, so the copy is not counted as a change\nString folderVer = str(row.folderVersion) ?: str(row.fileVersion)\nList fields = [setF('file', file), setF('fileKind', kind), setF('fileVersion', ver), setF('betterCopy', true), setF('updatedAt', now)]\nif (str(row.folderItemId) && folderVer && !folderVer.startsWith('copy-')) fields << setF('folderVersion', folderVer)\nreturn [ok: true, name: str(row.name), rowUps: [[id: rowId, updateFields: fields]], fileVersion: ver]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        rows: readTheRow.objects.map((v) => v),
        rowId: t.rowId,
        file: t.file,
        fileKind: t.fileKind,
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(decide.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: decide.result.reason,
        message: decide.result.message,
      };
    }
    // The row takes the copy
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_row",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: decide.result.rowUps.map((v) => ({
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
      count: 2,
      enabled: true,
      initialDelay: 300,
    }, disableLogging: false });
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
        rows: [
          t.rowId,
        ],
        cols: [],
        kind: "rows",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Read every column for the row (LB | Review Table Reading Start)
    op("callables", "callables_call_automation", {
      automationId: "6b11582775f0d76534d0b99d",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        kind: "better-copy",
        rowIds: [
          t.rowId,
        ],
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      name: decide.result.name,
      fileVersion: decide.result.fileVersion,
    };
  },
);
