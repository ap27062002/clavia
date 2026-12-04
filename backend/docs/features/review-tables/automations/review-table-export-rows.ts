import { automation, callable, op, RUN, TRIGGER, and, eq, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Export Rows",
    description: "Review Tables: export (legal-review-table.export, email-export): owner, Edit and Legal Admins any rows (owner and Legal Admins also while archived), Review only rows assigned to them, View nothing; rows and columns in the order sent, removed and preview columns left out; 10,000 cells or fewer: returns the rows as data (Document, then per column the answer, Status and Citation; never comments, History or sources) for the browser to make the file; over 10,000 cells it hands the rows and columns to LB | Review Table Email Export, which asks again who may export and emails the file; it answers what that answers (today FAILED: no organisation email sender is set up, and nothing is sent).",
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
          emailed: {
            type: "boolean",
          },
          data: {
            type: "object",
            additionalProperties: true,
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
          format: {
            type: "string",
            title: "xlsx | csv | pdf",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          columnIds: {
            type: "array",
            items: {
              type: "string",
            },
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
    // Read the rows
    const readTheRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        isIn("id", t.rowIds),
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
        "properties.deleted",
        "properties.assigneeId",
        "properties.name",
        "properties.unreadable",
      ],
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
      includeTotalCount: false,
    }, { disableLogging: false });
    // Who may export, which rows and columns
    const whoMayExportWhich = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          format: {
            type: "string",
          },
          cells: {
            type: "number",
          },
          big: {
            type: "boolean",
          },
          keys: {
            type: "array",
            items: {
              type: "string",
            },
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          colIds: {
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
          format: {
            type: "string",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          columnIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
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
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Export Rows (legal-review-table.export, email-export): who may, which rows and columns ----\nif (who) return who\nString fmt = str(v('format'))\nif (!(fmt in ['xlsx', 'csv', 'pdf'])) return fail('BAD_INPUT', 'Export as Excel, CSV or a PDF report.')\n// c.may-export: owner, Edit and Legal Admins the whole table (owner and Legal Admins also while archived); Review only rows assigned to them; View nothing\nif (!mayExportAll && !mayExportOwn) return fail('NOT_ALLOWED', readOnly ? 'This table is archived. Only its owner and Legal Admins can export it.' : 'You can’t export this table.')\nList rowIds = idsIn(v('rowIds')), colIds = idsIn(v('columnIds'))\nif (!rowIds) return fail('BAD_INPUT', 'There are no rows to export.')\nif (!colIds) return fail('BAD_INPUT', 'There are no columns to export.')\nif (rowIds.size() > 10000) return fail('TOO_MANY', 'A table holds at most 10,000 documents.')\nMap byId = recsOf(v('rows')).findAll { str(it.tableId) == str(table.id) && !isOn(it.deleted) }.collectEntries { [(it.id): it] }\nList rows = rowIds.collect { byId[it] }.findAll { it != null && (mayExportAll || str(it.assigneeId) == me) }\nMap colById = recsOf(v('cols')).findAll { !isOn(it.deleted) && !isOn(it.preview) }.collectEntries { [(it.id): it] }\nList cols = colIds.collect { colById[it] }.findAll { it != null }\nif (!rows) return fail(mayExportAll ? 'NOT_FOUND' : 'NOT_ALLOWED', mayExportAll ? 'These documents are no longer in the table.' : 'You can export only the rows assigned to you.')\nif (!cols) return fail('NOT_FOUND', 'These columns are no longer in the table.')\nlong cells = (long) rows.size() * (long) cols.size()\nList keys = []\nif (cells <= 10000L) rows.each { r -> cols.each { c -> keys << akey(r.id, c.id) } }\nreturn [ok: true, format: fmt, cells: cells, big: cells > 10000L, keys: keys ?: ['-'], rowIds: rows.collect { it.id }, colIds: cols.collect { it.id }]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        format: t.format,
        rowIds: t.rowIds.map((v) => v),
        columnIds: t.columnIds.map((v) => v),
        rows: readTheRows.objects.map((v) => v),
        cols: readTheColumns.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(whoMayExportWhich.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: whoMayExportWhich.result.reason,
        message: whoMayExportWhich.result.message,
      };
    }
    // Condition
    if (and(
      eq(whoMayExportWhich.result.big, true),
    )) {
      // Over 10,000 cells: LB | Review Table Email Export asks who may export again and emails the file (legal-review-table.email-export)
      const over10000Cells = op("callables", "callables_call_automation", {
        automationId: "6b11a11011d71a1b67af668e",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          format: t.format,
          rowIds: whoMayExportWhich.result.rowIds.map((v) => v),
          columnIds: whoMayExportWhich.result.colIds.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        success: over10000Cells.success,
        reason: over10000Cells.reason,
        message: over10000Cells.message,
        emailed: over10000Cells.emailed,
      };
    }
    // Read the answers
    const readTheAnswers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", whoMayExportWhich.result.keys),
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
        "properties.value",
        "properties.emptyKind",
        "properties.reviewState",
        "properties.needsReview",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the citations
    const readTheCitations = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", whoMayExportWhich.result.keys),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_detail",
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
        "properties.citations",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The rows as data
    const theRowsAsData = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          data: {
            type: "object",
            additionalProperties: true,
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
          pre: {
            type: "object",
            additionalProperties: true,
          },
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          answers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          details: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Export Rows: the rows as data (10,000 cells or fewer); the browser makes the file ----\nMap pre = asMap(v('pre'))\nMap rowById = recsOf(v('rows')).collectEntries { [(it.id): it] }\nMap colById = recsOf(v('cols')).collectEntries { [(it.id): it] }\nMap ans = recsOf(v('answers')).collectEntries { [(str(it.answer_key) ?: it.id): it] }\nMap det = recsOf(v('details')).collectEntries { [(str(it.answer_key) ?: it.id): it] }\ndef status = { Map row, Map a ->\n  if (isOn(row.unreadable)) return 'Unreadable'\n  if (a == null) return 'Not yet verified'\n  if (str(a.reviewState) == 'verified') return 'Verified'\n  if (str(a.reviewState) == 'flagged') return 'Flagged'\n  if (str(a.emptyKind) == 'not-found') return 'Not found'\n  if (str(a.emptyKind) == 'not-applicable') return 'Not applicable'\n  if (isOn(a.needsReview)) return 'Needs review'\n  return 'Not yet verified'\n}\ndef cite = { Map d ->\n  List cs = asList(d?.citations)\n  if (!cs) return ''\n  cs.collect { Object o -> Map c = asMap(o); String h = str(c.heading) ?: str(c.clause); (h ? h : '') + (c.page != null ? (h ? ', ' : '') + 'p. ' + c.page : '') + ((h || c.page != null) ? ': ' : '') + '“' + str(c.quote) + '”' }.join('\\n')\n}\nboolean notVerified = false\n// legal-review-table.export: Document, then for each column the answer, its Status and its Citation; no comments, History or sources\nList outRows = idsIn(pre.rowIds).collect { String rid ->\n  Map row = rowById[rid]\n  [rowId: rid, document: str(row?.name), cells: idsIn(pre.colIds).collect { String cid ->\n    String k = akey(rid, cid); Map a = ans[k]; String st = status(row ?: [:], a)\n    if (st != 'Verified') notVerified = true\n    [columnId: cid, answer: (a == null || isOn(row?.unreadable)) ? '' : (str(a.emptyKind) in ['not-found', 'not-applicable'] ? '' : (a.value ?: '').toString()), status: st, citation: isOn(row?.unreadable) ? '' : cite(det[k])]\n  }]\n}\nList outCols = idsIn(pre.colIds).collect { [id: it, name: str(colById[it]?.name), answerType: str(colById[it]?.answerType) ?: 'free-text'] }\nreturn [ok: true, data: [format: str(pre.format), columns: outCols, rows: outRows, notVerified: notVerified]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        pre: whoMayExportWhich.result,
        rows: readTheRows.objects.map((v) => v),
        cols: readTheColumns.objects.map((v) => v),
        answers: readTheAnswers.objects.map((v) => v),
        details: readTheCitations.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      emailed: false,
      data: theRowsAsData.result.data,
    };
  },
);
