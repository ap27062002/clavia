import { automation, callable, op, TRIGGER, and, each, eq, gt, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Purge",
    description: "Review Tables, background: after a remove of rows or a column and its 10 s Undo (legal-review-row.remove, legal-review-column.remove), deletes their answers, details, History lines and comments 500 at a time; a removed column also leaves every person's view. Does nothing when the act was undone. Called without waiting by Remove Rows and Remove Column.",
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
          purged: {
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
          undoToken: {
            type: "string",
          },
          undoRef: {
            type: "string",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Wait out the Undo time (10 s and the 2 s an Undo may take to arrive)
    op("delay", "delay_for", {
      duration: 13,
      unit: "SECONDS",
    }, { disableLogging: false });
    // Read the undo record
    const readTheUndoRecord = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.undoRef}), IF(ISBLANK(${t.undoToken}), "-", ${t.undoToken}), ${t.undoRef})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_event",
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
    // Was it undone?
    const wasItUndone = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ok: {
            type: "boolean",
          },
          act: {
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
          isRows: {
            type: "boolean",
          },
          isCol: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_undos: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_token: {
            type: "string",
          },
          v_ref: {
            type: "string",
          },
          v_tableId: {
            type: "string",
          },
        },
      },
      code: "// ---- LB | Review Table Purge: may it purge? (only after the Undo time, and only if the act was not undone) ----\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\nList us = (v_undos instanceof Collection ? v_undos : []) as List\nString tok = str(binding.hasVariable('v_ref') ? v_ref : null) ?: str(v_token)\nMap u = us.collect { m(it) }.find { str(it.id) == tok }\nMap p = m(m(u?.properties).detail)\nString act = str(p.act)\nboolean ok = u != null && str(m(u.properties).tableId) == str(v_tableId) && !(p.used == true || str(p.used) == 'true') && act in ['remove-rows', 'remove-column']\nList rows = act == 'remove-rows' ? ((p.rows instanceof Collection) ? p.rows.collect { str(it) } : []) : []\nList cols = act == 'remove-column' ? ((p.cols instanceof Collection) ? p.cols.collect { str(it) } : []) : []\nresult = [ok: ok, act: act, rows: rows, cols: cols, isRows: ok && act == 'remove-rows', isCol: ok && act == 'remove-column']\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_undos: readTheUndoRecord.objects.map((v) => v),
        v_token: t.undoToken,
        v_ref: t.undoRef,
        v_tableId: t.tableId,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(wasItUndone.result.ok, false),
    )) {
      // Callable
      return {
        purged: false,
      };
    }
    // Condition
    if (and(
      eq(wasItUndone.result.isRows, true),
    )) {
      // Delete the removed rows' answers
      const deleteTheRemovedRows = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
        more: true,
      }, { disableLogging: false });
      // Loop
      while (each(and(
        eq(deleteTheRemovedRows.more, true),
      ), {
        captureIterations: true,
      })) {
        // Next 500 answers
        const next500Answers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_tableId", t.tableId),
            isIn("properties_rowId", wasItUndone.result.rows),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "legal_review_answer",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 500,
          },
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
          fields: [
            "id",
            "properties.answer_key",
          ],
          includeTotalCount: false,
        }, { disableLogging: false });
        // Their keys
        const theirKeys = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              keys: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              n: {
                type: "number",
              },
            },
          },
          input: {
            type: "object",
            properties: {
              v_objs: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
          },
          code: "// the answer keys of a page of answers\ndef ks = ((v_objs instanceof Collection) ? v_objs : []).collect { Object o -> (o instanceof Map && o.properties instanceof Map) ? o.properties.answer_key?.toString() : null }.findAll { it }\nresult = [keys: ks, n: ks.size()]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            v_objs: next500Answers.objects.map((v) => v),
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          gt(theirKeys.result.n, 0),
        )) {
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_answerKey", theirKeys.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_review_answer_event",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_reviewAnswerKey", theirKeys.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_comment",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_answer_key", theirKeys.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_review_answer_detail",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_answer_key", theirKeys.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_review_answer",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: deleteTheRemovedRows.more,
              value: next500Answers.hasMore,
            },
          ],
        }, { disableLogging: false });
      }
    } else {
      // Delete the removed column's answers
      const deleteTheRemovedColumn = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
        more: true,
      }, { disableLogging: false });
      // Loop
      while (each(and(
        eq(deleteTheRemovedColumn.more, true),
      ), {
        captureIterations: true,
      })) {
        // Next 500 answers
        const next500Answers2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_tableId", t.tableId),
            isIn("properties_columnId", wasItUndone.result.cols),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "legal_review_answer",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 500,
          },
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
          fields: [
            "id",
            "properties.answer_key",
          ],
          includeTotalCount: false,
        }, { disableLogging: false });
        // Their keys
        const theirKeys2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              keys: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              n: {
                type: "number",
              },
            },
          },
          input: {
            type: "object",
            properties: {
              v_objs: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
          },
          code: "// the answer keys of a page of answers\ndef ks = ((v_objs instanceof Collection) ? v_objs : []).collect { Object o -> (o instanceof Map && o.properties instanceof Map) ? o.properties.answer_key?.toString() : null }.findAll { it }\nresult = [keys: ks, n: ks.size()]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            v_objs: next500Answers2.objects.map((v) => v),
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          gt(theirKeys2.result.n, 0),
        )) {
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_answerKey", theirKeys2.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_review_answer_event",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_reviewAnswerKey", theirKeys2.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_comment",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_answer_key", theirKeys2.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_review_answer_detail",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
          // Storage by UnifyApps
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
            triggerInputCondition: and(
              isIn("properties_answer_key", theirKeys2.result.keys),
            ),
            writeThroughSessionVariables: false,
            object_type: "legal_review_answer",
            numberOfRecordsToDelete: "MULTIPLE",
            page: {
              limit: 500,
              offset: 0,
            },
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: deleteTheRemovedColumn.more,
              value: next500Answers2.hasMore,
            },
          ],
        }, { disableLogging: false });
      }
      // Read every view of the table
      const readEveryViewOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_view",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          paginateBy: "OFFSET",
          limit: 1000,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
        includeTotalCount: false,
      }, { disableLogging: false });
      // Take the column out of each view
      const takeTheColumnOut = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: true,
          properties: {
            viewUpserts: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            any: {
              type: "boolean",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: true,
          properties: {
            v_views: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            v_cols: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
        },
        code: "// ---- LB | Review Table Purge: a removed column leaves every person's view (legal-review-view.r.a-removed-column-leaves-every-view) ----\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nList cols = l(v_cols).collect { str(it) }\ndef usesCol = { Object r -> Map f = m(m(r).field); str(f.kind) == 'column' && str(f.columnId) in cols }\nList ups = []\nfor (Object o in l(v_views)) {\n  Map vw = m(m(o).properties); String id = str(m(o).id)\n  List hidden = l(vw.hiddenColumns).findAll { !(str(it) in cols) }\n  Map widths = m(vw.widths).findAll { k, x -> !(k.toString() in cols) }\n  Map sort = m(vw.sort); boolean dropSort = str(sort.by) in cols\n  Map fs = m(vw.filters)\n  List items = l(fs.items).collect { Object it -> Map g = m(it); g.containsKey('rules') ? (g + [rules: l(g.rules).findAll { !usesCol(it) }]) : g }\n    .findAll { Object it -> Map g = m(it); g.containsKey('rules') ? !l(g.rules).isEmpty() : !usesCol(g) }\n    .collect { Object it -> Map g = m(it); (g.containsKey('rules') && l(g.rules).size() == 1) ? l(g.rules)[0] : g }\n  List f = [[fieldName: 'properties.hiddenColumns', actionType: 'SET', setValue: hidden], [fieldName: 'properties.widths', actionType: 'SET', setValue: widths],\n            [fieldName: 'properties.filters', actionType: 'SET', setValue: [join: str(fs.join) ?: 'and', items: items]]]\n  if (dropSort) f << [fieldName: 'properties.sort', actionType: 'UNSET', setValue: '']\n  ups << [id: id, updateFields: f]\n}\nresult = [viewUpserts: ups, any: !ups.isEmpty()]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          v_views: readEveryViewOf.objects.map((v) => v),
          v_cols: wasItUndone.result.cols.map((v) => v),
        },
      }, { disableLogging: false });
      // Save the views
      for (const saveTheView of each(takeTheColumnOut.result.viewUpserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_view",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: saveTheView.map((v) => ({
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
    // Callable
    return {
      purged: true,
    };
  },
);
