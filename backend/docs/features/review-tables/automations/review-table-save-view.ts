import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Save View",
    description: "Review Tables: saves the caller's own view of a table (legal-review-view: wrap, widths, hidden columns, one sort, filters with one level of groups). Any role that may see the table; never anyone else's view; no History, no live event (it changes only that person's grid).",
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
          view: {
            type: "object",
            additionalProperties: true,
            title: "PersonView {wrap, widths, hiddenColumns, sort, filters}",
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
    // Read the columns
    const readTheColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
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
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the view
    const checkTheView = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          viewUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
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
          view: {
            type: "object",
            additionalProperties: true,
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Save View (legal-review-view: sort, filter, hide-column, resize-column, set-wrap) ----\n// any role that may see the table, archived included for the owner and Legal Admins; only the caller's own view\nif (who) return who\nMap vw = asMap(v('view'))\nif (!vw) return fail('BAD_INPUT', 'Send the view to save.')\nList colIds = recsOf(v('cols')).collect { it.id }\nList COND = ['contains', 'does-not-contain', 'is-empty', 'is-not-empty', 'is', 'is-not', 'is-before', 'is-after', 'more-than', 'less-than', 'equals']\ndef badRule = { Object r ->\n  Map m = asMap(r); Map f = asMap(m.field)\n  if (!(str(f.kind) in ['document', 'column', 'cell-status', 'assigned-to'])) return 'A filter rule needs a field.'\n  if (str(f.kind) == 'column' && !str(f.columnId)) return 'A column rule needs its column.'\n  if (!(str(m.condition) in COND)) return 'A filter rule needs a condition.'\n  return null\n}\nMap widths = [:]\nfor (e in asMap(vw.widths).entrySet()) {\n  def w = e.value\n  if (!(w instanceof Number) || ((Number) w).doubleValue() <= 0 || ((Number) w).doubleValue() > 5000) return fail('BAD_INPUT', 'A column width is a number of pixels.')\n  widths[e.key.toString()] = w\n}\nList hidden = idsIn(vw.hiddenColumns)\nMap sort = null\nif (vw.sort != null && vw.sort != '') {\n  Map s = asMap(vw.sort)\n  if (!str(s.by) || !(str(s.dir) in ['asc', 'desc'])) return fail('BAD_INPUT', 'A sort is a column (or document) and asc or desc.')\n  sort = [by: str(s.by), dir: str(s.dir)]\n}\nMap fs = asMap(vw.filters)\nString join = str(fs.join) ?: 'and'\nif (!(join in ['and', 'or'])) return fail('BAD_INPUT', 'Filters join with and or or.')\nList items = asList(fs.items)\nif (items.size() > 200) return fail('TOO_MANY', 'Too many filter rules.')\nfor (it in items) {\n  Map m = asMap(it)\n  if (m.containsKey('rules')) {\n    if (!(str(m.join) in ['and', 'or'])) return fail('BAD_INPUT', 'A group joins with and or or.')\n    for (r in asList(m.rules)) { if (asMap(r).containsKey('rules')) return fail('BAD_INPUT', 'A group can’t hold a group.'); def b = badRule(r); if (b) return fail('BAD_INPUT', b) }\n  } else { def b = badRule(m); if (b) return fail('BAD_INPUT', b) }\n}\nMap filters = [join: join, items: items]\nString key = str(table.id) + ':' + me\nList f = [setF('view_key', key), setF('tableId', str(table.id)), setF('personId', me), setF('wrap', isOn(vw.wrap)), setF('widths', widths),\n          setF('hiddenColumns', hidden), sort == null ? unsetF('sort') : setF('sort', sort), setF('filters', filters), setF('updatedAt', now)]\nreturn [ok: true, viewUpserts: [[id: key, updateFields: f]]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        view: t.view,
        cols: readTheColumns.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheView.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheView.result.reason,
        message: checkTheView.result.message,
      };
    }
    // Save the view (key tableId:personId)
    for (const saveTheViewKey of each(checkTheView.result.viewUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_view",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveTheViewKey.map((v) => ({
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
    // Callable
    return {
      success: true,
    };
  },
);
