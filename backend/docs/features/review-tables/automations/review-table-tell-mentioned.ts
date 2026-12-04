import { automation, callable, op, RUN, TRIGGER, and, each, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Tell Mentioned",
    description: "Review Tables: legal-review-comment.tell-the-mentioned. Add Comment starts it in the background after a comment or reply is saved, with the people the words @mention. Each one is told once, as Intake's Tell The Assignee tells people: a direct message from Clavia in Slack and in their Teams 1:1 chat (the bell and an email wait on an in-app notice store and an organisation sender). Never the author; only Legal people who can open the table (the owner, a Legal Admin, everyone-in-legal, or a person on it); the workspace switch and pilot lists of Intake settings (channels.slack / channels.teams: mentionMessage, notifyOnly) hold here too. What it says: who mentioned them, on which column and document of which table, and a link (never the comment's words). QA fence: only the test user 537565 is messaged; anyone else is skipped that opens the table at that cell. Who was told and why nothing went is kept in legal_notification_state (kind rt-mention, requestId = the thread, name = the reply or 'thread'), so a rerun tells nobody twice. Answers {success, sent, told, skipped}.",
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
        required: [],
        properties: {
          success: {
            type: "boolean",
          },
          sent: {
            type: "boolean",
          },
          message: {
            type: "string",
          },
          told: {
            type: "array",
            items: {
              type: "string",
            },
          },
          skipped: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              properties: {
                personId: {
                  type: "string",
                },
                why: {
                  type: "string",
                },
              },
            },
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          tableId: {
            type: "string",
          },
          rowId: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
          threadId: {
            type: "string",
            title: "the comment thread",
          },
          replyId: {
            type: "string",
            title: "the reply, when the mention is in a reply; empty for the thread's first comment",
          },
          authorId: {
            type: "string",
            title: "who wrote it: never told",
          },
          personIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "the people the words @mention",
          },
          snippet: {
            type: "string",
            title: "the comment's words; the first 140 characters are shown",
          },
        },
      },
    }),
  },
  (t) => {
    let caseManagement2;
    let caseManagement3;

    // The saved comment this run tells about (it messages real people, so only a just-saved comment counts)
    const theSavedCommentThis = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.threadId}), "-", ${t.threadId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_comment",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.reviewTableId",
        "properties.reviewRowId",
        "properties.reviewColumnId",
        "properties.author",
        "properties.text",
        "properties.mentions",
        "properties.replies",
        "properties.at",
        "properties.removed",
      ],
      includeTotalCount: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Is it a just-saved comment by this run's own person, naming these people?
    const isItAJust = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ok: {
            type: "boolean",
          },
          message: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          threads: {
            type: "object",
            additionalProperties: true,
          },
          callerId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          rowId: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
          replyId: {
            type: "string",
          },
          authorId: {
            type: "string",
          },
          snippet: {
            type: "string",
          },
          personIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      code: "// ---- a review-table thread is a legal_comment row (dec.2026-12-04.review-table-threads-are-legal-comment-rows): the code below\n// works in its own words (answerKey, words, state, deleted, madeOn, author id); these lines turn a legal_comment row into them on\n// the way in, and turn the writes back into legal_comment's own fields (text, status, removed, at, editedAt, author {userId},\n// mentions [{userId}], replies [{id, author {userId}, text, at, edited}]) on the way out ----\ndef lcM = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef lcS = { Object x -> x == null ? '' : x.toString().trim() }\ndef lcL = { Object x ->\n  if (x instanceof String && x.trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.trim()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : [] }\ndef lcN = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(lcS(x)) } catch (Exception e) { return 0L } }\ndef lcOn = { Object x -> x == true || lcS(x) == 'true' }\ndef lcUid = { Object a -> a instanceof Map ? lcS(((Map) a).userId) : lcS(a) }\ndef lcMentIn = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [personId: lcS(((Map) q).userId ?: ((Map) q).personId)] : [personId: lcS(q)] } }\ndef lcMentOut = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [userId: lcS(((Map) q).personId ?: ((Map) q).userId)] : [userId: lcS(q)] }.findAll { it.userId } }\ndef lcReplyIn = { Object o -> Map r = lcM(o); Map x = new LinkedHashMap(r)\n  x.author = lcUid(r.author); x.words = (r.text != null ? r.text : (r.words ?: '')).toString(); x.madeOn = lcN(r.at != null ? r.at : r.madeOn)\n  x.mentions = lcMentIn(r.mentions); x.deleted = lcOn(r.removed) || lcOn(r.deleted); x.edited = lcOn(r.edited); x }\ndef lcReplyOut = { Object o -> Map r = lcM(o)\n  Map x = [id: lcS(r.id), author: [userId: lcUid(r.author)], text: (r.words != null ? r.words : (r.text ?: '')).toString(), at: lcN(r.madeOn != null ? r.madeOn : r.at), edited: lcOn(r.edited)]\n  List ms = lcMentOut(r.mentions); if (ms) x.mentions = ms\n  if (lcOn(r.deleted) || lcOn(r.removed)) x.removed = true\n  x }\ndef lcPropsIn = { Map p -> Map x = new LinkedHashMap(p)\n  if (p.containsKey('reviewAnswerKey')) x.answerKey = lcS(p.reviewAnswerKey)\n  if (p.containsKey('reviewTableId')) x.tableId = lcS(p.reviewTableId)\n  if (p.containsKey('reviewRowId')) x.rowId = lcS(p.reviewRowId)\n  if (p.containsKey('reviewColumnId')) x.columnId = lcS(p.reviewColumnId)\n  if (p.containsKey('author')) x.author = lcUid(p.author)\n  if (p.containsKey('text')) x.words = p.text == null ? '' : p.text.toString()\n  if (p.containsKey('mentions')) x.mentions = lcMentIn(p.mentions)\n  if (p.containsKey('replies')) x.replies = lcL(p.replies).collect { lcReplyIn(it) }\n  x.edited = lcN(p.editedAt) > 0L\n  x.deleted = lcOn(p.removed)\n  if (p.containsKey('at')) x.madeOn = lcN(p.at)\n  if (p.containsKey('status')) x.state = lcS(p.status) == 'resolved' ? 'resolved' : 'open'\n  x }\ndef lcRecIn = { Object o -> if (!(o instanceof Map)) return o; Map r = (Map) o\n  if (r.properties instanceof Map) { Map c = new LinkedHashMap(r); c.properties = lcPropsIn((Map) r.properties); return c }\n  r }\ndef lcIn = { Object o ->\n  if (o instanceof String && o.trim().startsWith('[')) o = lcL(o)\n  if (o instanceof Collection) return ((Collection) o).collect { lcRecIn(it) }\n  if (o instanceof Map && ((Map) o).objects instanceof Collection) { Map c = new LinkedHashMap((Map) o); c.objects = ((Collection) c.objects).collect { lcRecIn(it) }; return c }\n  lcRecIn(o) }\nMap lcRen = [answerKey: 'reviewAnswerKey', tableId: 'reviewTableId', rowId: 'reviewRowId', columnId: 'reviewColumnId', words: 'text', deleted: 'removed', madeOn: 'at', state: 'status']\ndef lcF = { Object f0 -> Map f = lcM(f0); String n = lcS(f.fieldName)\n  if (!n.startsWith('properties.')) return [f]\n  String k = n.substring(11); String act = lcS(f.actionType); Object val = f.setValue\n  if (act == 'UNSET') return [k == 'edited' ? f + [fieldName: 'properties.editedAt'] : (lcRen[k] ? f + [fieldName: 'properties.' + lcRen[k]] : f)]\n  if (k == 'author') return [f + [setValue: [userId: lcUid(val)]]]\n  if (k == 'mentions') return [f + [setValue: lcMentOut(val)]]\n  if (k == 'replies') return [f + [setValue: act == 'SET' ? lcL(val).collect { lcReplyOut(it) } : lcReplyOut(val)]]\n  if (k == 'edited') return lcOn(val) ? [[fieldName: 'properties.editedAt', actionType: 'SET', setValue: System.currentTimeMillis()]] : []\n  if (k == 'state') return [f + [fieldName: 'properties.status']]\n  if (lcRen[k]) return [f + [fieldName: 'properties.' + lcRen[k]]]\n  [f] }\ndef lcFs = { Object l -> lcL(l).collectMany { lcF(it) } }\ndef lcUps = { Object l -> lcL(l).collect { Object u -> Map m = lcM(u); m + [updateFields: lcFs(m.updateFields)] } }\ndef lcOut = { Object r0, List upKeys, List fieldKeys -> if (!(r0 instanceof Map)) return r0; Map r = new LinkedHashMap((Map) r0)\n  upKeys.each { String k -> if (r.containsKey(k)) r[k] = lcUps(r[k]) }\n  fieldKeys.each { String k -> if (r.containsKey(k)) r[k] = lcFs(r[k]) }\n  r }\nif (binding.hasVariable('threads')) binding.setVariable('threads', lcIn(binding.getVariable('threads')))\n// ---- end of the legal_comment part ----\ndef lcMain = {\n// Internal only (it messages real people): the comment must be saved, by the person this run runs as, in the last\n// 10 minutes, and every person named must be @mentioned in it. A run started any other way tells nobody.\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef num = { Object x -> try { return (x as long) } catch (Exception e) { return 0L } }\ndef no = { String m -> [ok: false, message: m] }\nMap rec = asMap(asList(asMap(v('threads')).objects)[0])\nMap th = asMap(rec.properties)\nif (!rec || th.deleted == true || str(th.deleted) == 'true') return no('The comment is not saved.')\nif (str(th.tableId) != str(v('tableId')) || str(th.rowId) != str(v('rowId')) || str(th.columnId) != str(v('columnId'))) return no('The comment is not on this answer.')\nString replyId = str(v('replyId'))\nMap said = th\nif (replyId) { said = asMap(asList(th.replies).collect { asMap(it) }.find { str(it.id) == replyId }); if (!said) return no('The reply is not saved.') }\nString caller = str(v('callerId'))\nif (!caller || str(said.author) != caller || str(v('authorId')) != caller) return no('Only the comment\\'s author\\'s own save tells the mentioned.')\nlong at = num(said.madeOn), now = System.currentTimeMillis()\nif (at <= 0 || now - at > 600000L) return no('The comment is too old to tell anyone now.')\nList mentioned = asList(said.mentions).collect { Object x -> x instanceof Map ? str(((Map) x).personId) : str(x) }.findAll { it }\nList asked = asList(v('personIds')).collect { str(it) }.findAll { it }\nif (asked.any { !(it in mentioned) }) return no('Someone named is not mentioned in the comment.')\nString words = (said.words ?: '').toString().trim()\nif (str(v('snippet')) && str(v('snippet')) != words) return no('The words are not the comment\\'s words.')\nreturn [ok: true, message: '']\n\n}\nObject lcRet = lcMain()\nif (binding.hasVariable('result')) binding.setVariable('result', lcOut(binding.getVariable('result'), [], []))\nreturn lcOut(lcRet, [], [])\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        threads: theSavedCommentThis,
        callerId: RUN.userId,
        tableId: t.tableId,
        rowId: t.rowId,
        columnId: t.columnId,
        replyId: t.replyId,
        authorId: t.authorId,
        snippet: t.snippet,
        personIds: t.personIds.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: tell nobody
    if (and(
      ne(isItAJust.result.ok, true),
    )) {
      // Callable
      return {
        success: false,
        message: isItAJust.result.message,
      };
    }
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
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the row
    const readTheRow = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.rowId}), "-", ${t.rowId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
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
    // Read the column
    const readTheColumn = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.columnId}), "-", ${t.columnId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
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
    // Read the settings (the portal's address for the link)
    const readTheSettingsThe2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_kind", "rt-mention"),
        eq("properties_requestId", `=IF(ISBLANK(${t.threadId}), "-", ${t.threadId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_notification_state",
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
    // Names and emails (LB | Review Table People)
    const namesAndEmailsLb = op("callables", "callables_call_automation", {
      automationId: "6b11637fc713d25d8da5d663",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        ids: t.personIds.map((v) => v),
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
          t.authorId,
        ],
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Case management
    const caseManagement = op("callables", "callables_call_automation", {
      automationId: "6b0a7dd86a216065b648b7ab",
      runtimeConnections: {},
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {},
      executeOnSameVM: false,
    }, { retryConfig: {
      enabled: false,
    }, circuitBreakerConfig: {
      enabled: false,
    }, telemetryConfig: {
      enableTelemetry: false,
    }, rateLimitConfig: {
      enabled: false,
    }, timeoutConfig: {
      enabled: false,
    }, disableLogging: false, businessHoursConfig: {
      enabled: false,
    }, logConfig: {
      enabled: false,
    }, hookConfig: {
      enabled: false,
    }, bulkheadConfig: {
      enabled: false,
    } });
    // Who is told, and what each notice holds
    const whoIsToldAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          ok: {
            type: "boolean",
            title: "ok",
          },
          plan: {
            type: "array",
            title: "plan",
            items: {
              type: "object",
            },
          },
          skipped: {
            type: "array",
            title: "skipped",
            items: {
              type: "object",
            },
          },
          key: {
            type: "string",
            title: "key",
          },
          replyKey: {
            type: "string",
            title: "replyKey",
          },
          why: {
            type: "string",
            title: "why",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          tableId: {
            type: "string",
            title: "tableId",
          },
          rowId: {
            type: "string",
            title: "rowId",
          },
          columnId: {
            type: "string",
            title: "columnId",
          },
          threadId: {
            type: "string",
            title: "threadId",
          },
          replyId: {
            type: "string",
            title: "replyId",
          },
          authorId: {
            type: "string",
            title: "authorId",
          },
          snippet: {
            type: "string",
            title: "snippet",
          },
          personIds: {
            type: "array",
            title: "personIds",
            items: {
              type: "string",
            },
          },
          tables: {
            type: "array",
            title: "tables",
            items: {
              type: "object",
            },
          },
          rows: {
            type: "array",
            title: "rows",
            items: {
              type: "object",
            },
          },
          cols: {
            type: "array",
            title: "cols",
            items: {
              type: "object",
            },
          },
          settings: {
            type: "array",
            title: "settings",
            items: {
              type: "object",
            },
          },
          prior: {
            type: "array",
            title: "prior",
            items: {
              type: "object",
            },
          },
          people: {
            type: "object",
            title: "people",
          },
          author: {
            type: "object",
            title: "author",
          },
          slack: {
            type: "object",
            title: "slack",
          },
        },
      },
      code: "\n// ---- LB | Review Table Tell Mentioned: who is told, and what each one is told ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> String s = x == null ? '' : x.toString().trim(); (s == 'null' || s.startsWith('{' + '{')) ? '' : s }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef esc = { String s -> s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') }\ndef enc = { String s -> java.net.URLEncoder.encode(s, 'UTF-8') }\nlong now = System.currentTimeMillis()\n\nString tableId = str(v('tableId')), rowId = str(v('rowId')), colId = str(v('columnId')), threadId = str(v('threadId'))\nString replyId = str(v('replyId')), author = str(v('authorId'))\nString replyKey = replyId ?: 'thread'\nList people = idsIn(v('personIds')).findAll { it != author }.take(50)\ndef done = { List skipped, List plan, String why -> [ok: true, plan: plan, skipped: skipped, key: threadId, replyKey: replyKey, why: why] }\nif (!tableId || !threadId) return [ok: false, plan: [], skipped: [], key: threadId, replyKey: replyKey, why: 'BAD_INPUT: say which table and thread']\nif (!people) return done([], [], 'nobody to tell')\n\nMap table = recsOf(v('tables')).find { it.id == tableId }\nif (table == null) return done(people.collect { [personId: it, why: 'the table is gone'] }, [], 'the table is gone')\nMap row = recsOf(v('rows')).find { it.id == rowId } ?: [:]\nMap col = recsOf(v('cols')).find { it.id == colId } ?: [:]\nMap st = asMap(recsOf(v('settings'))[0])\nMap byId = [:]\nasList(asMap(v('people')).people).each { Object o -> Map p = asMap(o); if (str(p.id)) byId[str(p.id)] = p }\nString authorName = str(asList(asMap(v('author')).people).collect { asMap(it) }.find { str(it.id) == author }?.name) ?: 'Someone'\n// told once per person per comment or reply: a row already saying sent means skip (legal_notification_state, kind rt-mention)\nSet already = recsOf(v('prior')).findAll { str(it.name) == replyKey && str(it.why).startsWith('sent') }.collect { str(it.assignee) } as Set\nList shared = asList(table.people).collect { asMap(it) }\n\n// the workspace switch and pilot lists, as Tell The Assignee reads them (channels.slack / channels.teams)\nMap sl = asMap(asMap(st.channels).slack), tm = asMap(asMap(st.channels).teams)\ndef teamsOr = { String k -> (tm[k] == null || (tm[k] instanceof String && !str(tm[k]))) ? sl[k] : tm[k] }\ndef fence = { Object on, Object list, String pid ->\n  if (on == false || str(on) == 'false') return 'the mention message is switched off for this workspace'\n  List only = asList(list).collect { str(it) }.findAll { it }\n  (only && !only.contains(pid)) ? 'not in the pilot list' : ''\n}\nMap slack = asMap(v('slack'))\nString conn = str(slack.connectionId)\n\n// what the notice says (legal-review-comment.tell-the-mentioned.r.what-the-notice-says): who, where, the words, a link to the cell\nString tableName = str(table.name) ?: 'a review table'\nString docName = str(row.documentName) ?: 'a document'\nString colName = str(col.name) ?: 'an answer'\n// no comment words in the message (dec.2026-11-30.a-mention-notice-holds-no-comment-words): who, where and a link only\nString snippet = ''\nString portal = str(st.portalBaseUrl).replaceAll('/+$', '')\nString link = portal ? portal + '/review-tables/' + enc(tableId) + '?row=' + enc(rowId) + '&col=' + enc(colId) + '&thread=' + enc(threadId) : ''\nString where = colName + ' · ' + docName + ' in ' + tableName\nString line = authorName + ' mentioned you in a ' + (replyId ? 'reply' : 'comment') + ' on ' + where\nList blocks = [[type: 'header', text: [type: 'plain_text', text: 'You were mentioned']],\n               [type: 'section', text: [type: 'mrkdwn', text: '*' + esc(authorName) + '* mentioned you in a ' + (replyId ? 'reply' : 'comment') + ' on *' + esc(where) + '*']]]\nif (snippet) blocks << [type: 'section', text: [type: 'mrkdwn', text: '> ' + esc(snippet)]]\nif (link) blocks << [type: 'actions', elements: [[type: 'button', text: [type: 'plain_text', text: 'Open in Clavia'], url: link, action_id: 'open_review_table', value: threadId]]]\ndef tb = { String t, Map extra -> [type: 'TextBlock', text: t, wrap: true] + extra }\nMap card = [type: 'AdaptiveCard', '$schema': 'http://adaptivecards.io/schemas/adaptive-card.json', version: '1.4',\n            body: [tb('You were mentioned', [weight: 'Bolder', size: 'Medium']), tb(line, [:])]]\nif (snippet) card.body << tb('“' + snippet + '”', [isSubtle: true])\nif (link) card.actions = [[type: 'Action.OpenUrl', title: 'Open in Clavia', url: link]]\nString blocksJson = groovy.json.JsonOutput.toJson(blocks), cardJson = groovy.json.JsonOutput.toJson(card)\nString text = line + (snippet ? ': “' + snippet + '”' : '')\n\nList plan = [], skipped = []\n// QA fence (audit 2026-12-04): only the QA test user hk3 (537565) is ever messaged; everyone else is skipped\nSet onlyTell = ['537565'] as Set\nfor (String pid in people) {\n  if (!(pid in onlyTell)) { skipped << [personId: pid, why: 'QA fence: only the test user is told']; continue }\n  Map p = byId[pid]\n  if (pid in already) { skipped << [personId: pid, why: 'told already']; continue }\n  if (p == null) { skipped << [personId: pid, why: 'not a user here']; continue }\n  if (str(p.side) != 'legal') { skipped << [personId: pid, why: 'not on the Legal team']; continue }\n  boolean access = pid == str(table.ownerId) || isOn(p.isLegalAdmin) || str(table.generalAccess) == 'everyone-in-legal' ||\n    shared.any { str(it.personId) == pid && str(it.role) in ['edit', 'review', 'view'] }\n  if (!access) { skipped << [personId: pid, why: 'cannot open the table']; continue }\n  String email = str(p.email)\n  if (!email) { skipped << [personId: pid, why: 'no email']; continue }\n  String slackWhy = fence(sl.mentionMessage, sl.notifyOnly, pid)\n  if (!slackWhy && !conn) slackWhy = str(slack.why) ?: 'Slack is not connected'\n  String teamsWhy = fence(teamsOr('mentionMessage'), teamsOr('notifyOnly'), pid)\n  String stateId = 'rtm_' + threadId + '_' + replyKey + '_' + pid\n  if (slackWhy && teamsWhy) { skipped << [personId: pid, why: slackWhy == teamsWhy ? slackWhy : 'Slack: ' + slackWhy + '; Teams: ' + teamsWhy]\n    plan << [personId: pid, name: str(p.name), email: email, slack: false, teams: false, overrides: [:], blocks: blocksJson, card: cardJson, text: text,\n             stateId: stateId, why: 'Slack: ' + slackWhy + '; Teams: ' + teamsWhy]\n    continue }\n  plan << [personId: pid, name: str(p.name), email: email, slack: !slackWhy, teams: !teamsWhy, overrides: slackWhy ? [:] : [slack: conn],\n           blocks: blocksJson, card: cardJson, text: text, stateId: stateId, why: '']\n}\nreturn done(skipped, plan, plan ? '' : 'nobody to tell')\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        tableId: t.tableId,
        rowId: t.rowId,
        columnId: t.columnId,
        threadId: t.threadId,
        replyId: t.replyId,
        authorId: t.authorId,
        snippet: t.snippet,
        people: namesAndEmailsLb,
        author: theSharerSName,
        slack: caseManagement,
        personIds: t.personIds.map((v) => v),
        tables: readTheTable.objects.map((v) => v),
        rows: readTheRow.objects.map((v) => v),
        cols: readTheColumn.objects.map((v) => v),
        settings: readTheSettingsThe.objects.map((v) => v),
        prior: readTheSettingsThe2.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Start the thread
    for (const startTheThread of each(whoIsToldAnd.result.plan, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 1,
    })) {
      // Condition
      if (and(
        eq(startTheThread[0].slack, "true"),
      )) {
        // Case management
        caseManagement2 = op("callables", "callables_call_automation", {
          automationId: "6b0a536fe196b549ae8853ec",
          runtimeConnections: startTheThread[0].overrides,
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            blocks: startTheThread[0].blocks,
            email: startTheThread[0].email,
            text: startTheThread[0].text,
          },
          executeOnSameVM: false,
        }, { retryConfig: {
          enabled: false,
        }, circuitBreakerConfig: {
          enabled: false,
        }, telemetryConfig: {
          enableTelemetry: false,
        }, rateLimitConfig: {
          enabled: false,
        }, timeoutConfig: {
          enabled: false,
        }, disableLogging: false, businessHoursConfig: {
          enabled: false,
        }, logConfig: {
          enabled: false,
        }, hookConfig: {
          enabled: false,
        }, bulkheadConfig: {
          enabled: false,
        } });
      }
      // Condition
      if (and(
        eq(startTheThread[0].teams, "true"),
      )) {
        // Case management
        caseManagement3 = op("callables", "callables_call_automation", {
          automationId: "6b0f1a2c3953bdcdd97a554f",
          runtimeConnections: {},
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            email: startTheThread[0].email,
            card: startTheThread[0].card,
            text: startTheThread[0].text,
          },
          executeOnSameVM: false,
        }, { retryConfig: {
          enabled: false,
        }, circuitBreakerConfig: {
          enabled: false,
        }, telemetryConfig: {
          enableTelemetry: false,
        }, rateLimitConfig: {
          enabled: false,
        }, timeoutConfig: {
          enabled: false,
        }, disableLogging: false, businessHoursConfig: {
          enabled: false,
        }, logConfig: {
          enabled: false,
        }, hookConfig: {
          enabled: false,
        }, bulkheadConfig: {
          enabled: false,
        } });
      }
      // Code by UnifyApps
      const codeByUnifyapps = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
          required: [],
          properties: {
            sent: {
              type: "boolean",
              title: "sent",
            },
            why: {
              type: "string",
              title: "why",
            },
            personId: {
              type: "string",
              title: "personId",
            },
            email: {
              type: "string",
              title: "email",
            },
            name: {
              type: "string",
              title: "name",
            },
            at: {
              type: "integer",
              title: "at",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: false,
          required: [],
          properties: {
            item: {
              type: "object",
              title: "item",
            },
            dm: {
              type: "object",
              title: "dm",
            },
            tdm: {
              type: "object",
              title: "tdm",
            },
          },
        },
        code: "\n// one person: did the message go, and on which channel; the row legal_notification_state keeps\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> String s = x == null ? '' : x.toString().trim(); (s == 'null' || s.startsWith('{' + '{')) ? '' : s }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\nMap item = asMap(v('item'))\ndef told = { String name, Object res, boolean tried ->\n  if (!tried) return null\n  Map r = asMap(res)\n  if (!r) return [name: name, ok: false, why: 'no answer from the ' + name + ' step']\n  boolean ok = isOn(r.ok), notFound = isOn(r.notFound)\n  [name: name, ok: ok, why: ok ? 'sent' : (notFound ? 'not found in ' + (name == 'teams' ? 'Teams' : 'Slack') : (str(r.error) ?: 'not sent'))]\n}\nList tried = [told('slack', v('dm'), isOn(item.slack)), told('teams', v('tdm'), isOn(item.teams))].findAll { it != null }\nString why\nif (!tried) why = str(item.why) ?: 'not sent'\nelse if (tried.size() == 1) why = tried[0].why\nelse why = tried.collect { (it.name == 'teams' ? 'Teams: ' : 'Slack: ') + it.why }.join('; ')\nboolean sent = tried.any { it.ok }\n// a row that says sent (on any channel) is what stops a rerun telling them again\nreturn [sent: sent, why: (sent && !why.startsWith('sent') ? 'sent; ' + why : why), personId: str(item.personId), email: str(item.email),\n        name: str(item.name), at: System.currentTimeMillis()]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          item: startTheThread[0],
          dm: caseManagement2,
          tdm: caseManagement3,
        },
      }, { retryConfig: {
        enabled: false,
      }, circuitBreakerConfig: {
        enabled: false,
      }, telemetryConfig: {
        enableTelemetry: false,
      }, rateLimitConfig: {
        enabled: false,
      }, timeoutConfig: {
        enabled: false,
      }, disableLogging: false, businessHoursConfig: {
        enabled: false,
      }, logConfig: {
        enabled: false,
      }, hookConfig: {
        enabled: false,
      }, bulkheadConfig: {
        enabled: false,
      } });
      // Storage
      op("storage_by_unifyapps", "storage_by_unifyapps_upsert_record", {
        writeThroughSessionVariables: false,
        object_type: "legal_notification_state",
        skipIfBlank: false,
        updateFields: [
          {
            actionType: "SET",
            fieldName: "properties.kind",
            setValue: "rt-mention",
          },
          {
            actionType: "SET",
            fieldName: "properties.requestId",
            setValue: t.threadId,
          },
          {
            actionType: "SET",
            fieldName: "properties.name",
            setValue: whoIsToldAnd.result.replyKey,
          },
          {
            actionType: "SET",
            fieldName: "properties.assignee",
            setValue: codeByUnifyapps.result.personId,
          },
          {
            actionType: "SET",
            fieldName: "properties.email",
            setValue: codeByUnifyapps.result.email,
          },
          {
            actionType: "SET",
            fieldName: "properties.userId",
            setValue: t.authorId,
          },
          {
            actionType: "SET",
            fieldName: "properties.why",
            setValue: codeByUnifyapps.result.why,
          },
          {
            actionType: "SET",
            fieldName: "properties.at",
            setValue: codeByUnifyapps.result.at,
          },
        ],
        id: startTheThread[0].stateId,
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { retryConfig: {
        enabled: false,
      }, circuitBreakerConfig: {
        enabled: false,
      }, telemetryConfig: {
        enableTelemetry: false,
      }, rateLimitConfig: {
        enabled: false,
      }, timeoutConfig: {
        enabled: false,
      }, disableLogging: false, businessHoursConfig: {
        enabled: false,
      }, logConfig: {
        enabled: false,
      }, hookConfig: {
        enabled: false,
      }, bulkheadConfig: {
        enabled: false,
      } });
    }
    // Read the settings (the portal's address for the link)
    const readTheSettingsThe3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_kind", "rt-mention"),
        eq("properties_requestId", `=IF(ISBLANK(${t.threadId}), "-", ${t.threadId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_notification_state",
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
    // Who is told, and what each notice holds
    const whoIsToldAnd2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          success: {
            type: "boolean",
            title: "success",
          },
          sent: {
            type: "boolean",
            title: "sent",
          },
          told: {
            type: "array",
            title: "told",
            items: {
              type: "string",
            },
          },
          skipped: {
            type: "array",
            title: "skipped",
            items: {
              type: "object",
            },
          },
          message: {
            type: "string",
            title: "message",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          plan: {
            type: "object",
            title: "plan",
          },
          after: {
            type: "array",
            title: "after",
            items: {
              type: "object",
            },
          },
        },
      },
      code: "\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> String s = x == null ? '' : x.toString().trim(); (s == 'null' || s.startsWith('{' + '{')) ? '' : s }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\nMap plan = asMap(v('plan'))\nif (plan.ok == false) return [success: false, sent: false, told: [], skipped: [], message: str(plan.why)]\nString replyKey = str(plan.replyKey)\nList planned = asList(plan.plan).collect { asMap(it) }\nList rows = recsOf(v('after')).findAll { str(it.name) == replyKey }\nList told = [], skipped = asList(plan.skipped).collect { asMap(it) }\nfor (Map p in planned) {\n  Map r = rows.find { str(it.assignee) == str(p.personId) }\n  String why = str(r?.why)\n  if (why.startsWith('sent')) told << str(p.personId)\n  else skipped << [personId: str(p.personId), why: why ?: 'not sent']\n}\nString msg = told ? (told.size() + (told.size() == 1 ? ' person was told.' : ' people were told.')) : (str(plan.why) ?: 'Nobody was told.')\nreturn [success: true, sent: !told.isEmpty(), told: told, skipped: skipped, message: msg]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        plan: whoIsToldAnd.result,
        after: readTheSettingsThe3.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: whoIsToldAnd2.result.success,
      sent: whoIsToldAnd2.result.sent,
      message: whoIsToldAnd2.result.message,
      told: whoIsToldAnd2.result.told.map((v) => v),
      skipped: whoIsToldAnd2.result.skipped.map((v) => ({
        personId: v.personId,
        why: v.why,
      })),
    };
  },
);
