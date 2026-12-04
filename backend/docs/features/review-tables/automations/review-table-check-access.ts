import { automation, callable, op, RUN, TRIGGER, and, each, eq, exists, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Check Access",
    description: "Review Tables, internal (legal-review-row.assign.r.an-assignee-who-loses-the-table; LB-1959 PM answer: rows taken back by a daily check): reads every assigned row of every Active table (or of one table), and takes back the rows of each assignee who no longer works rows there: off the Legal side (legalAccess.legalSideRoleIds), or not the owner, not a Legal Admin and not Edit / Review on the table. A Legal Admin taken off the share list keeps their rows. A person whose roles cannot be read keeps their rows. Writes one History line (removed-the-assignment, why left-legal | lost-the-table) on each answer of a row taken back, and one live event per table. dryRun true says what it would take back and writes nothing. Called by LB | Review Table Check Access Daily. Not for the browser (no data source).",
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
          read: {
            type: "number",
          },
          takenBack: {
            type: "number",
          },
          kept: {
            type: "number",
          },
          unread: {
            type: "number",
          },
          lost: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          dryRun: {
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
            title: "one table; left out = every Active table",
          },
          dryRun: {
            type: "boolean",
            title: "say what would be taken back, write nothing",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Internal only: the daily check calls it; a run with no parent run is refused
    const internalOnlyTheDaily = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      parentLen: `=LEN(${RUN.parentExecutionId})`,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(internalOnlyTheDaily.parentLen, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "Internal step of the daily access check.",
      };
    }
    // Read who counts as Legal (legalAccess)
    const readWhoCountsAs = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_key", "default"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_intake_settings",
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
        "properties.legalAccess",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Every assigned row (of one table, or of every table)
    const everyAssignedRowOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        exists("properties_assigneeId"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.tableId",
        "properties.assigneeId",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Who holds rows, and their tables
    const whoHoldsRowsAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          holders: {
            type: "array",
            items: {
              type: "string",
            },
          },
          hasHolders: {
            type: "boolean",
          },
          tableIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          read: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_tableId: {
            type: "string",
          },
        },
      },
      code: "// the rows to check (one table's when tableId is given), their distinct assignees, whose roles are read next, and\n// the tables those rows sit in\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\nString only = binding.hasVariable('v_tableId') ? s(v_tableId) : ''\nList rows = ((v_rows instanceof Collection) ? (v_rows as List) : []).findAll { !only || s(m(m(it).properties).tableId) == only }\nList holders = rows.collect { s(m(m(it).properties).assigneeId) }.findAll { it && !(it in ['null', 'undefined', '-']) }.unique()\nList tableIds = rows.collect { s(m(m(it).properties).tableId) }.findAll { it }.unique()\nresult = [rows: rows, holders: holders, hasHolders: !holders.isEmpty(), tableIds: tableIds ?: ['-'], read: rows.size()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_rows: everyAssignedRowOf.objects.map((v) => v),
        v_tableId: t.tableId,
      },
    }, { disableLogging: false });
    // Their tables
    const theirTables = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("id", whoHoldsRowsAnd.result.tableIds),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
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
        "properties.ownerId",
        "properties.people",
        "properties.status",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Their roles in the app
    const theirRolesInThe = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "roles",
      "ua:list_type": "OBJECT",
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whoHoldsRowsAnd.result.hasHolders, true),
    )) {
      // Loop
      for (const loop of each(whoHoldsRowsAnd.result.holders, {
        captureIterations: true,
      })) {
        // Their roles in the Clavia app
        const theirRolesInThe2 = op("standard_entities", "standard_entities_fetch_users_roles", {
          applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
          user: loop,
        }, { onError: "CONTINUE", disableLogging: false });
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
          itemToAdd: {
            id: loop,
            roles: theirRolesInThe2.userRoles,
          },
          insertLocation: "END",
          captureAddedItem: false,
          listName: theirRolesInThe.items[0],
        }, { disableLogging: false });
      }
    }
    // Who loses their rows
    const whoLosesTheirRows = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          rowUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          any: {
            type: "boolean",
          },
          whyOf: {
            type: "object",
            additionalProperties: true,
          },
          touched: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          lost: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          count: {
            type: "number",
          },
          kept: {
            type: "number",
          },
          unread: {
            type: "number",
          },
          sideSet: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_roles: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_legalAccess: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// LB-1959 PM answer (legal-review-row.assign.r.an-assignee-who-loses-the-table, taken back by a daily check): an\n// assignee keeps their rows only while they still work rows on the table: on the Legal side, and the owner, a\n// Legal Admin, or Edit / Review on it (a Legal Admin taken off the share list keeps them; Edit changed to View, or\n// only View through General access, loses them). Only Active tables are checked. A person whose roles could not be\n// read keeps their rows. With no Legal side role ids set, nothing is taken back.\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\nlong now = System.currentTimeMillis()\nMap acc = m(v_legalAccess)\nList side = l(acc.legalSideRoleIds).collect { s(it) }.findAll { it }\nList admins = l(acc.adminRoleIds).collect { s(it) }.findAll { it }\nMap rolesOf = [:]\nl(v_roles).each { Object r -> Map x = m(r); if (x.roles instanceof Collection) rolesOf[s(x.id)] = l(x.roles).collect { s(it) } }\nMap tables = l(v_tables).collectEntries { Object o -> Map x = m(o); [(s(x.id)): m(x.properties)] }\nList rowUpserts = [], lost = [], rowIds = []\nMap byTable = [:]\nMap why = [:]\nint kept = 0, unread = 0\nif (side) {\n  for (Object o in l(v_rows)) {\n    Map x = m(o)\n    Map p = m(x.properties)\n    String rid = s(x.id), h = s(p.assigneeId), tid = s(p.tableId)\n    if (!rid || !h || h in ['null', 'undefined', '-'] || p.deleted == true || s(p.deleted) == 'true') continue\n    Map tb = tables[tid]\n    if (tb == null || (s(tb.status) ?: 'active') != 'active') continue\n    if (!rolesOf.containsKey(h)) { unread++; continue }\n    List rs = rolesOf[h]\n    boolean legal = rs.any { it in side }\n    boolean admin = legal && rs.any { it in admins }\n    String w = ''\n    if (!legal) w = 'left-legal'\n    else if (h != s(tb.ownerId) && !admin) {\n      String role = s(m(l(tb.people).collect { m(it) }.find { s(it.personId) == h }).role)\n      if (!(role in ['edit', 'review'])) w = 'lost-the-table'\n    }\n    if (!w) { kept++; continue }\n    rowUpserts << [id: rid, updateFields: [[fieldName: 'properties.assigneeId', actionType: 'UNSET', setValue: ''], [fieldName: 'properties.updatedAt', actionType: 'SET', setValue: now]]]\n    rowIds << rid\n    why[rid] = [from: h, why: w, tableId: tid]\n    if (!byTable[tid]) byTable[tid] = []\n    byTable[tid] << rid\n    lost << [rowId: rid, tableId: tid, personId: h, why: w]\n  }\n}\nresult = [rowUpserts: rowUpserts, rowIds: rowIds ?: ['-'], any: !rowIds.isEmpty(), whyOf: why,\n          touched: byTable.collect { k, v -> [tableId: k, rows: v] }, lost: lost.take(200), count: rowIds.size(),\n          kept: kept, unread: unread, sideSet: !side.isEmpty()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_rows: whoHoldsRowsAnd.result.rows.map((v) => v),
        v_tables: theirTables.objects.map((v) => v),
        v_roles: theirRolesInThe.items.map((v) => v),
        v_legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whoLosesTheirRows.result.any, true),
      eq(t.dryRun, false),
    )) {
      // Answers of those rows (one History line each)
      const answersOfThoseRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          isIn("properties_rowId", whoLosesTheirRows.result.rowIds),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_answer",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          paginateBy: "OFFSET",
          limit: 10000,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
        fields: [
          "id",
          "properties.answer_key",
          "properties.rowId",
        ],
        includeTotalCount: false,
      }, { disableLogging: false });
      // History: removed the assignment, and why
      const historyRemovedTheAssignment = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: true,
          properties: {
            events: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            n: {
              type: "number",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: true,
          properties: {
            v_answers: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            v_whyOf: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
        code: "// one History line (removed-the-assignment) on each answer of a row taken back, saying why (LB-1959)\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\nlong now = System.currentTimeMillis()\nMap why = m(v_whyOf)\nList events = []\nl(v_answers).each { Object o ->\n  Map x = m(o)\n  Map p = m(x.properties)\n  Map w = m(why[s(p.rowId)])\n  if (!w) return\n  events << [answerKey: s(p.answer_key) ?: s(x.id), tableId: s(w.tableId), kind: 'removed-the-assignment', by: '', at: now,\n             detail: [from: s(w.from), why: s(w.why), byDailyCheck: true]]\n}\nresult = [events: events, n: events.size()]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          v_answers: answersOfThoseRows.objects.map((v) => v),
          v_whyOf: whoLosesTheirRows.result.whyOf,
        },
      }, { disableLogging: false });
      // Unassign their rows
      for (const unassignTheirRow of each(whoLosesTheirRows.result.rowUpserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_row",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: unassignTheirRow.map((v) => ({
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
      // Write the History lines
      for (const writeTheHistoryLine of each(historyRemovedTheAssignment.result.events, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 500,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
          useRawPayload: true,
          rawPayload: writeTheHistoryLine,
          object_type: "legal_review_answer_event",
          skipIfBlank: false,
          skipUpdate: false,
          skipSchemaValidation: false,
        }, { disableLogging: false });
      }
      // Tell each open table (live event)
      for (const tellEachOpenTable of each(whoLosesTheirRows.result.touched, {
        captureIterations: true,
      })) {
        // Utility by UnifyApps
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
          topicName: `legal_review_table_${tellEachOpenTable.tableId}`,
          applicationId: "app-7d0745e1e831",
          parameters: {
            tableId: tellEachOpenTable.tableId,
            rows: tellEachOpenTable.rows.map((v) => v),
            cols: [],
            kind: "rows",
          },
        }, { onError: "CONTINUE", disableLogging: false });
      }
    }
    // Callable
    return {
      success: true,
      read: whoHoldsRowsAnd.result.read,
      takenBack: whoLosesTheirRows.result.count,
      kept: whoLosesTheirRows.result.kept,
      unread: whoLosesTheirRows.result.unread,
      lost: whoLosesTheirRows.result.lost.map((v) => v),
      dryRun: t.dryRun,
    };
  },
);
