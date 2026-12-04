import { automation, callable, op, RUN, TRIGGER, and, eq, isIn, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Email Export",
    description: "Review Tables: legal-review-table.email-export, for an export over 10,000 cells. LB | Review Table Export Rows calls it. Who may export is asked again here, as the file is made (r.access-is-checked-when-the-file-is-made): owner, Edit and Legal Admins any rows, Review only rows assigned to them, View nothing; the rows and columns Export chose, removed ones left out. The file goes to the person who exported and nobody else, as a private link kept 7 days (r.how-the-file-reaches-the-person). Not finished: there is no organisation email sender on the tenant (outlook.mode is person) and no store for the file behind a 7-day link, so it answers FAILED and sends nothing, with what it would send (to, rows, columns, cells).",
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
          pending: {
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
    // A run with no parent run (a browser, a builder's test run, a deployed run started from the tools) is refused.
    const aRunWithNo = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      parentLen: `=LEN(${RUN.parentExecutionId})`,
    }, { disableLogging: false });
    // Refuse a run with no parent run
    if (and(
      eq(aRunWithNo.parentLen, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "Internal step of an export.",
      };
    }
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
    // Read the settings (who sends the organisation's email)
    const readTheSettingsWho = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      includeTotalCount: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The export job, and the email that says it is ready
    const theExportJobAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        required: [],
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
          jobId: {
            type: "string",
          },
          ownerId: {
            type: "string",
          },
          tableId: {
            type: "string",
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
          colIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cells: {
            type: "integer",
          },
          madeOn: {
            type: "integer",
          },
          expiresOn: {
            type: "integer",
          },
          subject: {
            type: "string",
          },
          sentence: {
            type: "string",
          },
          link: {
            type: "string",
          },
          failSubject: {
            type: "string",
          },
          failSentence: {
            type: "string",
          },
          tableLink: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        required: [],
        properties: {
          pre: {
            type: "object",
            additionalProperties: true,
          },
          gate: {
            type: "object",
            additionalProperties: true,
          },
          settings: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef enc = { String s -> java.net.URLEncoder.encode(s, 'UTF-8') }\nMap pre = asMap(v('pre'))\n// legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over: 10,000 cells or fewer is handed over at once, not emailed\nif (pre.big != true && str(pre.big) != 'true') return [ok: false, reason: 'BAD_INPUT', message: 'An export of 10,000 cells or fewer is handed over at once, not emailed.']\nString me = str(asMap(v('gate')).myId)\nMap tableRec = asMap(asList(v('tables'))[0])\nMap table = asMap(tableRec.properties)\nMap st = asMap(asMap(asList(v('settings'))[0]).properties)\nString portal = str(st.portalBaseUrl).replaceAll('/+$', '')\nList rowIds = asList(pre.rowIds), colIds = asList(pre.colIds)\nlong now = System.currentTimeMillis()\n// the stored export job (Hitansh Chandra, 2026-12-03: \"Store an export job.\"): the rows and columns Export chose, for this\n// person alone, kept 7 days (dec.2026-11-30.an-emailed-export-is-a-private-link-for-7-days)\nString jobId = 'rtx_' + UUID.randomUUID().toString().replace('-', '')\nString tableName = str(table.name) ?: 'your review table'\nString fmt = [xlsx: 'Excel file', csv: 'CSV file', pdf: 'PDF report'][str(pre.format)] ?: 'file'\n// the email holds no answer of the table (r.how-the-file-reaches-the-person): the table's name, the row count and a link\nString link = portal ? portal + '/review-tables/exports/' + enc(jobId) : ''\nreturn [ok: true, jobId: jobId, ownerId: me, tableId: str(tableRec.id), format: str(pre.format), rowIds: rowIds, colIds: colIds,\n  cells: pre.cells, madeOn: now, expiresOn: now + 7L * 24 * 3600 * 1000,\n  subject: 'Your export of ' + tableName + ' is ready',\n  sentence: 'The ' + fmt + ' of ' + String.format('%,d', rowIds.size()) + ' row' + (rowIds.size() == 1 ? '' : 's') + ' you exported from ' + tableName +\n    ' is ready. The link opens it for you alone, signed in, for 7 days.',\n  link: link, failSubject: 'Your export of ' + tableName + ' couldn’t be made',\n  failSentence: 'The export you started from ' + tableName + ' couldn’t be made. Open the table and press Try again to export it again.',\n  tableLink: portal ? portal + '/review-tables/' + enc(str(tableRec.id)) + '?export=retry' : '']\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        pre: whoMayExportWhich.result,
        gate: whoTheCallerIs,
        settings: readTheSettingsWho.objects.map((v) => v),
        tables: readTheTable.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(theExportJobAnd.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: theExportJobAnd.result.reason,
        message: theExportJobAnd.result.message,
        emailed: false,
      };
    }
    // Store the export job (legal_review_export)
    const storeTheExportJob = op("storage_by_unifyapps", "storage_by_unifyapps_upsert_record", {
      writeThroughSessionVariables: false,
      object_type: "legal_review_export",
      skipIfBlank: false,
      updateFields: [
        {
          actionType: "SET",
          fieldName: "properties.tableId",
          setValue: theExportJobAnd.result.tableId,
        },
        {
          actionType: "SET",
          fieldName: "properties.ownerId",
          setValue: theExportJobAnd.result.ownerId,
        },
        {
          actionType: "SET",
          fieldName: "properties.format",
          setValue: theExportJobAnd.result.format,
        },
        {
          actionType: "SET",
          fieldName: "properties.rowIds",
          setValue: theExportJobAnd.result.rowIds,
        },
        {
          actionType: "SET",
          fieldName: "properties.columnIds",
          setValue: theExportJobAnd.result.colIds,
        },
        {
          actionType: "SET",
          fieldName: "properties.cells",
          setValue: theExportJobAnd.result.cells,
        },
        {
          actionType: "SET",
          fieldName: "properties.status",
          setValue: "emailed",
        },
        {
          actionType: "SET",
          fieldName: "properties.madeOn",
          setValue: theExportJobAnd.result.madeOn,
        },
        {
          actionType: "SET",
          fieldName: "properties.expiresOn",
          setValue: theExportJobAnd.result.expiresOn,
        },
      ],
      id: theExportJobAnd.result.jobId,
      skipSchemaValidation: false,
      unsetIfNull: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Email the link to the person who exported, alone (LB | Review Table Send Email); a job that could not be saved is told instead
    const emailTheLinkTo = op("callables", "callables_call_automation", {
      automationId: "6b11c63452d0f03f290450a9",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        to: [
          theExportJobAnd.result.ownerId,
        ],
        subject: `=IF(${storeTheExportJob.success}, ${theExportJobAnd.result.subject}, ${theExportJobAnd.result.failSubject})`,
        sentence: `=IF(${storeTheExportJob.success}, ${theExportJobAnd.result.sentence}, ${theExportJobAnd.result.failSentence})`,
        link: `=IF(${storeTheExportJob.success}, ${theExportJobAnd.result.link}, ${theExportJobAnd.result.tableLink})`,
        linkLabel: `=IF(${storeTheExportJob.success}, "Open your export", "Open the table")`,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Emailed, or why not
    const emailedOrWhyNot = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        required: [],
        properties: {
          savedOk: {
            type: "boolean",
          },
          emailed: {
            type: "boolean",
          },
          status: {
            type: "string",
          },
          why: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        required: [],
        properties: {
          saved: {
            type: "object",
            additionalProperties: true,
          },
          mail: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "def asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\nMap saved = asMap(binding.hasVariable('saved') ? saved : null)\nMap mail = asMap(binding.hasVariable('mail') ? mail : null)\nboolean savedOk = saved.success == true || str(saved.success) == 'true'\nList planned = (mail.planned instanceof Collection) ? (mail.planned as List) : []\nList skipped = (mail.skipped instanceof Collection) ? (mail.skipped as List) : []\nString why = !savedOk ? 'the export job could not be saved' : (planned ? '' : (str(asMap(skipped ? skipped[0] : null).why) ?: str(mail.message) ?: 'no email went'))\nreturn [savedOk: savedOk, emailed: savedOk && planned.size() > 0, status: !savedOk ? 'failed' : (planned ? 'emailed' : 'not-emailed'), why: why]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        saved: storeTheExportJob,
        mail: emailTheLinkTo,
      },
    }, { disableLogging: false });
    // Keep what happened on the job
    if (and(
      eq(emailedOrWhyNot.result.savedOk, true),
      ne(emailedOrWhyNot.result.status, "emailed"),
    )) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_upsert_record", {
        writeThroughSessionVariables: false,
        object_type: "legal_review_export",
        skipIfBlank: false,
        updateFields: [
          {
            actionType: "SET",
            fieldName: "properties.status",
            setValue: emailedOrWhyNot.result.status,
          },
          {
            actionType: "SET",
            fieldName: "properties.why",
            setValue: emailedOrWhyNot.result.why,
          },
        ],
        id: theExportJobAnd.result.jobId,
        skipSchemaValidation: false,
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Condition
    if (and(
      eq(emailedOrWhyNot.result.savedOk, false),
    )) {
      // Callable
      return {
        success: false,
        reason: "FAILED",
        message: "The export couldn’t be made. Try again.",
        emailed: false,
      };
    }
    // Callable
    return {
      success: true,
      emailed: emailedOrWhyNot.result.emailed,
      message: emailedOrWhyNot.result.why,
      data: {
        jobId: theExportJobAnd.result.jobId,
        rows: theExportJobAnd.result.rowIds.length,
      },
    };
  },
);
