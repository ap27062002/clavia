import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Tell New People",
    description: "Review Tables: legal-review-table.tell-new-people. Share calls it after Done saves, with the people newly added. It tells only the people still on the table, never the owner, never the sharer, never someone whose role changed or who was removed: \"<name> shared <table> with you.\" and a link that opens the table (portalBaseUrl/review-tables/<id>), nothing more (r.what-the-notice-holds). Each one is emailed from legal's connected mailbox through LB | Review Table Send Email (Hitansh Chandra, 2026-12-03; fenced to the QA test user while tested); the in-app notice comes later.",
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
          sent: {
            type: "boolean",
          },
          why: {
            type: "string",
          },
          notices: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          emailed: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          notEmailed: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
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
          added: {
            type: "array",
            items: {
              type: "string",
            },
          },
          by: {
            type: "string",
            title: "the person who pressed Done (Share passes its own caller)",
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
    // Names and emails (LB | Review Table People)
    const namesAndEmailsLb = op("callables", "callables_call_automation", {
      automationId: "6b11637fc713d25d8da5d663",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        ids: t.added.map((v) => v),
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The sharer's name
    const theSharerSName = op("callables", "callables_call_automation", {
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
    // Who is told, and what each notice holds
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
          notices: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          to: {
            type: "array",
            items: {
              type: "string",
            },
          },
          subject: {
            type: "string",
          },
          line: {
            type: "string",
          },
          link: {
            type: "string",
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
          added: {
            type: "array",
            items: {
              type: "string",
            },
          },
          by: {
            type: "string",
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
          people: {
            type: "object",
            additionalProperties: true,
          },
          sharer: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "def asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> String s = x == null ? '' : x.toString().trim(); (s == 'null' || s.startsWith('{' + '{')) ? '' : s }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message, notices: []] }\n\nString tableId = str(v('tableId'))\nString by = str(v('by'))\nList added = idsIn(v('added'))\nif (!tableId) return fail('BAD_INPUT', 'Say which table.')\nif (!by) return fail('BAD_INPUT', 'Say who shared it.')\n// only Share calls this, as the person who pressed Done; a run as anyone else is refused\nString caller = str(v('callerId'))\nif (caller != by) return fail('NOT_ALLOWED', 'Only the person who shared the table is told who was told.')\nif (added.size() > 500) return fail('TOO_MANY', 'At most 500 people are added at once.')\nMap table = recsOf(v('tables')).find { it.id == tableId }\nif (table == null) return fail('NOT_FOUND', 'This table no longer exists.')\n// r.only-people-newly-added-are-told: of the people Share added, only those on the table now, never the owner or the sharer\nSet onTable = asList(table.people).collect { str(asMap(it).personId) }.findAll { it } as Set\nList told = added.findAll { it in onTable && it != str(table.ownerId) && it != by }\nMap byId = [:]\nasList(asMap(v('people')).people).each { Object o -> Map p = asMap(o); if (str(p.id)) byId[str(p.id)] = p }\nString sharerName = str(asList(asMap(v('sharer')).people).collect { asMap(it) }.find { str(it.id) == by }?.name) ?: 'Someone'\nMap st = asMap(recsOf(v('settings'))[0])\nString portal = str(st.portalBaseUrl).replaceAll('/+$', '')\nString link = portal ? portal + '/review-tables/' + java.net.URLEncoder.encode(tableId, 'UTF-8') : ''\n// r.what-the-notice-holds: the sharer's name, the table's name and a link; never an answer, a document, a comment or the other people\nString line = sharerName + ' shared ' + (str(table.name) ?: 'a review table') + ' with you.'\nList notices = told.collect { String pid ->\n  Map p = byId[pid] ?: [:]\n  [personId: pid, email: str(p.email), legal: str(p.side) == 'legal', line: line, link: link]\n}.findAll { it.legal }\n// the email (Hitansh Chandra, 2026-12-03: from legal's connected mailbox, dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox); the in-app notice comes later\nreturn [ok: true, reason: '', message: '', notices: notices, to: notices.collect { it.personId }, subject: line.replaceAll(/\\.$/, ''), line: line, link: link]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        callerId: RUN.userId,
        tableId: t.tableId,
        added: t.added.map((v) => v),
        by: t.by,
        tables: readTheTable.objects.map((v) => v),
        settings: readTheSettingsThe.objects.map((v) => v),
        people: namesAndEmailsLb,
        sharer: theSharerSName,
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
    const emailEachOneFrom = op("callables", "callables_call_automation", {
      automationId: "6b11c63452d0f03f290450a9",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        to: whoIsToldAnd.result.to.map((v) => v),
        subject: whoIsToldAnd.result.subject,
        sentence: whoIsToldAnd.result.line,
        link: whoIsToldAnd.result.link,
        linkLabel: "Open the table",
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      sent: emailEachOneFrom.success,
      why: emailEachOneFrom.message,
      message: "Emailed from legal's mailbox; the in-app notice comes later.",
      notices: whoIsToldAnd.result.notices.map((v) => v),
      emailed: emailEachOneFrom.planned.map((v) => v),
      notEmailed: emailEachOneFrom.skipped.map((v) => v),
    };
  },
);
