import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Send Email",
    description: "Review Tables: the one way a review-table email goes out (share, assign, unassign, mention, emailed export). From legal's connected mailbox, as dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox and Hitansh Chandra's answer of 2026-12-03 say: Clavia's live Outlook mailbox whose setup finished first, else its oldest live Gmail one; no mailbox, no email. To each person's login email, in the plain email format: Hi and the first name, the one sentence the caller gives, one link, Kind regards and the legal team's name. It never holds a document's words, an answer or a comment. Only another automation calls it (a run with no parent run is refused). TESTING FENCE: only the QA test user hk3 (537565) gets an email until the PILOT list in the code is emptied. Answers {success, sent, skipped}.",
    settings: {
      enableNodeLevelLogging: true,
      enableRunLogging: true,
      enableVariableLogging: false,
      route: {
        default: false,
        tierName: "global",
      },
    },
    trigger: callable({
      result: {
        type: "object",
        additionalProperties: false,
        required: [],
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
          via: {
            type: "string",
          },
          planned: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          skipped: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          to: {
            type: "array",
            title: "People (user ids)",
            items: {
              type: "string",
            },
          },
          subject: {
            type: "string",
          },
          sentence: {
            type: "string",
            title: "The one sentence after Hi (never a document's words, an answer or a comment)",
          },
          link: {
            type: "string",
          },
          linkLabel: {
            type: "string",
          },
        },
      },
    }),
  },
  (t) => {
    // Only another automation may send
    const onlyAnotherAutomationMay = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      parentLen: `=LEN(${RUN.parentExecutionId})`,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(onlyAnotherAutomationMay.parentLen, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "Internal step of a review-table notice.",
      };
    }
    // Names and login emails (LB | Review Table People)
    const namesAndLoginEmails = op("callables", "callables_call_automation", {
      automationId: "6b11637fc713d25d8da5d663",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        ids: t.to.map((v) => v),
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Clavia's mailboxes (its deployments)
    const claviaSMailboxesIts = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_aiAgentId", "clavia_agent"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "ai_agent_deployment",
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
    }, { onError: "CONTINUE", disableLogging: false });
    // Intake settings (the legal team's name)
    const intakeSettingsTheLegal = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // Who gets it, from which mailbox, and the email
    const whoGetsItFrom = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        required: [],
        properties: {
          ok: {
            type: "boolean",
          },
          why: {
            type: "string",
          },
          via: {
            type: "string",
          },
          plan: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          skipped: {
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
        required: [],
        properties: {
          to: {
            type: "array",
            items: {
              type: "string",
            },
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
          linkLabel: {
            type: "string",
          },
          people: {
            type: "object",
            additionalProperties: true,
          },
          deps: {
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
        },
      },
      code: "// ---- LB | Review Table Send Email: who gets it, from which mailbox, and the email itself ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> String s = x == null ? '' : x.toString().trim(); (s == 'null' || s.startsWith('{' + '{')) ? '' : s }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef esc = { String s -> (s ?: '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('\"', '&quot;') }\n\n// TESTING FENCE (pm-notices, 2026-12-04): while review-table emails are tested on QA, only the QA test user hk3 gets one.\n// Empty this list to let every person the caller names get it.\nList PILOT = ['537565']\n\nList to = asList(v('to')).collect { str(it) }.findAll { it }.unique().take(50)\nString subject = str(v('subject')), sentence = str(v('sentence')), link = str(v('link')), label = str(v('linkLabel')) ?: 'Open in Clavia'\nif (!to || !subject || !sentence) return [ok: false, why: 'BAD_INPUT: say who, the subject and the sentence', plan: [], skipped: []]\n\n// legal's connected mailbox (dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox; for review tables,\n// Hitansh Chandra 2026-12-03): Clavia's live Outlook mailbox whose setup finished first, else its oldest live Gmail one\nList deps = asList(asMap(v('deps')).objects ?: v('deps')).collect { Object o -> Map m = asMap(o); [id: str(m.id), created: (m.createdTime ?: 0) as long] + asMap(m.properties) }\ndef live = { String app -> deps.findAll { isOn(it.isDeployed) && str(asMap(asMap(it.trigger).context).appName) == app && str(asMap(asMap(it.trigger).context).connectionId) }\n                                  .sort { it.created } }\nMap box = null; String via = ''\nif (live('microsoft_outlook')) { box = live('microsoft_outlook')[0]; via = 'outlook' }\nelse if (live('gmail')) { box = live('gmail')[0]; via = 'gmail' }\nif (box == null) return [ok: true, why: 'no mailbox: legal has no live Outlook or Gmail mailbox, so no email is sent', plan: [], skipped: to.collect { [personId: it, why: 'no mailbox (' + deps.size() + ' of legal mailboxes could be read)'] }]\nString conn = str(asMap(asMap(box.trigger).context).connectionId)\nMap inputs = asMap(asMap(box.trigger).inputs)\nMap st = asMap(asMap(asList(asMap(v('settings')).objects ?: v('settings'))[0]).properties)\nString team = str(st.emailTeamName) ?: str(inputs.emailTeamName) ?: 'Legal'\n\nMap byId = [:]\nasList(asMap(v('people')).people).each { Object o -> Map p = asMap(o); if (str(p.id)) byId[str(p.id)] = p }\nList plan = [], skipped = []\nfor (String pid in to) {\n  Map p = byId[pid]\n  if (PILOT && !(pid in PILOT)) { skipped << [personId: pid, why: 'QA fence: only the test user is told']; continue }\n  if (p == null) { skipped << [personId: pid, why: 'not a user here']; continue }\n  String email = str(p.email)\n  if (!email || !email.contains('@')) { skipped << [personId: pid, why: 'no email']; continue }\n  String name = str(p.name)\n  String first = name && !name.contains('@') ? name.split(/\\s+/)[0] : ''\n  // dec.2026-12-01.emails-are-plain-and-written-freely: p, br, strong and a only; greeting, the sentence, the link, the sign-off\n  String html = '<p>' + (first ? 'Hi ' + esc(first) + ',' : 'Hi,') + '</p><p>' + esc(sentence) + '</p>' +\n    (link ? '<p><a href=\"' + esc(link) + '\">' + esc(label) + ' ↗</a></p>' : '') + '<p>Kind regards,<br>' + esc(team) + '</p>'\n  plan << [personId: pid, email: email, html: html, outlook: via == 'outlook', gmail: via == 'gmail',\n           overrides: via == 'outlook' ? [microsoft_outlook: conn] : [gmail: conn]]\n}\nreturn [ok: true, why: plan ? '' : 'nobody to email', plan: plan, skipped: skipped, via: via, mailbox: str(box.id), team: team]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        to: t.to.map((v) => v),
        subject: t.subject,
        sentence: t.sentence,
        link: t.link,
        linkLabel: t.linkLabel,
        people: namesAndLoginEmails,
        deps: claviaSMailboxesIts.objects.map((v) => v),
        settings: intakeSettingsTheLegal.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whoGetsItFrom.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: "BAD_INPUT",
        message: whoGetsItFrom.result.why,
      };
    }
    // One email each
    for (const oneEmailEach of each(whoGetsItFrom.result.plan, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 1,
    })) {
      // Condition
      if (and(
        eq(oneEmailEach[0].outlook, "true"),
      )) {
        // From legal's Outlook mailbox (LB | Review Table Mail Outlook)
        op("callables", "callables_call_automation", {
          automationId: "6b11c60652d0f03f29037985",
          runtimeConnections: oneEmailEach[0].overrides,
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            to: oneEmailEach[0].email,
            personId: oneEmailEach[0].personId,
            subject: t.subject,
            html: oneEmailEach[0].html,
          },
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Condition
      if (and(
        eq(oneEmailEach[0].gmail, "true"),
      )) {
        // From legal's Gmail mailbox (LB | Review Table Mail Gmail)
        op("callables", "callables_call_automation", {
          automationId: "6b11c60952d0f03f29038306",
          runtimeConnections: oneEmailEach[0].overrides,
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            to: oneEmailEach[0].email,
            personId: oneEmailEach[0].personId,
            subject: t.subject,
            html: oneEmailEach[0].html,
            fromName: whoGetsItFrom.result.team,
          },
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
    }
    // Callable
    return {
      success: true,
      message: whoGetsItFrom.result.why,
      via: whoGetsItFrom.result.via,
      planned: whoGetsItFrom.result.plan.map((v) => ({
        personId: v.personId,
      })),
      skipped: whoGetsItFrom.result.skipped.map((v) => v),
    };
  },
);
