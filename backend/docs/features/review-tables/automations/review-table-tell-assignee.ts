import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Tell Assignee",
    description: "Review Tables: legal-review-row.tell-the-assignee and legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email. Assign calls it in the background after rows change hands, with who gets told and how many rows each. It emails each one from legal's connected mailbox through LB | Review Table Send Email (Hitansh Chandra, 2026-12-03; fenced to the QA test user while tested): \"<name> assigned you N rows in <table>.\" with a link to the table at their rows, or \"<name> unassigned N of your rows in <table>.\" with a link to the table. Never a document's name or words, an answer or a comment. The in-app notice and the digest line come later.",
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
          told: {
            type: "number",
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
          by: {
            type: "string",
            title: "the person who assigned (Assign passes its own caller)",
          },
          kind: {
            type: "string",
            title: "assign | unassign",
          },
          tell: {
            type: "array",
            title: "who is told and how many of their rows: [{to, n}]",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                to: {
                  type: "string",
                },
                n: {
                  type: "number",
                },
              },
            },
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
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
    // Read the settings (the portal's address for the link)
    const readTheSettingsThe = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // The assigner's name (LB | Review Table People)
    const theAssignerSName = op("callables", "callables_call_automation", {
      automationId: "6b11637fc713d25d8da5d663",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        ids: [
          t.by,
        ],
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Who is told, and what each email holds
    const whoIsToldAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          mails: {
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
          callerId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          by: {
            type: "string",
          },
          kind: {
            type: "string",
          },
          tell: {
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
          settings: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          who: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// ---- LB | Review Table Tell Assignee: who is told of an assign or unassign, and what each email holds ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> String s = x == null ? '' : x.toString().trim(); (s == 'null' || s.startsWith('{' + '{')) ? '' : s }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message, mails: []] }\n\nString tableId = str(v('tableId')), by = str(v('by')), kind = str(v('kind'))\nif (!tableId) return fail('BAD_INPUT', 'Say which table.')\nif (!(kind in ['assign', 'unassign'])) return fail('BAD_INPUT', 'Say assign or unassign.')\n// only Assign calls this, as the person who assigned; a run as anyone else is refused\nif (!by || str(v('callerId')) != by) return fail('NOT_ALLOWED', 'Only the person who assigned the rows tells who has them.')\nList tell = asList(v('tell')).collect { asMap(it) }.findAll { str(it.to) && ((it.n ?: 0) as int) > 0 }\nif (tell.size() > 500) return fail('TOO_MANY', 'At most 500 people are told at once.')\nMap table = recsOf(v('tables')).find { it.id == tableId }\nif (table == null) return fail('NOT_FOUND', 'This table no longer exists.')\nString byName = str(asList(asMap(v('who')).people).collect { asMap(it) }.find { str(it.id) == by }?.name) ?: 'Someone'\nMap st = asMap(recsOf(v('settings'))[0])\nString portal = str(st.portalBaseUrl).replaceAll('/+$', '')\nString base = portal ? portal + '/review-tables/' + java.net.URLEncoder.encode(tableId, 'UTF-8') : ''\nString tname = str(table.name) ?: 'a review table'\n// legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table (and unassign's notice): who, how many,\n// the table and a link; never a document's name or words, an answer or a comment. Assigning yourself tells you as anyone.\nList mails = tell.collect { Map x ->\n  int n = (x.n as int)\n  String rows = n == 1 ? '1 row' : n + ' rows'\n  String line = kind == 'assign' ? byName + ' assigned you ' + rows + ' in ' + tname + '.'\n                                 : byName + ' unassigned ' + (n == 1 ? '1 of your rows' : n + ' of your rows') + ' in ' + tname + '.'\n  // r.the-link-opens-the-table-at-their-rows: assign links to the table with Assigned to: Me; unassign links to the table\n  [to: str(x.to), subject: line.replaceAll(/\\.$/, ''), sentence: line,\n   link: base ? (kind == 'assign' ? base + '?assigned=me' : base) : '', linkLabel: kind == 'assign' ? 'Open your rows' : 'Open the table']\n}\nreturn [ok: true, reason: '', message: '', mails: mails]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        callerId: RUN.userId,
        tableId: t.tableId,
        by: t.by,
        kind: t.kind,
        tell: t.tell.map((v) => v),
        tables: readTheTable.objects.map((v) => v),
        settings: readTheSettingsThe.objects.map((v) => v),
        who: theAssignerSName,
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(whoIsToldAnd.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: whoIsToldAnd.result.reason,
        message: whoIsToldAnd.result.message,
      };
    }
    // Email each one from legal's mailbox (LB | Review Table Send Email); the in-app notice comes later (PM, 2026-12-03)
    for (const emailEachOneFrom of each(whoIsToldAnd.result.mails, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 1,
    })) {
      // Callable
      op("callables", "callables_call_automation", {
        automationId: "6b11c63452d0f03f290450a9",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          to: [
            emailEachOneFrom[0].to,
          ],
          subject: emailEachOneFrom[0].subject,
          sentence: emailEachOneFrom[0].sentence,
          link: emailEachOneFrom[0].link,
          linkLabel: emailEachOneFrom[0].linkLabel,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      success: true,
      message: "Emailed from legal's mailbox; the in-app notice comes later.",
      told: whoIsToldAnd.result.mails.length,
    };
  },
);
