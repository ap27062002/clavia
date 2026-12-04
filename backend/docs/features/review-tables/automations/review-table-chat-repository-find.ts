import { automation, callable, op, TRIGGER, and, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Chat Repository Find",
    description: "Review Tables chat tool (clavia_review_tables_agent): looks in the Repository for documents of a counterparty or name the table does not hold (legal-review-chat.say-who-is-not-in-the-table), and marks the ones already in the table. Read only; adds nothing. Gated by LB | Review Table Access; View is refused.",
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
          found: {
            type: "number",
          },
          total: {
            type: "number",
          },
          documents: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          mayAddDocuments: {
            type: "boolean",
          },
          note: {
            type: "string",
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
          search: {
            type: "string",
            title: "The counterparty or document name to look for",
          },
        },
        required: [
          "tableId",
          "search",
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
    // The table's Repository documents
    const theTableSRepository = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
        "properties.repositoryDocumentId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The Repository's own list, as the person may read it
    const theRepositorySOwn = op("callables", "callables_call_automation", {
      automationId: "6af6f0d52b51f02afcc9084b",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        firstGroups: 0,
        groupLimit: 25,
        limit: 25,
        search: t.search,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Mark what the table already holds
    const markWhatTheTable = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          found: {
            type: "number",
          },
          total: {
            type: "number",
          },
          documents: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          forbidden: {
            type: "boolean",
          },
          mayAddDocuments: {
            type: "boolean",
          },
          note: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          repo: {
            type: "object",
            additionalProperties: true,
          },
          tableRows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          gate: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// LB | Review Table Chat Repository Find: Repository documents whose name or counterparty matches, marked when the table\n// already holds them (legal-review-chat.say-who-is-not-in-the-table)\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nSet inTable = asList(v('tableRows')).collect { str(asMap(asMap(it).properties).repositoryDocumentId) }.findAll { it } as Set\nMap res = asMap(v('repo'))\nList docs = asList(res.rows).collect { Object o -> Map m = asMap(o)\n  [repositoryDocumentId: str(m.id), name: str(m.name ?: m.title), counterparty: str(m.counterparty), type: str(m.type ?: m.documentType),\n   inTable: inTable.contains(str(m.id))] }\nMap gate = asMap(v('gate'))\nboolean may = gate.readOnly != true && str(gate.role) in ['owner', 'admin', 'edit']\nreturn [note: res.forbidden == true || res.ok == false ? (str(res.error) ?: 'The Repository could not be read.') : '', mayAddDocuments: may, found: docs.size(), total: res.total ?: docs.size(), documents: docs.take(25), forbidden: res.forbidden == true]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        repo: theRepositorySOwn,
        tableRows: theTableSRepository.objects.map((v) => v),
        gate: checkWhoTheCaller,
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      found: markWhatTheTable.result.found,
      total: markWhatTheTable.result.total,
      documents: markWhatTheTable.result.documents.map((v) => v),
      mayAddDocuments: markWhatTheTable.result.mayAddDocuments,
      note: markWhatTheTable.result.note,
    };
  },
);
