import { automation, callable, op, TRIGGER, and, eq, isIn, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Chat Table",
    description: "Review Tables chat tool (clavia_review_tables_agent): what Clavia knows of the table beside the chat, for the asker's role: the table, the asker's role and what it may do, each column with its counts by cell status (from row.cs), the documents (a Review person: only their rows), unreadable rows, and readings waiting, running or stopped. Read only. Gated by LB | Review Table Access; View is refused.",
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
          table: {
            type: "object",
            additionalProperties: true,
          },
          you: {
            type: "object",
            additionalProperties: true,
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          documents: {
            type: "object",
            additionalProperties: true,
          },
          readings: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          limits: {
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
            title: "The review table id, from the chat runtime context reviewTableId",
          },
        },
        required: [
          "tableId",
        ],
      },
    }),
  },
  (t) => {
    // Check who the caller is on this table
    const checkWhoTheCaller = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Refuse a caller with no access, and View: View has no chat (feat.review-table-chat.scope.view-has-no-chat)
    if (and(
      ne(checkWhoTheCaller.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: checkWhoTheCaller.reason,
        message: checkWhoTheCaller.message,
      };
    }
    // Condition
    if (and(
      eq(checkWhoTheCaller.role, "view"),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "View has no chat: you can look at this table but not ask about it.",
      };
    }
    // Read the table's columns in order
    const readTheTableS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        ne("properties_deleted", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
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
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.name",
        "properties.prompt",
        "properties.answerType",
        "properties.options",
        "properties.position",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the table's rows
    const readTheTableS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        ne("properties_deleted", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.name",
        "properties.position",
        "properties.assigneeId",
        "properties.unreadable",
        "properties.deleted",
        "properties.cs",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The readings waiting, running or stopped
    const theReadingsWaitingRunning = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      list: [
        "waiting",
        "running",
        "stopped",
      ],
    }, { disableLogging: false });
    // Read the latest readings
    const readTheLatestReadings = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_state", theReadingsWaitingRunning.list),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_startedOn",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.kind",
        "properties.state",
        "properties.total",
        "properties.columns",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Who to name: the owner and the people on the table
    const whoToNameThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          table: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "def t = binding.hasVariable('table') && table instanceof Map ? (Map) table : [:]\nList ids = ((t.people instanceof Collection) ? t.people : []).collect { (it instanceof Map) ? (it.personId ?: '').toString() : '' }\nids << (t.ownerId ?: '').toString()\nreturn [ids: ids.findAll { it }.unique()]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        table: checkWhoTheCaller.table,
      },
    }, { disableLogging: false });
    // Their names
    const theirNames = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "name",
      ],
      criteria: {
        op: "IN",
        field: "id",
        values: whoToNameThe.result.ids.map((v) => v),
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Sum it up for the role
    const sumItUpFor = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          table: {
            type: "object",
            additionalProperties: true,
          },
          you: {
            type: "object",
            additionalProperties: true,
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          documents: {
            type: "object",
            additionalProperties: true,
          },
          readings: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          limits: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          gate: {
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
          rows: {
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
          progress: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          users: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// LB | Review Table Chat Table: what Clavia needs to know about the table beside the chat, for the asker's role\n// (conv.review-table-chat; legal-review-table.r.what-each-role-can-do). Counts come from the cells (row.cs letters).\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x ->\n  if (x instanceof CharSequence && x.toString().trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.toString()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef num = { Object x -> x instanceof Number ? ((Number) x).longValue() : (str(x) ==~ /-?\\d+(\\.\\d+)?/ ? new BigDecimal(str(x)).longValue() : 0L) }\ndef props = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\n\nMap gate = asMap(v('gate'))\nMap tb = asMap(gate.table)\nString role = str(gate.role)\nString me = str(gate.myId)\nboolean readOnly = gate.readOnly == true\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-*\nMap may = [\n  changeColumns: !readOnly && (full || role == 'edit'),\n  changeDocuments: !readOnly && (full || role == 'edit'),\n  runReading: !readOnly && (full || role == 'edit'),\n  assignRows: !readOnly && (full || role == 'edit'),\n  reviewRows: !readOnly && (full || role in ['edit', 'review']),\n  changeViewByChat: role != 'view',\n  // legal-review-table.c.may-share: owner, Legal Admin or Edit, not read only\n  share: !readOnly && (full || role == 'edit'),\n  // legal-review-table.c.may-rename-duplicate-and-save (Save as template): owner, Legal Admin or Edit, not read only\n  saveTemplate: !readOnly && (full || role == 'edit'),\n  // legal-review-table.c.may-archive-and-delete: owner or Legal Admin, in either status\n  archiveDelete: full,\n  // kept for older readers: the same as archiveDelete\n  shareArchiveDelete: full,\n]\nMap names = [:]\ndef us = v('users')\n// the users read arrives as User beans, not maps\nasList(us).each { Object u -> try { names[str(u.id)] = str(u.name) } catch (Exception e) {} }\nString ownerName = names[str(tb.ownerId)] ?: ''\nList editors = asList(tb.people).collect { asMap(it) }.findAll { str(it.role) == 'edit' }.collect { names[str(it.personId)] ?: '' }.findAll { it }\n\n// cell letters: absent Not run, G reading, A answered, N needs review, V verified, F flagged, W waiting, n Not found, x Not applicable, ! failed\nList cols = asList(v('cols')).collect { props(it) }\nList rows = asList(v('rows')).collect { props(it) }.findAll { it.deleted != true }\nboolean review = role == 'review'\nList mineRows = rows.findAll { str(it.assigneeId) == me }\nList columns = cols.collect { Map c ->\n  Map counts = [answered: 0, needsReview: 0, verified: 0, flagged: 0, waiting: 0, notFound: 0, notApplicable: 0, failed: 0, reading: 0, notRun: 0]\n  Map mineCounts = [notVerified: 0, needsReview: 0, flagged: 0]\n  int notVerified = 0\n  rows.each { Map r ->\n    String l = str(asMap(r.cs)[c.id])\n    switch (l) {\n      case 'A': counts.answered++; break\n      case 'N': counts.needsReview++; break\n      case 'V': counts.verified++; break\n      case 'F': counts.flagged++; break\n      case 'W': counts.waiting++; break\n      case 'n': counts.notFound++; break\n      case 'x': counts.notApplicable++; break\n      case '!': counts.failed++; break\n      case 'G': counts.reading++; break\n      default: counts.notRun++\n    }\n    boolean nv = l in ['A', 'N', 'F', 'W', 'n', 'x']\n    if (nv) notVerified++\n    if (str(r.assigneeId) == me) {\n      if (nv) mineCounts.notVerified++\n      if (l == 'N') mineCounts.needsReview++\n      if (l == 'F') mineCounts.flagged++\n    }\n  }\n  Map out = [id: c.id, name: str(c.name), prompt: str(c.prompt).take(300), answerType: str(c.answerType) ?: 'free-text',\n             counts: counts, notVerified: notVerified]\n  List opts = asList(c.options).collect { str(asMap(it).label) }.findAll { it }\n  if (opts) out.options = opts\n  if (review) out.yourRows = mineCounts\n  out\n}\nList unreadable = rows.findAll { it.unreadable == true }\n// a Review person is shown only their own rows' names (conv.review-table-chat.r.a-review-person-cites-only-their-rows)\nList listable = review ? mineRows : rows\nList docs = listable.sort { num(it.position) }.take(300).collect { [rowId: it.id, name: str(it.name)] }\nMap readCount = [:]\nasList(v('progress')).each { Object o -> Map m = asMap(o); readCount[str(m.id)] = num(m.read) }\nMap colName = [:]\ncols.each { colName[it.id] = str(it.name) }\nList readings = asList(v('readings')).collect { props(it) }.collect { Map r ->\n  [readingId: r.id, kind: str(r.kind), state: str(r.state), read: readCount[r.id] ?: 0, total: num(r.total),\n   columns: asList(r.columns).collect { colName[str(it)] ?: '' }.findAll { it }]\n}\nresult = [\n  table: [id: str(tb.id), name: str(tb.name), status: str(tb.status) ?: 'active', archived: readOnly, documents: rows.size(),\n          columns: cols.size(), owner: ownerName, editors: editors],\n  you: [role: role, myId: me, isLegalAdmin: gate.isLegalAdmin == true, may: may, yourRows: mineRows.size()],\n  columns: columns,\n  documents: [total: rows.size(), listed: docs.size(), list: docs, onlyYourRows: review,\n              unreadable: unreadable.size(),\n              unreadableRows: (review ? unreadable.findAll { str(it.assigneeId) == me } : unreadable).take(50).collect { [rowId: it.id, name: str(it.name)] }],\n  readings: readings,\n  limits: [columns: 100, documents: 10000],\n]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: checkWhoTheCaller,
        cols: readTheTableS.objects.map((v) => v),
        rows: readTheTableS2.objects.map((v) => v),
        readings: readTheLatestReadings.objects.map((v) => v),
        progress: [],
        users: theirNames.users.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      table: sumItUpFor.result.table,
      you: sumItUpFor.result.you,
      columns: sumItUpFor.result.columns.map((v) => v),
      documents: sumItUpFor.result.documents,
      readings: sumItUpFor.result.readings.map((v) => v),
      limits: sumItUpFor.result.limits,
    };
  },
);
