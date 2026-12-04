import { automation, callable, op, RUN, TRIGGER, and, each, eq, gt, isIn, lt, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Reading Run",
    description: "Review Tables, internal (started by LB | Review Table Reading Start and by itself): runs a table's readings one at a time, oldest first (legal-review-reading.start.r.one-reading-at-a-time-per-table). It takes the next waiting reading, shows its cells as being read (G), then reads its rows 20 at a time with LB | Review Table Answer Row, checking for a Stop between groups. After 5 groups it hands the rest to a fresh run of itself, so a 10,000-document reading never meets a run time limit. At the end it sets the reading Done with its counts and starts the next waiting reading. A running reading that has not moved for 15 minutes is picked up again. Not for the browser.",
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
          mode: {
            type: "string",
          },
          readingId: {
            type: "string",
          },
          acc: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          appId: {
            type: "string",
          },
          readingId: {
            type: "string",
            title: "set by the run itself when it hands the rest of a reading on",
          },
          lastPos: {
            type: "number",
          },
          acc: {
            type: "object",
            additionalProperties: true,
          },
        },
        required: [
          "tableId",
        ],
      },
    }),
  },
  (t) => {
    // The table's running reading
    const theTableSRunning = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_state", "running"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_startedOn",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 5,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.updatedAt",
        "properties.startedOn",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The table's oldest waiting reading
    const theTableSOldest = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_state", "waiting"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_startedOn",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.startedOn",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Which reading this run works on
    const whichReadingThisRun = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          mode: {
            type: "string",
          },
          id: {
            type: "string",
          },
          oldUpdatedAt: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        properties: {
          readingId: {
            type: "string",
          },
          running: {
            type: "object",
            additionalProperties: true,
          },
          waiting: {
            type: "object",
            additionalProperties: true,
          },
          now: {
            type: "number",
          },
        },
      },
      code: "// Which reading this run works on: a reading it was handed, a reading whose runner stopped, or the next one waiting\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nlong now = (v('now') ?: System.currentTimeMillis()) as long\nlong STALE = 15L * 60 * 1000\nString handed = str(v('readingId'))\nList running = asList(asMap(v('running')).objects)\nList waiting = asList(asMap(v('waiting')).objects)\nif (handed) return [mode: 'read', id: handed, oldUpdatedAt: 0]\nif (running) {\n  Map r = asMap(running[0])\n  long at = (asMap(r.properties).updatedAt ?: 0) as long\n  // a running reading that has not moved for 15 minutes lost its runner: pick it up where its answers end\n  if (now - at > STALE) return [mode: 'takeover', id: str(r.id), oldUpdatedAt: at]\n  return [mode: 'busy', id: str(r.id), oldUpdatedAt: at]\n}\nif (waiting) return [mode: 'claim', id: str(asMap(waiting[0]).id), oldUpdatedAt: 0]\nreturn [mode: 'idle', id: '', oldUpdatedAt: 0]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        readingId: t.readingId,
        running: theTableSRunning,
        waiting: theTableSOldest,
        now: RUN.currentTime,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whichReadingThisRun.result.mode, "busy"),
    )) {
      // Callable
      return {
        success: true,
        mode: "busy",
        readingId: whichReadingThisRun.result.id,
        message: "Another reading of this table runs; this one waits its turn.",
      };
    }
    // Condition
    if (and(
      eq(whichReadingThisRun.result.mode, "idle"),
    )) {
      // Callable
      return {
        success: true,
        mode: "idle",
        message: "No reading waits on this table.",
      };
    }
    // Condition
    if (and(
      eq(whichReadingThisRun.result.mode, "takeover"),
    )) {
      // Pick up a reading whose runner stopped (only one run wins it)
      const pickUpAReading = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        numberOfRecordsToUpdate: "SINGLE",
        triggerInputCondition: and(
          eq("id", whichReadingThisRun.result.id),
          eq("properties_state", "running"),
          eq("properties_updatedAt", whichReadingThisRun.result.oldUpdatedAt),
        ),
        object_type: "legal_review_reading",
        skipIfBlank: false,
        skipVersionCapture: false,
        updateFields: [
          {
            fieldName: "properties.updatedAt",
            actionType: "SET",
            setValue: RUN.currentTime,
          },
        ],
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Condition
      if (and(
        ne(pickUpAReading.result, true),
      )) {
        // Callable
        return {
          success: true,
          mode: "busy",
          readingId: whichReadingThisRun.result.id,
          message: "Another run picked the reading up.",
        };
      }
      // Read the rest of it (cells it already wrote are not read twice)
      op("callables", "callables_call_automation", {
        automationId: RUN.workflowId,
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          appId: t.appId,
          readingId: whichReadingThisRun.result.id,
          lastPos: -1,
          acc: {},
        },
        executeOnSameVM: false,
      }, { disableLogging: false });
      // Callable
      return {
        success: true,
        mode: "takeover",
        readingId: whichReadingThisRun.result.id,
      };
    }
    // Condition
    if (and(
      eq(whichReadingThisRun.result.mode, "claim"),
    )) {
      // Claim the oldest waiting reading (only one run wins it)
      const claimTheOldestWaiting = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        numberOfRecordsToUpdate: "SINGLE",
        triggerInputCondition: and(
          eq("id", whichReadingThisRun.result.id),
          eq("properties_state", "waiting"),
        ),
        object_type: "legal_review_reading",
        skipIfBlank: false,
        skipVersionCapture: false,
        updateFields: [
          {
            fieldName: "properties.state",
            actionType: "SET",
            setValue: "running",
          },
          {
            fieldName: "properties.updatedAt",
            actionType: "SET",
            setValue: RUN.currentTime,
          },
        ],
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Condition
      if (and(
        ne(claimTheOldestWaiting.result, true),
      )) {
        // Callable
        return {
          success: true,
          mode: "busy",
          readingId: whichReadingThisRun.result.id,
          message: "Another run claimed the reading.",
        };
      }
      // Two runs that claimed two readings at once: the older reading runs, the other waits again
      const twoRunsThatClaimed = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
          eq("properties_state", "running"),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_reading",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        sortBy: [
          {
            field: "properties_startedOn",
            order: "ASC",
          },
        ],
        translationsOption: "DEFAULT",
        page: {
          paginateBy: "OFFSET",
          limit: 1,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
        fields: [
          "id",
        ],
        includeTotalCount: false,
      }, { disableLogging: false });
      // Condition
      if (and(
        ne(twoRunsThatClaimed.objects[0].id, whichReadingThisRun.result.id),
      )) {
        // Wait again
        op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "SINGLE",
          triggerInputCondition: and(
            eq("id", whichReadingThisRun.result.id),
            eq("properties_state", "running"),
          ),
          object_type: "legal_review_reading",
          skipIfBlank: false,
          skipVersionCapture: false,
          updateFields: [
            {
              fieldName: "properties.state",
              actionType: "SET",
              setValue: "waiting",
            },
          ],
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Callable
        return {
          success: true,
          mode: "busy",
          readingId: whichReadingThisRun.result.id,
          message: "An older reading of this table runs first.",
        };
      }
      // The reading
      const theReading = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_review_reading",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        id: whichReadingThisRun.result.id,
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // The table's columns
      const theTableSColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_column",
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
          "properties.deleted",
        ],
        includeTotalCount: false,
      }, { disableLogging: false });
      // Paging through the reading's rows
      const pagingThroughTheReading = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
        pos: -1,
        more: "yes",
        objs: {},
      }, { disableLogging: false });
      // Loop
      while (each(and(
        eq(pagingThroughTheReading.more, "yes"),
      ), {
        captureIterations: true,
      })) {
        // Condition
        if (and(
          eq(theReading.properties.rows.all, true),
        )) {
          // The next 500 rows of the table
          const theNext500Rows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("properties_tableId", t.tableId),
              ne("properties_deleted", true),
              gt("properties_position", pagingThroughTheReading.pos),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "legal_review_row",
            includeRoleMappings: false,
            includeCurrentUserPermissions: false,
            sortBy: [
              {
                field: "properties_position",
                order: "ASC",
              },
            ],
            translationsOption: "DEFAULT",
            page: {
              paginateBy: "OFFSET",
              limit: 500,
            },
            numberOfRecordsToFetch: "MULTIPLE",
            readThroughSessionVariables: false,
            fields: [
              "id",
              "properties.position",
              "properties.cs",
            ],
            includeTotalCount: false,
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: pagingThroughTheReading.objs,
                value: {
                  objects: theNext500Rows.objects,
                },
              },
            ],
          }, { disableLogging: false });
        } else {
          // The next 500 of the reading's own rows
          const theNext500Of = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("properties_tableId", t.tableId),
              isIn("id", theReading.properties.rows.ids),
              ne("properties_deleted", true),
              gt("properties_position", pagingThroughTheReading.pos),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "legal_review_row",
            includeRoleMappings: false,
            includeCurrentUserPermissions: false,
            sortBy: [
              {
                field: "properties_position",
                order: "ASC",
              },
            ],
            translationsOption: "DEFAULT",
            page: {
              paginateBy: "OFFSET",
              limit: 500,
            },
            numberOfRecordsToFetch: "MULTIPLE",
            readThroughSessionVariables: false,
            fields: [
              "id",
              "properties.position",
              "properties.cs",
            ],
            includeTotalCount: false,
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: pagingThroughTheReading.objs,
                value: {
                  objects: theNext500Of.objects,
                },
              },
            ],
          }, { disableLogging: false });
        }
        // Its cells still to be read
        const itsCellsStillTo = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              updates: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              n: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
              more: {
                type: "string",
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
            properties: {
              reading: {
                type: "object",
                additionalProperties: true,
              },
              page: {
                type: "object",
                additionalProperties: true,
              },
              cols: {
                type: "object",
                additionalProperties: true,
              },
              limit: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
              now: {
                type: "number",
              },
            },
          },
          code: "// One page of the reading's rows: each of its cells still to be read shows as being read (G), by its own path\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap rd = asMap(asMap(v('reading')).properties)\nList objs = asList(asMap(v('page')).objects)\nint limit = (v('limit') ?: 500) as int\nSet live = new HashSet()\nasList(asMap(v('cols')).objects).each { c -> if (asMap(asMap(c).properties).deleted != true) live << str(asMap(c).id) }\nList cols = asList(rd.columns).collect { str(it) }.findAll { live.contains(it) }\nString kind = str(rd.kind)\nboolean first = !(kind.startsWith('rerun') || kind in ['update-changed-files', 'better-copy', 'preview-again'])\nlong now = (v('now') ?: System.currentTimeMillis()) as long\nList updates = []\nlong lastPos = (v('lastPos') ?: -1) as long\nobjs.each { o ->\n  Map m = asMap(o); Map p = asMap(m.properties); Map cs = asMap(p.cs)\n  if (p.position != null) lastPos = Math.max(lastPos, p.position as long)\n  // a first reading leaves a cell with an answer as it is; a failed cell (!) is read again\n  List f = cols.findAll { c -> !first || !str(cs[c]) || str(cs[c]) == '!' }.collect { c -> [fieldName: 'properties.cs.' + c, actionType: 'SET', setValue: 'G'] }\n  if (f) updates << [id: str(m.id), updateFields: f + [[fieldName: 'properties.updatedAt', actionType: 'SET', setValue: now]]]\n}\nreturn [updates: updates, n: objs.size(), lastPos: lastPos, more: objs.size() >= limit ? 'yes' : 'no', cols: cols]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            reading: theReading,
            page: pagingThroughTheReading.objs,
            cols: theTableSColumns,
            limit: 500,
            lastPos: pagingThroughTheReading.pos,
            now: RUN.currentTime,
          },
        }, { disableLogging: false });
        // Show them as being read
        for (const showThemAsBeing of each(itsCellsStillTo.result.updates, {
          repeatMode: "BATCH",
          captureIterations: true,
          batchSize: 100,
        })) {
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
            object_type: "legal_review_row",
            skipIfBlank: false,
            skipSchemaValidation: true,
            updates: showThemAsBeing.map((v) => ({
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
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: pagingThroughTheReading.pos,
              value: itsCellsStillTo.result.lastPos,
            },
            {
              source: pagingThroughTheReading.more,
              value: itsCellsStillTo.result.more,
            },
          ],
        }, { disableLogging: false });
      }
      // Tell everyone with the table open: the reading runs, its cells are being read
      op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            tableId: {
              type: "string",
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
        applicationId: t.appId,
        parameters: {
          tableId: t.tableId,
          cols: theReading.properties.columns.map((v) => v),
          kind: "cells",
        },
      }, { onError: "CONTINUE", disableLogging: false });
      // Utility by UnifyApps
      op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            tableId: {
              type: "string",
            },
            kind: {
              type: "string",
            },
          },
          required: [],
        },
        topicName: `legal_review_table_${t.tableId}`,
        applicationId: t.appId,
        parameters: {
          tableId: t.tableId,
          kind: "reading",
        },
      }, { onError: "CONTINUE", disableLogging: false });
      // Read its rows in a fresh run
      op("callables", "callables_call_automation", {
        automationId: RUN.workflowId,
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          appId: t.appId,
          readingId: whichReadingThisRun.result.id,
          lastPos: -1,
          acc: {},
        },
        executeOnSameVM: false,
      }, { disableLogging: false });
      // Callable
      return {
        success: true,
        mode: "claim",
        readingId: whichReadingThisRun.result.id,
      };
    }
    // ---- mode read: up to 5 groups of 20 rows of the handed reading (typed state) ----
    const modeReadUpTo = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      acc: "",
      pos: "",
      more: "yes",
      rpos: t.lastPos,
      groups: 0,
      racc: t.acc,
      objs: {},
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(modeReadUpTo.more, "yes"),
      lt(modeReadUpTo.groups, 5),
    ), {
      captureIterations: true,
    })) {
      // Stopped? (checked before every group)
      const stoppedCheckedBeforeEvery = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_review_reading",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        id: t.readingId,
        readThroughSessionVariables: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Condition
      if (and(
        ne(stoppedCheckedBeforeEvery.properties.state, "running"),
      )) {
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: modeReadUpTo.more,
              value: "stopped",
            },
          ],
        }, { disableLogging: false });
      } else {
        // Condition
        if (and(
          eq(stoppedCheckedBeforeEvery.properties.rows.all, true),
        )) {
          // The next 20 rows of the table
          const theNext20Rows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("properties_tableId", t.tableId),
              ne("properties_deleted", true),
              gt("properties_position", modeReadUpTo.rpos),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "legal_review_row",
            includeRoleMappings: false,
            includeCurrentUserPermissions: false,
            sortBy: [
              {
                field: "properties_position",
                order: "ASC",
              },
            ],
            translationsOption: "DEFAULT",
            page: {
              paginateBy: "OFFSET",
              limit: 20,
            },
            numberOfRecordsToFetch: "MULTIPLE",
            readThroughSessionVariables: false,
            fields: [
              "id",
              "properties.position",
            ],
            includeTotalCount: false,
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: modeReadUpTo.objs,
                value: {
                  objects: theNext20Rows.objects,
                },
              },
            ],
          }, { disableLogging: false });
        } else {
          // The next 20 of the reading's own rows
          const theNext20Of = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("properties_tableId", t.tableId),
              isIn("id", stoppedCheckedBeforeEvery.properties.rows.ids),
              ne("properties_deleted", true),
              gt("properties_position", modeReadUpTo.rpos),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "legal_review_row",
            includeRoleMappings: false,
            includeCurrentUserPermissions: false,
            sortBy: [
              {
                field: "properties_position",
                order: "ASC",
              },
            ],
            translationsOption: "DEFAULT",
            page: {
              paginateBy: "OFFSET",
              limit: 20,
            },
            numberOfRecordsToFetch: "MULTIPLE",
            readThroughSessionVariables: false,
            fields: [
              "id",
              "properties.position",
            ],
            includeTotalCount: false,
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: modeReadUpTo.objs,
                value: {
                  objects: theNext20Of.objects,
                },
              },
            ],
          }, { disableLogging: false });
        }
        // One Answer Row call per row
        const oneAnswerRowCall = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              params: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              n: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
              more: {
                type: "string",
              },
              rows: {
                type: "array",
                items: {
                  type: "string",
                },
              },
            },
          },
          input: {
            type: "object",
            properties: {
              page: {
                type: "object",
                additionalProperties: true,
              },
              tableId: {
                type: "string",
              },
              readingId: {
                type: "string",
              },
              appId: {
                type: "string",
              },
              limit: {
                type: "number",
              },
              lastPos: {
                type: "number",
              },
            },
          },
          code: "// The next rows of the reading, one Answer Row call each\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nList objs = asList(asMap(v('page')).objects)\nint limit = (v('limit') ?: 20) as int\nlong lastPos = (v('lastPos') ?: -1) as long\nList params = objs.collect { o ->\n  Map m = asMap(o); Map p = asMap(m.properties)\n  if (p.position != null) lastPos = Math.max(lastPos, p.position as long)\n  [tableId: str(v('tableId')), rowId: str(m.id), readingId: str(v('readingId')), appId: str(v('appId'))]\n}\nreturn [params: params, n: objs.size(), lastPos: lastPos, more: objs.size() >= limit ? 'yes' : 'no', rows: params.collect { it.rowId }]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            page: modeReadUpTo.objs,
            tableId: t.tableId,
            readingId: t.readingId,
            appId: t.appId,
            limit: 20,
            lastPos: `=${modeReadUpTo.rpos}`,
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          gt(oneAnswerRowCall.result.n, 0),
        )) {
          // Read the 20 rows at once, and wait for them
          const readThe20Rows = op("callables", "callables_call_automation_batch", {
            automationId: "6b1154d6e214b10c69fef041",
            inheritParentRuntimeConnections: false,
            synchronous: true,
            distributeWorkflowLoad: true,
            parametersList: oneAnswerRowCall.result.params.map((v) => ({
              tableId: v.tableId,
              rowId: v.rowId,
              readingId: v.readingId,
              appId: v.appId,
            })),
            version: "-1",
          }, { onError: "CONTINUE", disableLogging: false });
          // Add them to the reading's counts
          const addThemToThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              type: "object",
              properties: {
                acc: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
            input: {
              type: "object",
              properties: {
                acc: {
                  type: "object",
                  additionalProperties: true,
                },
                results: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: true,
                  },
                },
              },
            },
            code: "// Add one batch of rows to what this reading has read so far\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\nMap acc = new LinkedHashMap(asMap(v('acc')))\nList KEYS = ['fresh', 'same', 'updated', 'different', 'notRead', 'calls', 'inTok', 'outTok']\nKEYS.each { if (acc[it] == null) acc[it] = 0 }\nif (acc.rows == null) acc.rows = 0\nif (acc.failedRows == null) acc.failedRows = 0\nif (acc.ms == null) acc.ms = 0\nasList(v('results')).each { r ->\n  Map m = asMap(r)\n  if (m.success != true) { acc.failedRows = (acc.failedRows as long) + 1; return }\n  acc.rows = (acc.rows as long) + 1\n  Map c = asMap(m.counts)\n  KEYS.each { k -> acc[k] = (acc[k] as long) + ((c[k] ?: 0) as long) }\n  if (m.startedAt && m.endedAt) acc.ms = (acc.ms as long) + ((m.endedAt as long) - (m.startedAt as long))\n}\nacc.changed = (acc.updated as long) + (acc.different as long)\nacc.toChoose = acc.different as long\nreturn [acc: acc]\n",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              acc: `=${modeReadUpTo.racc}`,
              results: readThe20Rows.result.map((v) => v),
            },
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: modeReadUpTo.racc,
                value: addThemToThe.result.acc,
              },
            ],
          }, { disableLogging: false });
          // The reading is alive (a Stop in between is never overwritten)
          op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
            numberOfRecordsToUpdate: "SINGLE",
            triggerInputCondition: and(
              eq("id", t.readingId),
              eq("properties_state", "running"),
            ),
            object_type: "legal_review_reading",
            skipIfBlank: false,
            skipVersionCapture: false,
            updateFields: [
              {
                fieldName: "properties.updatedAt",
                actionType: "SET",
                setValue: RUN.currentTime,
              },
              {
                fieldName: "properties.readRows",
                actionType: "SET",
                setValue: addThemToThe.result.acc.rows,
              },
              {
                fieldName: "properties.lastPos",
                actionType: "SET",
                setValue: oneAnswerRowCall.result.lastPos,
              },
              {
                fieldName: "properties.failed",
                actionType: "SET",
                setValue: addThemToThe.result.acc.notRead,
              },
            ],
            skipSchemaValidation: true,
            unsetIfNull: false,
          }, { onError: "CONTINUE", disableLogging: false });
          // Tell everyone with the table open: Reading N of M moved
          op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
            input: {
              type: "object",
              additionalProperties: false,
              properties: {
                tableId: {
                  type: "string",
                },
                kind: {
                  type: "string",
                },
              },
              required: [],
            },
            topicName: `legal_review_table_${t.tableId}`,
            applicationId: t.appId,
            parameters: {
              tableId: t.tableId,
              kind: "reading",
            },
          }, { onError: "CONTINUE", disableLogging: false });
          // Tell everyone with the table open: these 20 rows' cells changed (one event for the group, not one per row)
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
                kind: {
                  type: "string",
                },
              },
              required: [],
            },
            topicName: `legal_review_table_${t.tableId}`,
            applicationId: t.appId,
            parameters: {
              tableId: t.tableId,
              rows: oneAnswerRowCall.result.rows.map((v) => v),
              kind: "cells",
            },
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: modeReadUpTo.rpos,
              value: oneAnswerRowCall.result.lastPos,
            },
            {
              source: modeReadUpTo.more,
              value: oneAnswerRowCall.result.more,
            },
            {
              source: modeReadUpTo.groups,
              value: `=SUM(${modeReadUpTo.groups},1)`,
            },
          ],
        }, { disableLogging: false });
      }
    }
    // Condition
    if (and(
      eq(modeReadUpTo.more, "stopped"),
    )) {
      // Callable
      return {
        success: true,
        mode: "stopped",
        readingId: t.readingId,
        acc: `=${modeReadUpTo.racc}`,
      };
    }
    // Condition
    if (and(
      eq(modeReadUpTo.more, "yes"),
    )) {
      // Hand the rest to a fresh run
      op("callables", "callables_call_automation", {
        automationId: RUN.workflowId,
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          appId: t.appId,
          readingId: t.readingId,
          lastPos: modeReadUpTo.rpos,
          acc: `=${modeReadUpTo.racc}`,
        },
        executeOnSameVM: false,
      }, { disableLogging: false });
      // Callable
      return {
        success: true,
        mode: "continued",
        readingId: t.readingId,
        acc: `=${modeReadUpTo.racc}`,
      };
    }
    // Every row is read: the reading is Done, with its counts (unless a Stop came first)
    op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
      numberOfRecordsToUpdate: "SINGLE",
      triggerInputCondition: and(
        eq("id", t.readingId),
        eq("properties_state", "running"),
      ),
      object_type: "legal_review_reading",
      skipIfBlank: false,
      skipVersionCapture: false,
      updateFields: [
        {
          fieldName: "properties.state",
          actionType: "SET",
          setValue: "done",
        },
        {
          fieldName: "properties.changed",
          actionType: "SET",
          setValue: modeReadUpTo.racc.changed,
        },
        {
          fieldName: "properties.toChoose",
          actionType: "SET",
          setValue: modeReadUpTo.racc.toChoose,
        },
        {
          fieldName: "properties.failed",
          actionType: "SET",
          setValue: modeReadUpTo.racc.notRead,
        },
        {
          fieldName: "properties.readRows",
          actionType: "SET",
          setValue: modeReadUpTo.racc.rows,
        },
        {
          fieldName: "properties.updatedAt",
          actionType: "SET",
          setValue: RUN.currentTime,
        },
      ],
      skipSchemaValidation: true,
      unsetIfNull: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Tell everyone with the table open
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          kind: {
            type: "string",
          },
        },
        required: [],
      },
      topicName: `legal_review_table_${t.tableId}`,
      applicationId: t.appId,
      parameters: {
        tableId: t.tableId,
        kind: "reading",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // The next waiting reading of the table
    op("callables", "callables_call_automation", {
      automationId: RUN.workflowId,
      distributeLoad: false,
      inheritParentRuntimeConnections: false,
      synchronous: false,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        appId: t.appId,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Clavia sums the reading up in the table's chat (LB | Review Table Sum Up; legal-review-chat.sum-up-after-reading)
    op("callables", "callables_call_automation", {
      automationId: "6b11c58b52d0f03f290132d9",
      distributeLoad: false,
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        readingId: t.readingId,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      mode: "done",
      readingId: t.readingId,
      acc: `=${modeReadUpTo.racc}`,
      message: "Done.",
    };
  },
);
