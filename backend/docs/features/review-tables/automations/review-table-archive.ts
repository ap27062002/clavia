import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Archive",
    description: "Review Tables: Archive (legal-review-table.archive): the owner and Legal Admins, at once, no dialog (the browser gives Undo, which is Restore). A waiting or running reading is stopped (LB | Review Table Reading Stop), every watched folder is paused (watching false), and the table becomes Archived: read only, seen by its owner and Legal Admins alone. Everything in it is kept. An already archived table is left as it is (changed:false). Live event.",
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
          changed: {
            type: "boolean",
          },
          status: {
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
    // Its watched folders
    const itsWatchedFolders = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_watched_folder",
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
      ],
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
    // May the caller archive it?
    const mayTheCallerArchive = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          changed: {
            type: "boolean",
          },
          status: {
            type: "string",
          },
          tableUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          folderUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasFolders: {
            type: "boolean",
          },
          readingIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          hasReadings: {
            type: "boolean",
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
          to: {
            type: "string",
          },
          folders: {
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
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Archive / Restore (legal-review-table.archive, legal-review-table.restore) ----\n// to = 'archived' or 'active'\nif (who) return who\nString to = str(v('to'))\nboolean toArchive = to == 'archived'\n// archive.r.owner-and-legal-admins-only, restore.r.list-row-archived-note-restore-table\nif (!full) return fail('NOT_ALLOWED', toArchive ? 'Only the owner and Legal Admins archive this table.' : 'Only the owner and Legal Admins restore this table.')\nString status = str(table.status) ?: 'active'\n// archive.r.only-an-active-table-is-archived, restore.r.only-an-archived-table-is-restored: a second one changes nothing\nif (status == to) return [ok: true, changed: false, status: status, tableUpserts: [], folderUpserts: [], hasFolders: false, readingIds: [], hasReadings: false]\nList tableUps = [[id: str(table.id), updateFields: [setF('status', to), setF('lastUpdated', now)]]]\n// archive.r.stops-watching-folders / restore.r.table-active-again-everyone-gets-role: folders paused, then watched again\nList folderUps = recsOf(v('folders')).collect { Map f -> [id: f.id, updateFields: [setF('watching', !toArchive)]] }\n// a waiting or running reading is stopped before the table goes read only\nList readingIds = toArchive ? recsOf(v('readings')).findAll { str(it.state) in ['waiting', 'running'] }.collect { it.id } : []\nreturn [ok: true, changed: true, status: to, tableUpserts: tableUps, folderUpserts: folderUps, hasFolders: !folderUps.isEmpty(),\n        readingIds: readingIds, hasReadings: !readingIds.isEmpty()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        to: "archived",
        folders: itsWatchedFolders.objects.map((v) => v),
        readings: itsReadings.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(mayTheCallerArchive.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: mayTheCallerArchive.result.reason,
        message: mayTheCallerArchive.result.message,
      };
    }
    // Condition
    if (and(
      eq(mayTheCallerArchive.result.changed, true),
    )) {
      // Condition
      if (and(
        eq(mayTheCallerArchive.result.hasReadings, true),
      )) {
        // Loop
        for (const loop of each(mayTheCallerArchive.result.readingIds, {
          captureIterations: true,
        })) {
          // Stop the reading (LB | Review Table Reading Stop)
          op("callables", "callables_call_automation", {
            automationId: "6b11582975f0d76534d0b9db",
            inheritParentRuntimeConnections: false,
            synchronous: true,
            version: "-1",
            parameters: {
              tableId: t.tableId,
              readingId: loop,
            },
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
        }
      }
      // Archive the table
      for (const archiveTheTable of each(mayTheCallerArchive.result.tableUpserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_table",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: archiveTheTable.map((v) => ({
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
      // Condition
      if (and(
        eq(mayTheCallerArchive.result.hasFolders, true),
      )) {
        // Pause its watched folders
        for (const pauseItsWatchedFolder of each(mayTheCallerArchive.result.folderUpserts, {
          repeatMode: "BATCH",
          captureIterations: true,
          batchSize: 200,
        })) {
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
            object_type: "legal_review_watched_folder",
            skipIfBlank: false,
            skipSchemaValidation: true,
            updates: pauseItsWatchedFolder.map((v) => ({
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
      changed: mayTheCallerArchive.result.changed,
      status: mayTheCallerArchive.result.status,
    };
  },
);
