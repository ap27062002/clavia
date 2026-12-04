import { automation, callable, op, TRIGGER, and, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Chat Document",
    description: "Review Tables chat tool (clavia_review_tables_agent): the text of ONE document of the table, for a question no column answers, a summary, a comparison or a draft (legal-review-chat.answer-one-document). Name it by rowId or by its name (a counterparty works). A Review person opens only their own rows. Pages are marked [[Page N]]; long texts are cut at 60,000 characters. Read only. Gated by LB | Review Table Access; View is refused.",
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
          rowId: {
            type: "string",
          },
          name: {
            type: "string",
          },
          matches: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          text: {
            type: "string",
          },
          chars: {
            type: "number",
          },
          cut: {
            type: "boolean",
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
          rowId: {
            type: "string",
            title: "The row id, when known",
          },
          name: {
            type: "string",
            title: "Else the document name or counterparty",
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
    // Read the table's rows
    const readTheTableS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Which document, and may the asker open it
    const whichDocumentAndMay = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          go: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          rowId: {
            type: "string",
          },
          name: {
            type: "string",
          },
          matches: {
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
        additionalProperties: false,
        properties: {
          gate: {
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
          rowId: {
            type: "string",
          },
          name: {
            type: "string",
          },
        },
      },
      code: "// LB | Review Table Chat Document, step 1: which row the question names, and whether the asker may open it.\n// A Review person opens only their own rows (conv.review-table-chat.r.a-review-person-cites-only-their-rows).\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef norm = { Object n -> str(n).toLowerCase().replaceAll(/\\s+/, ' ') }\ndef props = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nMap gate = asMap(v('gate'))\nString role = str(gate.role), me = str(gate.myId)\nList rows = asList(v('rows')).collect { props(it) }.findAll { it.deleted != true }\nString id = str(v('rowId')), nm = norm(v('name'))\nList hits = id ? rows.findAll { it.id == id } : []\nif (!hits && nm) {\n  hits = rows.findAll { norm(it.name) == nm }\n  if (!hits) hits = rows.findAll { norm(it.name).contains(nm) }\n  if (!hits) { List w = nm.split(' ').findAll { it.length() > 2 }; hits = w ? rows.findAll { String n = norm(it.name); w.every { n.contains(it) } } : [] }\n}\nif (!id && !nm) return [go: 'no', reason: 'BAD_INPUT', message: 'Say which document.', rowId: '', name: '', matches: []]\nif (!hits) return [go: 'no', reason: 'NOT_FOUND', message: 'No document in this table matches ' + (str(v('name')) ?: id) + '.', rowId: '', name: '', matches: []]\nif (hits.size() > 1) return [go: 'no', reason: 'CONFLICT', message: 'Several documents match. Say which one.', rowId: '', name: '',\n  matches: (role == 'review' ? hits.findAll { str(it.assigneeId) == me } : hits).take(10).collect { [rowId: it.id, name: str(it.name)] }]\nMap r = hits[0]\nif (role == 'review' && str(r.assigneeId) != me) return [go: 'no', reason: 'NOT_ALLOWED', message: 'That document is not one of your rows, so I can’t open it for you.', rowId: '', name: '', matches: []]\nif (r.unreadable == true) return [go: 'no', reason: 'FAILED', message: str(r.name) + ' couldn’t be read: it has no text.', rowId: r.id, name: str(r.name), matches: []]\nreturn [go: 'yes', reason: '', message: '', rowId: r.id, name: str(r.name), matches: []]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: checkWhoTheCaller,
        rows: readTheTableS.objects.map((v) => v),
        rowId: t.rowId,
        name: t.name,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      ne(whichDocumentAndMay.result.go, "yes"),
    )) {
      // Callable
      return {
        success: false,
        reason: whichDocumentAndMay.result.reason,
        message: whichDocumentAndMay.result.message,
        rowId: whichDocumentAndMay.result.rowId,
        name: whichDocumentAndMay.result.name,
        matches: whichDocumentAndMay.result.matches.map((v) => v),
      };
    }
    // Its text, read once and kept (LB | Review Table Doc Text)
    const itsTextReadOnce = op("callables", "callables_call_automation", {
      automationId: "6b11531dbd4e1d2f5de9bd06",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        rowId: whichDocumentAndMay.result.rowId,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Condition
    if (and(
      ne(itsTextReadOnce.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: "FAILED",
        message: itsTextReadOnce.message,
        rowId: whichDocumentAndMay.result.rowId,
        name: whichDocumentAndMay.result.name,
      };
    }
    // Cut the text to what one answer reads
    const cutTheTextTo = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          text: {
            type: "string",
          },
          chars: {
            type: "number",
          },
          cut: {
            type: "boolean",
          },
          unreadable: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          doc: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// LB | Review Table Chat Document, step 2: the text, cut to what one answer can read\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nMap d = asMap(v('doc'))\nString text = str(d.text)\nint MAX = 60000\nreturn [text: text.length() > MAX ? text.substring(0, MAX) : text, chars: text.length(), cut: text.length() > MAX,\n        unreadable: d.unreadable == true || !text.trim()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        doc: itsTextReadOnce,
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      rowId: whichDocumentAndMay.result.rowId,
      name: whichDocumentAndMay.result.name,
      text: cutTheTextTo.result.text,
      chars: cutTheTextTo.result.chars,
      cut: cutTheTextTo.result.cut,
    };
  },
);
