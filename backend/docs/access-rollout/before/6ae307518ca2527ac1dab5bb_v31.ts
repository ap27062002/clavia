import { automation, callable, op, RUN, TRIGGER, USER, and, each, eq, gt } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | Create Request (gated)",
    description: "The authority-gated entry point the Legal Brain app calls to create a request (LB-108, LB-113, LB-93). It checks there is a signed-in platform user and refuses with { error } when there is none; any signed-in user may create a request (no OBJ_lb_member record is read and no role is checked; roles come later, dec.2026-10-31). Otherwise it stores the request through Legal Intake | Create Request (6adca356a9322f77ca4a336b) with a fixed placeholder route, so neither the screen nor Create Request's legacy rules decide routing, then routes every submission on the server with Legal Intake | Route Request (6ae3110f56c6807dc1e6dbdf) and answers its decision under route. Create Request's refusals that write nothing are passed straight back. If the submission breaks part way (the call fails, a promised document was not made, or routing fails), it takes back everything this run wrote, in reverse order: its documents, its activity lines, the request (deleted, or a pre-existing draft put back exactly as it was) and its number (by compare-and-set), and answers { error, undo }. Legal Intake | Create Request must NOT be called directly: it has no authority gate and no undo of its own. This wrapper holds both because that automation is not round-trippable - open_workflow refuses it, and compile_and_save_workflow replaces a whole automation, so neither could be added inside it.",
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
        additionalProperties: false,
        properties: {
          documentCount: {
            title: "Document count",
            type: "integer",
          },
          error: {
            title: "Error",
            type: "string",
          },
          id: {
            title: "Request id",
            type: "string",
          },
          number: {
            title: "Number",
            type: "string",
          },
          papers: {
            description: "LB-561: what became of each paper sent, in order: {name, documentId} or {name, error}",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Papers",
            type: "array",
          },
          request: {
            additionalProperties: true,
            title: "Request",
            type: "object",
          },
          route: {
            additionalProperties: true,
            description: "Legal Intake | Route Request's whole answer for this submission",
            title: "Route",
            type: "object",
          },
          undo: {
            additionalProperties: true,
            description: "Set only when the submission failed: {requestId, number, request: deleted | restored | not found, activities, documents, numberReleased}",
            title: "Undo",
            type: "object",
          },
          warnings: {
            items: {
              type: "string",
            },
            title: "Warnings",
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          address: {
            title: "Counterparty address",
            type: "string",
          },
          caseId: {
            description: "Filled in by the platform for the agent: submits the draft built in this chat. Leave everything else out then",
            title: "Chat",
            type: "string",
          },
          counterparty: {
            additionalProperties: true,
            description: "{name, legalName, address}",
            title: "Counterparty facts",
            type: "object",
          },
          counterpartyName: {
            title: "Counterparty",
            type: "string",
          },
          deal: {
            additionalProperties: true,
            description: "{name, value, currency}",
            title: "Deal",
            type: "object",
          },
          dealName: {
            title: "Deal name",
            type: "string",
          },
          detail: {
            description: "What was asked, in the submitter's words",
            title: "The ask",
            type: "string",
          },
          fields: {
            additionalProperties: true,
            description: "Settings › Fields values by name",
            title: "Fields",
            type: "object",
          },
          files: {
            description: "Their paper, as file objects {name, source, sourceType, fileType, mimeType, size}",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Files",
            type: "array",
          },
          governingLaw: {
            title: "Governing law",
            type: "string",
          },
          paper: {
            description: "ours | theirs",
            title: "Paper",
            type: "string",
          },
          papers: {
            description: "LB-561: the asker's papers, added by this run: {templateKey, whose: clavia, name} or {file, whose: theirs, name}",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Papers",
            type: "array",
          },
          received: {
            title: "Received (epoch ms)",
            type: "integer",
          },
          requestId: {
            description: "Submit this draft (the form's Submit Request). Leave it out to make a new request",
            title: "Draft",
            type: "string",
          },
          route: {
            additionalProperties: true,
            description: "Ignored since LB-113: Legal Intake | Route Request routes every submission on the server.",
            title: "Routing decided by the screen",
            type: "object",
          },
          source: {
            description: "slack | teams | outlook | gmail | jira | servicenow | salesforce | form | manual | chat",
            title: "Source",
            type: "string",
          },
          submitterEmail: {
            title: "Submitter email",
            type: "string",
          },
          submitterName: {
            description: "For a channel ask; the caller otherwise",
            title: "Submitter name",
            type: "string",
          },
          team: {
            description: "The submitter's team (Sales, Procurement, ...)",
            title: "Team",
            type: "string",
          },
          templateIds: {
            items: {
              type: "string",
            },
            title: "Template ids",
            type: "array",
          },
          thread: {
            additionalProperties: true,
            description: "How to reply in the same thread",
            title: "Thread",
            type: "object",
          },
          title: {
            description: "A new request's title. Spelled title.",
            title: "Title",
            type: "string",
          },
          type: {
            description: "NDA | Contract review | Drafting | Advice | Termination | Privacy | Signature; read from the words when absent",
            title: "Type",
            type: "string",
          },
          urgent: {
            title: "Urgent",
            type: "boolean",
          },
          where: {
            title: "Channel or mailbox",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
    }),
  },
  (t) => {
    let readTheDraftAs;
    let readTheChatS;
    let readTheDraftS;
    let readTheDraftS2;
    let readTheDocumentsNow;
    let lb867IsThe;
    let lb867ReadThe;
    let routeTheRequestOn;
    let findTheRequestThis;
    let addEachPaperThrough;
    let workOutExactlyWhich;
    let giveTheNumberBack;
    let readTheActivityLines;
    let readTheDocumentsAfter;
    let readTheRequestAfter;

    // Resolve the acting member and decide whether they may create a request
    const resolveTheActingMember = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          full_name: {
            type: "string",
          },
          may_act: {
            type: "boolean",
          },
          member_key: {
            type: "string",
          },
          message: {
            type: "string",
          },
          resolved_by: {
            type: "string",
          },
          role: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          need_request: {
            type: "string",
          },
          user_email: {
            type: "string",
          },
          user_id: {
            type: "string",
          },
          user_name: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "// The caller is the signed-in platform user (dec.2026-10-31): no member record is read and no role is checked; roles come later.\ndef value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\n\ndef uid = text(value('user_id'))\ndef email = text(value('user_email'))\ndef name = text(value('user_name'))\nboolean needRequest = text(value('need_request')) == 'true'\nMap req = asMap(value('request'))\nString reqId = text(req.id)\n\nboolean hasId = uid != '' && uid != '0' && uid != '-1'\nboolean signedIn = hasId || email != ''\nString who = name != '' ? name : (email != '' ? email : uid)\n\nboolean mayAct = false\nString message = ''\n\nif (!signedIn) {\n  message = 'You are not signed in, so nothing was recorded.'\n} else if (needRequest && reqId == '') {\n  message = 'That request could not be read, so nothing was done.'\n} else {\n  mayAct = true\n  message = 'Acting as ' + who + '.'\n}\n\nresult = [\n  may_act: mayAct,\n  verdict: mayAct ? 'allow' : 'deny',\n  message: message.toString(),\n  member_key: '',\n  full_name: (signedIn ? who : '').toString(),\n  role: '',\n  resolved_by: (signedIn ? 'session' : '').toString()\n]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        need_request: "false",
        user_email: USER.contactDetails.email,
        user_id: RUN.userId,
        user_name: USER.name,
      },
    }, { disableLogging: false });
    // Not allowed to create a request?
    if (and(
      eq(resolveTheActingMember.result.verdict, "deny"),
    )) {
      // Refuse without creating anything
      return {
        error: resolveTheActingMember.result.message,
      };
    }
    // Note when the run started and which draft, if any, is being submitted
    const noteWhenTheRun = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          by_case: {
            type: "boolean",
          },
          by_id: {
            type: "boolean",
          },
          draft_asked: {
            type: "boolean",
          },
          received: {
            type: "integer",
          },
          started: {
            type: "integer",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          case_id: {
            type: "string",
          },
          received: {
            type: "integer",
          },
          request_id: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\nlong started = System.currentTimeMillis()\nlong received = started\ndef rv = value('received')\nif (rv instanceof Number) {\n  received = ((Number) rv).longValue()\n} else if (text(rv) != '') {\n  try { received = new BigDecimal(text(rv)).longValue() } catch (Exception e) { received = started }\n}\nif (received <= 0L) { received = started }\nString rid = text(value('request_id'))\nString cid = text(value('case_id'))\nboolean byId = rid != ''\nboolean byCase = !byId && cid != ''\nresult = [started: started, received: received, by_id: byId, by_case: byCase, draft_asked: (byId || byCase)]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        case_id: t.caseId,
        received: t.received,
        request_id: t.requestId,
      },
    }, { disableLogging: false });
    // Submitting a draft by its id?
    if (and(
      eq(noteWhenTheRun.result.by_id, true),
    )) {
      // Read the draft as it is before the submission
      readTheDraftAs = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("id", t.requestId),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
    }
    // Submitting the draft built in a chat?
    if (and(
      eq(noteWhenTheRun.result.by_case, true),
    )) {
      // Read the chat's draft as it is before the submission
      readTheChatS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_draftCaseId", t.caseId),
          eq("properties_status", "draft"),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
    }
    // Keep the draft's id and properties, so a broken run can put it back
    const keepTheDraftS = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          draft_found: {
            type: "boolean",
          },
          draft_id: {
            type: "string",
          },
          draft_props: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          by_case_rows: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          by_id_rows: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef rows = asList(value('by_id_rows')) + asList(value('by_case_rows'))\ndef row = rows.find { it instanceof Map && text(it.id) != '' }\nString draftId = row != null ? text(row.id) : ''\nMap props = (row != null && row.properties instanceof Map) ? new LinkedHashMap((Map) row.properties) : [:]\nresult = [draft_id: draftId, draft_found: draftId != '', draft_props: props]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        by_case_rows: readTheChatS.objects.map((v) => v),
        by_id_rows: readTheDraftAs.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Is there a draft whose existing rows must be kept?
    if (and(
      eq(keepTheDraftS.result.draft_found, true),
    )) {
      // Read the draft's activity lines before the submission
      readTheDraftS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", keepTheDraftS.result.draft_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_activity",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 500,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Read the draft's documents before the submission
      readTheDraftS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", keepTheDraftS.result.draft_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 500,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
    }
    // List the ids of the rows that existed before this run
    const listTheIdsOf = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          act_ids: {
            items: {
              type: "string",
            },
            type: "array",
          },
          doc_ids: {
            items: {
              type: "string",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          acts: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          docs: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef ids = { v -> asList(v).findAll { it instanceof Map }.collect { text(it.id) }.findAll { it != '' }.unique() }\nresult = [act_ids: ids(value('acts')), doc_ids: ids(value('docs'))]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        acts: readTheDraftS.objects.map((v) => v),
        docs: readTheDraftS2.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Create the request through Legal Intake | Create Request; routing is left to Route Request
    const createTheRequestThrough = op("callables", "callables_call_automation", {
      automationId: "6adca356a9322f77ca4a336b",
      synchronous: true,
      parameters: {
        address: t.address,
        caseId: t.caseId,
        counterparty: t.counterparty,
        counterpartyName: t.counterpartyName,
        deal: t.deal,
        dealName: t.dealName,
        detail: t.detail,
        fields: t.fields,
        files: t.files.map((v) => v),
        governingLaw: t.governingLaw,
        paper: t.paper,
        received: noteWhenTheRun.result.received,
        requestId: t.requestId,
        route: {
          assigneeName: "",
          fell: false,
          handling: "lawyer",
          rule: "Routing at submission",
          say: "",
        },
        source: t.source,
        submitterEmail: t.submitterEmail,
        submitterName: t.submitterName,
        team: t.team,
        templateIds: t.templateIds.map((v) => v),
        thread: t.thread,
        title: t.title,
        type: t.type,
        urgent: t.urgent,
        where: t.where,
      },
      version: "-1",
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Sort Create Request's answer: a refusal that wrote nothing, a clean answer, or a broken run
    const sortCreateRequestS = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          reason: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          c_error: {
            type: "string",
          },
          c_id: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\nString id = text(value('c_id'))\nString err = text(value('c_error'))\nString low = err.toLowerCase()\nboolean pass = low == 'busy' || low.startsWith('before it can go to legal') || low.startsWith('already submitted as') || low == 'no such draft'\nString verdict = pass ? 'pass' : ((id != '' && err == '') ? 'ok' : 'fail')\nString reason = verdict == 'fail' ? (err != '' ? err : 'Legal Intake | Create Request stopped part way') : ''\nresult = [verdict: verdict, reason: reason]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        c_error: createTheRequestThrough.error,
        c_id: createTheRequestThrough.id,
      },
    }, { disableLogging: false });
    // Did Create Request refuse without writing anything?
    if (and(
      eq(sortCreateRequestS.result.verdict, "pass"),
    )) {
      // Pass the refusal straight back
      return {
        documentCount: createTheRequestThrough.documentCount,
        error: createTheRequestThrough.error,
        id: createTheRequestThrough.id,
        number: createTheRequestThrough.number,
        request: createTheRequestThrough.request,
        warnings: createTheRequestThrough.warnings.map((v) => v),
      };
    }
    // A clean answer that promises documents?
    if (and(
      eq(sortCreateRequestS.result.verdict, "ok"),
      gt(createTheRequestThrough.documentCount, 0),
    )) {
      // Read the documents now on the request
      readTheDocumentsNow = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", createTheRequestThrough.id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 500,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
    }
    // Check every promised document was made
    const checkEveryPromisedDocument = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          docs_made: {
            type: "integer",
          },
          go_route: {
            type: "boolean",
          },
          need_lookup: {
            type: "boolean",
          },
          reason: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          before_doc_ids: {
            items: {
              type: "string",
            },
            type: "array",
          },
          c_id: {
            type: "string",
          },
          doc_count: {
            type: "integer",
          },
          docs_now: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          draft_id: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef num = { v -> (v instanceof Number) ? ((Number) v).longValue() : (text(v) ==~ /-?\\d+(\\.\\d+)?/ ? new BigDecimal(text(v)).longValue() : 0L) }\nString verdict = text(value('verdict'))\nString reason = text(value('reason'))\nlong want = num(value('doc_count'))\ndef before = asList(value('before_doc_ids')).collect { text(it) } as Set\ndef made = asList(value('docs_now')).findAll { it instanceof Map && text(it.id) != '' && !before.contains(text(it.id)) }.collect { text(it.id) }.unique()\nif (verdict == 'ok' && want > 0L && made.size() < want) {\n  verdict = 'fail'\n  reason = (want - made.size()) + ' of ' + want + ' document(s) could not be made'\n}\nboolean needLookup = verdict == 'fail' && text(value('c_id')) == '' && text(value('draft_id')) == ''\nresult = [verdict: verdict, reason: reason.toString(), go_route: verdict == 'ok', need_lookup: needLookup, docs_made: made.size()]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        before_doc_ids: listTheIdsOf.result.doc_ids.map((v) => v),
        c_id: createTheRequestThrough.id,
        doc_count: createTheRequestThrough.documentCount,
        docs_now: readTheDocumentsNow.objects.map((v) => v),
        draft_id: keepTheDraftS.result.draft_id,
        reason: sortCreateRequestS.result.reason,
        verdict: sortCreateRequestS.result.verdict,
      },
    }, { disableLogging: false });
    // Stored cleanly, so route it?
    if (and(
      eq(checkEveryPromisedDocument.result.go_route, true),
    )) {
      // LB-867: read which platform team is the Legal team (legal_intake_settings.legalAccess)
      const lb867ReadWhich = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_key", "default"),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_intake_settings",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // LB-867: is the caller, who raises the request, on the Legal team?
      lb867IsThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            assignee: {
              type: "string",
            },
            assignee_name: {
              type: "string",
            },
            groups: {
              items: {
                type: "string",
              },
              type: "array",
            },
            legal: {
              type: "boolean",
            },
            team: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            legal_access: {
              additionalProperties: true,
              type: "object",
            },
            me: {
              additionalProperties: true,
              type: "object",
            },
            user_id: {
              type: "string",
            },
            user_name: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        code: "// LB-867: the raiser is the signed-in caller (the run's USER profile), never the submitter field. On the Legal team means one of\n// their platform teams, static or dynamic, is the Legal team. No teams read means not on it, so the request is routed as before.\ndef value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asMap = { v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef idsIn = { Object o ->\n  if (o instanceof String && text(o).startsWith('[')) {\n    try { o = new groovy.json.JsonSlurper().parseText(text(o)) } catch (Exception e) { o = text(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n  }\n  if (o instanceof Object[]) { o = (o as List) }\n  (o instanceof Collection ? (o as List) : []).collect { text(it) }.findAll { it != '' }\n}\n// the Legal team as legal_intake_settings.legalAccess names it, else the id the other gated callables fall back to\nString legalTeam = text(asMap(value('legal_access')).legalTeamId) ?: '6ae6e719bb03e47586493e1c'\nString uid = text(value('user_id'))\nif (uid ==~ /\\d+\\.0+/) { uid = uid.replaceAll(/\\.0+$/, '') }\nMap me = asMap(value('me'))\nList groups = (idsIn(me.staticUserGroups) + idsIn(me.dynamicUserGroups) + idsIn(me.userGroups)).unique()\nboolean signedIn = uid != '' && !(uid in ['0', '-1', 'null', 'undefined'])\nboolean legal = signedIn && groups.contains(legalTeam)\nString name = text(me.name) ?: text(value('user_name'))\nresult = [legal: legal, assignee: (legal ? uid : ''), assignee_name: (legal ? name : ''), groups: groups, team: legalTeam]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          legal_access: lb867ReadWhich.objects[0].properties.legalAccess,
          me: USER,
          user_id: RUN.userId,
          user_name: resolveTheActingMember.result.full_name,
        },
      }, { disableLogging: false });
      // LB-867: raised by somebody on the Legal team?
      if (and(
        eq(lb867IsThe.result.legal, true),
      )) {
        // LB-867: give the request to the person who raised it; no rule, no due date, no routing line
        op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
          recordId: createTheRequestThrough.id,
          writeThroughSessionVariables: false,
          object_type: "legal_request",
          skipIfBlank: false,
          skipPermissionCheck: false,
          updateFields: [
            {
              actionType: "SET",
              fieldName: "properties.assignee",
              setValue: lb867IsThe.result.assignee,
            },
            {
              actionType: "SET",
              fieldName: "properties.assigneeName",
              setValue: lb867IsThe.result.assignee_name,
            },
            {
              actionType: "SET",
              fieldName: "properties.ruleName",
              setValue: "",
            },
          ],
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // LB-867: read the request back, so a failed owner write is taken back
        lb867ReadThe = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("id", createTheRequestThrough.id),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "legal_request",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            limit: 1,
            offset: 0,
            paginateBy: "OFFSET",
          },
          includeTotalCount: false,
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        }, { onError: "CONTINUE", disableLogging: false });
      } else {
        // Route the request on the server with Legal Intake | Route Request
        routeTheRequestOn = op("callables", "callables_call_automation", {
          automationId: "6ae3110f56c6807dc1e6dbdf",
          synchronous: true,
          parameters: {
            again: false,
            id: createTheRequestThrough.id,
          },
          version: "-1",
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
    }
    // Broken with no request id given back?
    if (and(
      eq(checkEveryPromisedDocument.result.need_lookup, true),
    )) {
      // Find the request this run stored, by its received time
      findTheRequestThis = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_received", noteWhenTheRun.result.received),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 10,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
    }
    // Decide the outcome and what a broken run must take back
    const decideTheOutcomeAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          delegated_to: {
            type: "string",
          },
          has_delegate: {
            type: "boolean",
          },
          has_target: {
            type: "boolean",
          },
          outcome: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
          route: {
            additionalProperties: true,
            type: "object",
          },
          target_id: {
            type: "string",
          },
          target_note: {
            type: "string",
          },
          warnings: {
            items: {
              type: "string",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          c_id: {
            type: "string",
          },
          c_request: {
            additionalProperties: true,
            type: "object",
          },
          c_warnings: {
            items: {
              type: "string",
            },
            type: "array",
          },
          draft_id: {
            type: "string",
          },
          lookup_rows: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          o_assignee: {
            type: "string",
          },
          o_assignee_name: {
            type: "string",
          },
          o_legal: {
            type: "boolean",
          },
          o_rows: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          r_activity: {
            additionalProperties: true,
            type: "object",
          },
          r_assignee: {
            type: "string",
          },
          r_assignee_name: {
            type: "string",
          },
          r_due: {
            type: "integer",
          },
          r_due_in: {
            type: "integer",
          },
          r_due_source: {
            type: "string",
          },
          r_errors: {
            items: {
              type: "string",
            },
            type: "array",
          },
          r_fell: {
            type: "boolean",
          },
          r_handling: {
            type: "string",
          },
          r_matched: {
            type: "boolean",
          },
          r_number: {
            type: "string",
          },
          r_ok: {
            type: "boolean",
          },
          r_request_id: {
            type: "string",
          },
          r_rule_key: {
            type: "string",
          },
          r_rule_name: {
            type: "string",
          },
          r_say: {
            type: "string",
          },
          r_triaged: {
            type: "boolean",
          },
          r_truncated: {
            type: "boolean",
          },
          r_warnings: {
            items: {
              type: "string",
            },
            type: "array",
          },
          reason: {
            type: "string",
          },
          user_id: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef asMap = { v -> (v instanceof Map) ? (Map) v : [:] }\ndef truthy = { v -> v == true || text(v).toLowerCase() == 'true' }\nString verdict = text(value('verdict'))\nString reason = text(value('reason'))\nString cId = text(value('c_id'))\nString draftId = text(value('draft_id'))\nString uid = text(value('user_id'))\nMap route = [:]\n['ok': 'r_ok', 'errors': 'r_errors', 'warnings': 'r_warnings', 'matched': 'r_matched', 'fell': 'r_fell', 'truncated': 'r_truncated', 'requestId': 'r_request_id', 'number': 'r_number', 'ruleKey': 'r_rule_key', 'ruleName': 'r_rule_name', 'assignee': 'r_assignee', 'assigneeName': 'r_assignee_name', 'handling': 'r_handling', 'due': 'r_due', 'dueIn': 'r_due_in', 'dueSource': 'r_due_source', 'triaged': 'r_triaged', 'say': 'r_say', 'activity': 'r_activity'].each { k, b ->\n  def v = value(b)\n  if (v != null) { route[k] = v }\n}\n// LB-867: a request somebody on the Legal team raised is theirs; Route Request was not called, and a failed owner write is a broken run\nboolean legalRaiser = truthy(value('o_legal'))\nif (legalRaiser) {\n  String oa = text(value('o_assignee'))\n  String on = text(value('o_assignee_name'))\n  route = [matched: false, fell: false, assignee: oa, assigneeName: on, ruleName: '', say: '']\n  if (verdict == 'ok') {\n    def row = asList(value('o_rows')).find { r -> r instanceof Map && text(r.id) == cId }\n    Map rp = asMap(row == null ? null : row.properties)\n    if (row == null || oa == '' || text(rp.assignee) != oa || text(rp.assigneeName) != on) {\n      verdict = 'fail'\n      reason = 'it could not be given to ' + (on != '' ? on : oa) + ', who raised it: the owner could not be written'\n    }\n  }\n} else if (verdict == 'ok' && !truthy(route.ok)) {\n  verdict = 'fail'\n  def errs = asList(route.errors).collect { text(it) }.findAll { it != '' }\n  reason = 'it could not be routed: ' + (errs.isEmpty() ? 'Legal Intake | Route Request gave no answer' : errs.join('; '))\n}\nString target = ''\nString note = ''\nif (verdict == 'ok') {\n  target = cId\n} else if (cId != '') {\n  target = cId\n} else if (draftId != '') {\n  target = draftId\n} else {\n  def hits = asList(value('lookup_rows')).findAll { r -> r instanceof Map && text(r.id) != '' && text(asMap(asMap(r.properties).submitter).userId) == uid && text(asMap(r.properties).status) != 'draft' }\n  if (hits.size() == 1) { target = text(hits[0].id) }\n  else { note = hits.isEmpty() ? 'the request this run stored could not be found' : ('the request could not be told apart from ' + hits.size() + ' others received at the same moment') }\n}\nString handling = text(route.handling)\nString delegated = handling == 'ai' ? 'clavia' : (handling == 'ai_then_lawyer' ? 'clavia_first_pass' : '')\nMap req = new LinkedHashMap(asMap(value('c_request')))\nif (verdict == 'ok') {\n  ['assignee', 'assigneeName', 'handling', 'ruleName', 'due', 'dueSource'].each { k -> if (route.containsKey(k)) { req[k] = route[k] } }\n  if (!legalRaiser) { req.triaged = true }\n  if (delegated != '') { req.delegatedTo = delegated } else { req.remove('delegatedTo') }\n}\ndef warnings = (asList(value('c_warnings')) + asList(route.warnings)).collect { text(it) }.findAll { it != '' }\nresult = [outcome: verdict == 'ok' ? 'ok' : 'fail', reason: reason.toString(), target_id: target, has_target: target != '', target_note: note, delegated_to: delegated, has_delegate: delegated != '', warnings: warnings, request: req, route: route]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        c_id: createTheRequestThrough.id,
        c_request: createTheRequestThrough.request,
        c_warnings: createTheRequestThrough.warnings.map((v) => v),
        draft_id: keepTheDraftS.result.draft_id,
        lookup_rows: findTheRequestThis.objects.map((v) => v),
        o_assignee: lb867IsThe.result.assignee,
        o_assignee_name: lb867IsThe.result.assignee_name,
        o_legal: lb867IsThe.result.legal,
        o_rows: lb867ReadThe.objects.map((v) => v),
        r_activity: routeTheRequestOn.activity,
        r_assignee: routeTheRequestOn.assignee,
        r_assignee_name: routeTheRequestOn.assigneeName,
        r_due: routeTheRequestOn.due,
        r_due_in: routeTheRequestOn.dueIn,
        r_due_source: routeTheRequestOn.dueSource,
        r_errors: routeTheRequestOn.errors.map((v) => v),
        r_fell: routeTheRequestOn.fell,
        r_handling: routeTheRequestOn.handling,
        r_matched: routeTheRequestOn.matched,
        r_number: routeTheRequestOn.number,
        r_ok: routeTheRequestOn.ok,
        r_request_id: routeTheRequestOn.requestId,
        r_rule_key: routeTheRequestOn.ruleKey,
        r_rule_name: routeTheRequestOn.ruleName,
        r_say: routeTheRequestOn.say,
        r_triaged: routeTheRequestOn.triaged,
        r_truncated: routeTheRequestOn.truncated,
        r_warnings: routeTheRequestOn.warnings.map((v) => v),
        reason: checkEveryPromisedDocument.result.reason,
        user_id: RUN.userId,
        verdict: checkEveryPromisedDocument.result.verdict,
      },
    }, { disableLogging: false });
    // Submitted and routed?
    if (and(
      eq(decideTheOutcomeAnd.result.outcome, "ok"),
    )) {
      // Read Create Request's provisional routing lines
      const readCreateRequestS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", createTheRequestThrough.id),
          eq("properties_ev", "clavia"),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_activity",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 50,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Keep only the lines this run wrote
      const keepOnlyTheLines = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            ids: {
              items: {
                type: "string",
              },
              type: "array",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            before_ids: {
              items: {
                type: "string",
              },
              type: "array",
            },
            rows: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
          },
          required: [],
          type: "object",
        },
        code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef before = asList(value('before_ids')).collect { text(it) } as Set\ndef ids = asList(value('rows')).findAll { it instanceof Map && text(it.id) != '' && !before.contains(text(it.id)) }.collect { text(it.id) }.unique()\nresult = [ids: ids]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          before_ids: listTheIdsOf.result.act_ids.map((v) => v),
          rows: readCreateRequestS.objects.map((v) => v),
        },
      }, { disableLogging: false });
      // For each provisional routing line
      for (const forEachProvisionalRouting of each(keepOnlyTheLines.result.ids, {
        captureIterations: true,
      })) {
        // Delete the provisional routing line
        op("storage_by_unifyapps", "storage_by_unifyapps_delete_record_by_id", {
          writeThroughSessionVariables: false,
          object_type: "legal_activity",
          entityId: forEachProvisionalRouting,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Handed to Clavia?
      if (and(
        eq(decideTheOutcomeAnd.result.has_delegate, true),
      )) {
        // Mark who the request is delegated to
        op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
          recordId: createTheRequestThrough.id,
          writeThroughSessionVariables: false,
          object_type: "legal_request",
          skipIfBlank: false,
          skipPermissionCheck: false,
          updateFields: [
            {
              actionType: "SET",
              fieldName: "properties.delegatedTo",
              setValue: decideTheOutcomeAnd.result.delegated_to,
            },
          ],
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Read the provisional routing lines after the clean-up
      const readTheProvisionalRouting = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", createTheRequestThrough.id),
          eq("properties_ev", "clavia"),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_activity",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 50,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Read the routed request to check delegatedTo
      const readTheRoutedRequest = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("id", createTheRequestThrough.id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Warn when the clean-up or delegatedTo did not land
      const warnWhenTheClean = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            warnings: {
              items: {
                type: "string",
              },
              type: "array",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            delegated_to: {
              type: "string",
            },
            has_delegate: {
              type: "boolean",
            },
            line_ids: {
              items: {
                type: "string",
              },
              type: "array",
            },
            lines_after: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
            request_id: {
              type: "string",
            },
            request_rows: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
            warnings: {
              items: {
                type: "string",
              },
              type: "array",
            },
          },
          required: [],
          type: "object",
        },
        code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef asMap = { v -> (v instanceof Map) ? (Map) v : [:] }\ndef truthy = { v -> v == true || text(v).toLowerCase() == 'true' }\ndef warnings = asList(value('warnings')).collect { text(it) }.findAll { it != '' }\ndef meant = asList(value('line_ids')).collect { text(it) }.findAll { it != '' } as Set\ndef left = asList(value('lines_after')).findAll { it instanceof Map }.collect { text(it.id) } as Set\nif (meant.any { left.contains(it) }) { warnings << \"Create Request's first routing line could not be removed.\" }\nif (truthy(value('has_delegate'))) {\n  String want = text(value('delegated_to'))\n  String rid = text(value('request_id'))\n  def row = asList(value('request_rows')).find { r -> r instanceof Map && text(r.id) == rid }\n  String got = row != null ? text(asMap(row.properties).delegatedTo) : ''\n  if (got != want) { warnings << ('delegatedTo could not be set to ' + want + '.') }\n}\nresult = [warnings: warnings]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          delegated_to: decideTheOutcomeAnd.result.delegated_to,
          has_delegate: decideTheOutcomeAnd.result.has_delegate,
          line_ids: keepOnlyTheLines.result.ids.map((v) => v),
          lines_after: readTheProvisionalRouting.objects.map((v) => v),
          request_id: createTheRequestThrough.id,
          request_rows: readTheRoutedRequest.objects.map((v) => v),
          warnings: decideTheOutcomeAnd.result.warnings.map((v) => v),
        },
      }, { disableLogging: false });
      // LB-561: the asker's papers, each to be added to the new request by this run
      const lb561TheAsker = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            calls: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
            has: {
              type: "boolean",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: true,
          properties: {
            papers: {},
            requestId: {},
          },
          required: [],
          type: "object",
        },
        code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// LB-561 (legal-document.add.k.asker-still-submitting, Sujal's ruling of 2026-11-11): the asker's papers go WITH the submit and\n// this run adds them, each through Legal Document | Add, which lets the asker's add through only when this run is its caller;\n// any later Add by the asker is refused. A paper is a template's first draft or their own file\nString rid = str(binding.hasVariable('requestId') ? requestId : null)\nList papers = asList(binding.hasVariable('papers') ? papers : null).collect { asMap(it) }\nList calls = papers.collect { Map p ->\n    Map c = [requestId: rid, whose: str(p.whose) ?: (asMap(p.file) ? 'theirs' : 'clavia')]\n    if (str(p.templateKey)) c.templateKey = str(p.templateKey)\n    if (asMap(p.file)) c.file = asMap(p.file)\n    c\n}\nreturn [has: rid != '' && !calls.isEmpty(), calls: calls]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          papers: t.papers,
          requestId: createTheRequestThrough.id,
        },
      }, { disableLogging: false });
      // Any papers sent with the submit?
      if (and(
        eq(lb561TheAsker.result.has, "true"),
      )) {
        // Add each paper through Legal Document | Add, this run being its caller
        addEachPaperThrough = op("callables", "callables_call_automation_batch", {
          automationId: "6add049cf14ba609d4f92000",
          synchronous: true,
          distributeWorkflowLoad: false,
          parametersList: lb561TheAsker.result.calls.map((v) => ({
            file: v.file,
            requestId: v.requestId,
            templateKey: v.templateKey,
            whose: v.whose,
          })),
          version: "-1",
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // What became of each paper
      const whatBecameOfEach = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            papers: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: true,
          properties: {
            answers: {},
            papers: {},
          },
          required: [],
          type: "object",
        },
        code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// LB-561: what became of each paper, in the order sent: the document it made, or the reason it did not go\nList papers = asList(binding.hasVariable('papers') ? papers : null).collect { asMap(it) }\nList answers = asList(binding.hasVariable('answers') ? answers : null).collect { asMap(it) }\nList out = []\npapers.eachWithIndex { Map p, int i ->\n    Map a = i < answers.size() ? answers[i] : [:]\n    String name = str(p.name) ?: str(asMap(p.file).name) ?: str(p.templateKey)\n    if (a.ok == true || str(a.ok) == 'true') out << [name: name, documentId: str(a.documentId)]\n    else out << [name: name, error: str(a.error) ?: 'could not be added']\n}\nreturn [papers: out]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          answers: addEachPaperThrough.result,
          papers: t.papers,
        },
      }, { disableLogging: false });
      // Answer with the stored and routed request
      return {
        documentCount: createTheRequestThrough.documentCount,
        error: "",
        id: createTheRequestThrough.id,
        number: createTheRequestThrough.number,
        papers: whatBecameOfEach.result.papers.map((v) => v),
        request: decideTheOutcomeAnd.result.request,
        route: decideTheOutcomeAnd.result.route,
        warnings: warnWhenTheClean.result.warnings.map((v) => v),
      };
    }
    // Is there a stored request to take back?
    if (and(
      eq(decideTheOutcomeAnd.result.has_target, true),
    )) {
      // Read the request as the broken run left it
      const readTheRequestAs = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("id", decideTheOutcomeAnd.result.target_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Read the request's activity lines
      const readTheRequestS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", decideTheOutcomeAnd.result.target_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_activity",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 500,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Read the request's documents
      const readTheRequestS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", decideTheOutcomeAnd.result.target_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 500,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Work out exactly which rows this run wrote, and how to put the request back
      workOutExactlyWhich = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            act_ids: {
              items: {
                type: "string",
              },
              type: "array",
            },
            action: {
              type: "string",
            },
            claimed: {
              type: "boolean",
            },
            counter_now: {
              type: "integer",
            },
            doc_ids: {
              items: {
                type: "string",
              },
              type: "array",
            },
            has_unset: {
              type: "boolean",
            },
            number: {
              type: "string",
            },
            restore: {
              additionalProperties: true,
              type: "object",
            },
            unset: {
              items: {
                properties: {
                  actionType: {
                    type: "string",
                  },
                  fieldName: {
                    type: "string",
                  },
                  setValue: {
                    type: "string",
                  },
                },
                type: "object",
              },
              type: "array",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            acts_now: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
            before_act_ids: {
              items: {
                type: "string",
              },
              type: "array",
            },
            before_doc_ids: {
              items: {
                type: "string",
              },
              type: "array",
            },
            c_id: {
              type: "string",
            },
            docs_now: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
            draft_id: {
              type: "string",
            },
            draft_props: {
              additionalProperties: true,
              type: "object",
            },
            started: {
              type: "integer",
            },
            target_id: {
              type: "string",
            },
            target_rows: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
          },
          required: [],
          type: "object",
        },
        code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef asMap = { v -> (v instanceof Map) ? (Map) v : [:] }\ndef num = { v -> (v instanceof Number) ? ((Number) v).longValue() : (text(v) ==~ /-?\\d+(\\.\\d+)?/ ? new BigDecimal(text(v)).longValue() : 0L) }\nString target = text(value('target_id'))\nString draftId = text(value('draft_id'))\nString cId = text(value('c_id'))\nMap snap = asMap(value('draft_props'))\nlong started = num(value('started'))\nboolean byReceived = target != '' && target != cId && !(draftId != '' && target == draftId)\nlong skew = byReceived ? 0L : 5000L\ndef madeNow = { r -> long ct = num(r.createdTime != null ? r.createdTime : r.cTm); ct > 0L && ct >= started - skew }\ndef beforeActs = asList(value('before_act_ids')).collect { text(it) } as Set\ndef beforeDocs = asList(value('before_doc_ids')).collect { text(it) } as Set\ndef pick = { rows, Set before -> asList(rows).findAll { r -> r instanceof Map && text(r.id) != '' && text(asMap(r.properties).requestId) == target && !before.contains(text(r.id)) && madeNow(r) }.collect { text(it.id) }.unique() }\ndef actIds = pick(value('acts_now'), beforeActs)\ndef docIds = pick(value('docs_now'), beforeDocs)\ndef row = asList(value('target_rows')).find { r -> r instanceof Map && text(r.id) == target }\nString action = 'not found'\nif (row != null) {\n  if (draftId != '' && target == draftId) { action = 'restore' }\n  else if (madeNow(row)) { action = 'delete' }\n  else if (byReceived) { action = 'not found' }\n  else { action = 'kept' }\n}\nif (byReceived && action == 'not found') { actIds = []; docIds = [] }\nMap props = row != null ? asMap(row.properties) : [:]\nString number = text(props.number)\nboolean claimed = false\nif (action == 'delete') { claimed = number != '' }\nif (action == 'restore') { claimed = number != '' && number != text(snap.number) }\nlong n = 0L\ndef m = (number =~ /^RQ-(\\d+)$/)\nif (claimed && m.find()) { n = Long.parseLong(m.group(1)) } else { claimed = false }\ndef added = props.keySet().collect { it.toString() }.findAll { !snap.containsKey(it) }\ndef unsetFields = added.collect { k -> [fieldName: 'properties.' + k, actionType: 'UNSET', setValue: ''] }\nresult = [action: action, act_ids: actIds, doc_ids: docIds, number: claimed ? number : '', claimed: claimed, counter_now: claimed ? n + 1L : 0L, restore: snap, has_unset: action == 'restore' && !unsetFields.isEmpty(), unset: unsetFields]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          acts_now: readTheRequestS.objects.map((v) => v),
          before_act_ids: listTheIdsOf.result.act_ids.map((v) => v),
          before_doc_ids: listTheIdsOf.result.doc_ids.map((v) => v),
          c_id: createTheRequestThrough.id,
          docs_now: readTheRequestS2.objects.map((v) => v),
          draft_id: keepTheDraftS.result.draft_id,
          draft_props: keepTheDraftS.result.draft_props,
          started: noteWhenTheRun.result.started,
          target_id: decideTheOutcomeAnd.result.target_id,
          target_rows: readTheRequestAs.objects.map((v) => v),
        },
      }, { disableLogging: false });
      // For each document this run made
      for (const forEachDocumentThi of each(workOutExactlyWhich.result.doc_ids, {
        captureIterations: true,
      })) {
        // Delete the document
        op("storage_by_unifyapps", "storage_by_unifyapps_delete_record_by_id", {
          writeThroughSessionVariables: false,
          object_type: "legal_document",
          entityId: forEachDocumentThi,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // For each activity line this run wrote
      for (const forEachActivityLine of each(workOutExactlyWhich.result.act_ids, {
        captureIterations: true,
      })) {
        // Delete the activity line
        op("storage_by_unifyapps", "storage_by_unifyapps_delete_record_by_id", {
          writeThroughSessionVariables: false,
          object_type: "legal_activity",
          entityId: forEachActivityLine,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Was the request a draft that existed before this run?
      if (and(
        eq(workOutExactlyWhich.result.action, "restore"),
      )) {
        // Write the draft's properties back as they were
        op("storage_by_unifyapps", "storage_by_unifyapps_update_record_by_id", {
          recordId: decideTheOutcomeAnd.result.target_id,
          useRawPayload: false,
          writeThroughSessionVariables: false,
          object_type: "legal_request",
          retryOnFailure: true,
          skipIfBlank: false,
          record: workOutExactlyWhich.result.restore,
          upsert: false,
          skipSchemaValidation: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Did the run add properties the draft did not have?
        if (and(
          eq(workOutExactlyWhich.result.has_unset, true),
        )) {
          // Remove the properties the run added
          op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
            recordId: decideTheOutcomeAnd.result.target_id,
            writeThroughSessionVariables: false,
            object_type: "legal_request",
            skipIfBlank: false,
            skipPermissionCheck: false,
            updateFields: workOutExactlyWhich.result.unset.map((v) => ({
              actionType: v.actionType,
              fieldName: v.fieldName,
              setValue: v.setValue,
            })),
            skipSchemaValidation: true,
            unsetIfNull: false,
          }, { onError: "CONTINUE", disableLogging: false });
        }
      }
      // Was the request made by this run?
      if (and(
        eq(workOutExactlyWhich.result.action, "delete"),
      )) {
        // Delete the request
        op("storage_by_unifyapps", "storage_by_unifyapps_delete_record_by_id", {
          writeThroughSessionVariables: false,
          object_type: "legal_request",
          entityId: decideTheOutcomeAnd.result.target_id,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Did the run claim a request number?
      if (and(
        eq(workOutExactlyWhich.result.claimed, true),
      )) {
        // Give the number back, only if no later request has taken the next one
        giveTheNumberBack = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "SINGLE",
          triggerInputCondition: and(
            eq("properties_key", "default"),
            eq("properties_nextNumber", workOutExactlyWhich.result.counter_now),
          ),
          object_type: "legal_intake_settings",
          skipIfBlank: false,
          skipVersionCapture: false,
          updateFields: [
            {
              actionType: "DECREMENT",
              fieldName: "properties.nextNumber",
              setValue: "1",
            },
          ],
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Read the activity lines after the undo
      readTheActivityLines = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", decideTheOutcomeAnd.result.target_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_activity",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 500,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Read the documents after the undo
      readTheDocumentsAfter = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", decideTheOutcomeAnd.result.target_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 500,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Read the request after the undo
      readTheRequestAfter = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("id", decideTheOutcomeAnd.result.target_id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1,
          offset: 0,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
    }
    // Check what was taken back and word the failure
    const checkWhatWasTaken = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          error: {
            type: "string",
          },
          undo: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          act_ids: {
            items: {
              type: "string",
            },
            type: "array",
          },
          action: {
            type: "string",
          },
          acts_after: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          claimed: {
            type: "boolean",
          },
          doc_ids: {
            items: {
              type: "string",
            },
            type: "array",
          },
          docs_after: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          draft_props: {
            additionalProperties: true,
            type: "object",
          },
          number: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          release_result: {
            type: "boolean",
          },
          rows_after: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          target_id: {
            type: "string",
          },
          target_note: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "import groovy.json.JsonOutput\ndef value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asList = { v -> (v instanceof List) ? (List) v : [] }\ndef asMap = { v -> (v instanceof Map) ? (Map) v : [:] }\ndef norm\nnorm = { v -> (v instanceof Map) ? new TreeMap(((Map) v).collectEntries { k, x -> [(k.toString()): norm(x)] }) : ((v instanceof List) ? ((List) v).collect { norm(it) } : ((v instanceof Number) ? new BigDecimal(v.toString()).stripTrailingZeros().toPlainString() : v)) }\nString reason = text(value('reason'))\nString target = text(value('target_id'))\nString note = text(value('target_note'))\nString action = text(value('action'))\nif (target == '') { action = 'not found' }\ndef ids = { v -> asList(v).findAll { it instanceof Map }.collect { text(it.id) } as Set }\ndef actIds = asList(value('act_ids')).collect { text(it) }\ndef docIds = asList(value('doc_ids')).collect { text(it) }\ndef actsLeft = ids(value('acts_after'))\ndef docsLeft = ids(value('docs_after'))\nint actsGone = actIds.count { !actsLeft.contains(it) }\nint docsGone = docIds.count { !docsLeft.contains(it) }\ndef row = asList(value('rows_after')).find { r -> r instanceof Map && text(r.id) == target }\ndef problems = []\nif (docsGone < docIds.size()) { problems << ((docIds.size() - docsGone) + ' document(s)') }\nif (actsGone < actIds.size()) { problems << ((actIds.size() - actsGone) + ' activity line(s)') }\nString requestState = 'not found'\nif (action == 'delete') {\n  if (row == null) { requestState = 'deleted' } else { requestState = 'not deleted'; problems << 'the request ' + target }\n} else if (action == 'restore') {\n  Map now = row != null ? asMap(row.properties) : [:]\n  Map snap = asMap(value('draft_props'))\n  def differ = ((now.keySet() + snap.keySet()).collect { it.toString() }.unique()).findAll { k -> JsonOutput.toJson(norm(now[k])) != JsonOutput.toJson(norm(snap[k])) }\n  if (row != null && differ.isEmpty()) { requestState = 'restored' } else { requestState = 'not restored'; problems << ('the draft (' + (row == null ? 'it could not be read' : 'fields ' + differ.join(', ')) + ')') }\n} else if (action == 'kept') {\n  requestState = 'kept'\n  problems << 'the request ' + target + ' was there before this run, so it was left as it is'\n} else {\n  problems << (note != '' ? note : 'the request could not be found')\n}\nboolean claimed = value('claimed') == true || text(value('claimed')) == 'true'\nboolean released = claimed && (value('release_result') == true || text(value('release_result')) == 'true')\nboolean restoredDraft = action == 'restore'\nString error = (restoredDraft ? 'The submission failed, so the draft was put back as it was: ' : 'The submission failed, so nothing was kept: ') + reason + '. Submit it again.'\nif (!problems.isEmpty()) { error = error + ' Some of it could not be taken back: ' + problems.join('; ') + '.' }\nMap undo = [requestId: target, number: text(value('number')), request: requestState, activities: actsGone, documents: docsGone, numberReleased: released]\nresult = [error: error.toString(), undo: undo]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        act_ids: workOutExactlyWhich.result.act_ids.map((v) => v),
        action: workOutExactlyWhich.result.action,
        acts_after: readTheActivityLines.objects.map((v) => v),
        claimed: workOutExactlyWhich.result.claimed,
        doc_ids: workOutExactlyWhich.result.doc_ids.map((v) => v),
        docs_after: readTheDocumentsAfter.objects.map((v) => v),
        draft_props: keepTheDraftS.result.draft_props,
        number: workOutExactlyWhich.result.number,
        reason: decideTheOutcomeAnd.result.reason,
        release_result: giveTheNumberBack.result,
        rows_after: readTheRequestAfter.objects.map((v) => v),
        target_id: decideTheOutcomeAnd.result.target_id,
        target_note: decideTheOutcomeAnd.result.target_note,
      },
    }, { disableLogging: false });
    // Tell the person the submission failed and nothing was kept
    return {
      documentCount: 0,
      error: checkWhatWasTaken.result.error,
      id: "",
      number: "",
      undo: checkWhatWasTaken.result.undo,
      warnings: [],
    };
  },
);
