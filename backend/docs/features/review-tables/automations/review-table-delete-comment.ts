import { automation, callable, op, RUN, TRIGGER, and, breakIf, each, eq, range } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Delete Comment",
    description: "Review Tables: deletes a comment (legal-review-comment.delete): its author, or the owner or a Legal Admin on any comment, not while archived. The first comment takes its whole thread (deleted, hidden at once; guarded so two at once delete it once; an open thread leaves row.cm.<col>); a reply goes alone. History deleted-a-comment; 10 s Undo token (LB | Review Table Undo puts it back); after the Undo time LB | Review Table Comment Erase erases it for good. Live event.",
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
          undoToken: {
            type: "string",
          },
          undoRef: {
            type: "string",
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
          threadId: {
            type: "string",
          },
          replyId: {
            type: "string",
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
    // Read the thread
    const readTheThread = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the delete
    const checkTheDelete = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          whole: {
            type: "boolean",
          },
          replyFields: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          replyPatch: {
            type: "object",
            additionalProperties: true,
          },
          rv: {
            type: "number",
          },
          initUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          guardFields: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cmUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          events: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          undos: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          undoToken: {
            type: "string",
          },
          undoRef: {
            type: "string",
          },
          rows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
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
          threadId: {
            type: "string",
          },
          replyId: {
            type: "string",
          },
          threads: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- a review-table thread is a legal_comment row (dec.2026-12-04.review-table-threads-are-legal-comment-rows): the code below\n// works in its own words (answerKey, words, state, deleted, madeOn, author id); these lines turn a legal_comment row into them on\n// the way in, and turn the writes back into legal_comment's own fields (text, status, removed, at, editedAt, author {userId},\n// mentions [{userId}], replies [{id, author {userId}, text, at, edited}]) on the way out ----\ndef lcM = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef lcS = { Object x -> x == null ? '' : x.toString().trim() }\ndef lcL = { Object x ->\n  if (x instanceof String && x.trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.trim()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : [] }\ndef lcN = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(lcS(x)) } catch (Exception e) { return 0L } }\ndef lcOn = { Object x -> x == true || lcS(x) == 'true' }\ndef lcUid = { Object a -> a instanceof Map ? lcS(((Map) a).userId) : lcS(a) }\ndef lcMentIn = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [personId: lcS(((Map) q).userId ?: ((Map) q).personId)] : [personId: lcS(q)] } }\ndef lcMentOut = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [userId: lcS(((Map) q).personId ?: ((Map) q).userId)] : [userId: lcS(q)] }.findAll { it.userId } }\ndef lcReplyIn = { Object o -> Map r = lcM(o); Map x = new LinkedHashMap(r)\n  x.author = lcUid(r.author); x.words = (r.text != null ? r.text : (r.words ?: '')).toString(); x.madeOn = lcN(r.at != null ? r.at : r.madeOn)\n  x.mentions = lcMentIn(r.mentions); x.deleted = lcOn(r.removed) || lcOn(r.deleted); x.edited = lcOn(r.edited); x }\ndef lcReplyOut = { Object o -> Map r = lcM(o)\n  Map x = [id: lcS(r.id), author: [userId: lcUid(r.author)], text: (r.words != null ? r.words : (r.text ?: '')).toString(), at: lcN(r.madeOn != null ? r.madeOn : r.at), edited: lcOn(r.edited)]\n  List ms = lcMentOut(r.mentions); if (ms) x.mentions = ms\n  if (lcOn(r.deleted) || lcOn(r.removed)) x.removed = true\n  x }\ndef lcPropsIn = { Map p -> Map x = new LinkedHashMap(p)\n  if (p.containsKey('reviewAnswerKey')) x.answerKey = lcS(p.reviewAnswerKey)\n  if (p.containsKey('reviewTableId')) x.tableId = lcS(p.reviewTableId)\n  if (p.containsKey('reviewRowId')) x.rowId = lcS(p.reviewRowId)\n  if (p.containsKey('reviewColumnId')) x.columnId = lcS(p.reviewColumnId)\n  if (p.containsKey('author')) x.author = lcUid(p.author)\n  if (p.containsKey('text')) x.words = p.text == null ? '' : p.text.toString()\n  if (p.containsKey('mentions')) x.mentions = lcMentIn(p.mentions)\n  if (p.containsKey('replies')) x.replies = lcL(p.replies).collect { lcReplyIn(it) }\n  x.edited = lcN(p.editedAt) > 0L\n  x.deleted = lcOn(p.removed)\n  if (p.containsKey('at')) x.madeOn = lcN(p.at)\n  if (p.containsKey('status')) x.state = lcS(p.status) == 'resolved' ? 'resolved' : 'open'\n  x }\ndef lcRecIn = { Object o -> if (!(o instanceof Map)) return o; Map r = (Map) o\n  if (r.properties instanceof Map) { Map c = new LinkedHashMap(r); c.properties = lcPropsIn((Map) r.properties); return c }\n  r }\ndef lcIn = { Object o ->\n  if (o instanceof String && o.trim().startsWith('[')) o = lcL(o)\n  if (o instanceof Collection) return ((Collection) o).collect { lcRecIn(it) }\n  if (o instanceof Map && ((Map) o).objects instanceof Collection) { Map c = new LinkedHashMap((Map) o); c.objects = ((Collection) c.objects).collect { lcRecIn(it) }; return c }\n  lcRecIn(o) }\nMap lcRen = [answerKey: 'reviewAnswerKey', tableId: 'reviewTableId', rowId: 'reviewRowId', columnId: 'reviewColumnId', words: 'text', deleted: 'removed', madeOn: 'at', state: 'status']\ndef lcF = { Object f0 -> Map f = lcM(f0); String n = lcS(f.fieldName)\n  if (!n.startsWith('properties.')) return [f]\n  String k = n.substring(11); String act = lcS(f.actionType); Object val = f.setValue\n  if (act == 'UNSET') return [k == 'edited' ? f + [fieldName: 'properties.editedAt'] : (lcRen[k] ? f + [fieldName: 'properties.' + lcRen[k]] : f)]\n  if (k == 'author') return [f + [setValue: [userId: lcUid(val)]]]\n  if (k == 'mentions') return [f + [setValue: lcMentOut(val)]]\n  if (k == 'replies') return [f + [setValue: act == 'SET' ? lcL(val).collect { lcReplyOut(it) } : lcReplyOut(val)]]\n  if (k == 'edited') return lcOn(val) ? [[fieldName: 'properties.editedAt', actionType: 'SET', setValue: System.currentTimeMillis()]] : []\n  if (k == 'state') return [f + [fieldName: 'properties.status']]\n  if (lcRen[k]) return [f + [fieldName: 'properties.' + lcRen[k]]]\n  [f] }\ndef lcFs = { Object l -> lcL(l).collectMany { lcF(it) } }\ndef lcUps = { Object l -> lcL(l).collect { Object u -> Map m = lcM(u); m + [updateFields: lcFs(m.updateFields)] } }\ndef lcOut = { Object r0, List upKeys, List fieldKeys -> if (!(r0 instanceof Map)) return r0; Map r = new LinkedHashMap((Map) r0)\n  upKeys.each { String k -> if (r.containsKey(k)) r[k] = lcUps(r[k]) }\n  fieldKeys.each { String k -> if (r.containsKey(k)) r[k] = lcFs(r[k]) }\n  r }\nif (binding.hasVariable('threads')) binding.setVariable('threads', lcIn(binding.getVariable('threads')))\n// ---- end of the legal_comment part ----\ndef lcMain = {\n// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- @mentions of a comment (legal-review-comment.add.r.a-non-legal-person-cant-be-mentioned,\n// r.mentioning-someone-without-access-asks-and-shares-with-view, r.a-mentioned-person-may-read-the-thread) ----\n// `people` is LB | Review Table People's answer for the ids mentioned: {success, people: [{id, name, side, isLegalAdmin}]}.\n// Only Legal people, and only people who can open the table: the share ask (owner, Edit, Legal Admins) shares first.\ndef mentionIds = { Object o -> idsIn(o).take(51) }\ndef checkMentions = { List ids ->\n  if (!ids) return null\n  if (ids.size() > 50) return fail('TOO_MANY', 'A comment can mention at most 50 people.')\n  Map pres = asMap(v('people'))\n  if (!isOn(pres.success)) return fail('FAILED', 'Could not check the people this comment mentions. Try again.')\n  List known = asList(pres.people).collect { asMap(it) }\n  List shared = asList(table.people).collect { asMap(it) }\n  for (String pid in ids) {\n    Map p = known.find { str(it.id) == pid }\n    if (p == null) return fail('BAD_INPUT', 'Someone this comment mentions is not a user here.')\n    String nm = str(p.name) ?: 'This person'\n    if (str(p.side) != 'legal') return fail('BAD_INPUT', nm + ' isn’t on the Legal team, so they can’t be added.')\n    boolean access = pid == str(table.ownerId) || isOn(p.isLegalAdmin) || str(table.generalAccess) == 'everyone-in-legal' ||\n      shared.any { str(it.personId) == pid && str(it.role) in ['edit', 'review', 'view'] }\n    if (!access) return fail('NOT_ALLOWED', mayChange ? 'Share the table with ' + nm + ' first, then mention them.' : nm + ' can’t open this table, so they can’t be mentioned.')\n  }\n  return null\n}\ndef mentionList = { List ids -> ids.collect { [personId: it] } }\ndef mentionIdsOf = { Object o -> asList(o).collect { Object x -> x instanceof Map ? str(((Map) x).personId) : str(x) }.findAll { it } }\n// who a mention notice would go to: each person once, never the author (tell-the-mentioned.r.the-author-is-not-told).\n// Nothing is sent: tell-the-mentioned is blocked on the notice's words and the app's bell (asked in the report).\ndef noticeTo = { List ids, String author, List before -> ids.unique().findAll { it != author && !(it in before) } }\n// a comment as the browser reads it (contract CommentThread): deleted replies left out\ndef replyOut = { Object o -> Map r = asMap(o); Map x = [id: str(r.id), author: str(r.author), words: (r.words ?: '').toString(), madeOn: numOr(r.madeOn, 0L)]\n  List ms = mentionIdsOf(r.mentions); if (ms) x.mentions = ms; if (isOn(r.edited)) x.edited = true; x }\ndef threadOut = { Map th, List reps ->\n  Map o = [id: str(th.id), author: str(th.author), words: (th.words ?: '').toString(), madeOn: numOr(th.madeOn, 0L), state: str(th.state) ?: 'open',\n           replies: reps.findAll { !isOn(asMap(it).deleted) }.collect { replyOut(it) }]\n  if (isOn(th.flagReason)) o.flagReason = true\n  if (isOn(th.edited)) o.edited = true\n  List ms = mentionIdsOf(th.mentions); if (ms) o.mentions = ms\n  o\n}\n// ---- end of mentions part ----\n\n// ---- LB | Review Table Delete Comment (legal-review-comment.delete) ----\nif (who) return who\nString threadId = str(v('threadId')), replyId = str(v('replyId'))\nif (!threadId) return fail('BAD_INPUT', 'Say which comment.')\nMap th = recsOf(v('threads')).find { it.id == threadId }\nif (th == null || isOn(th.deleted) || str(th.tableId) != str(table.id)) return fail('NOT_FOUND', 'This comment was deleted already.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nList reps = asList(th.replies)\nMap target = replyId ? reps.collect { asMap(it) }.find { str(it.id) == replyId && !isOn(it.deleted) } : th\nif (target == null) return fail('NOT_FOUND', 'This comment was deleted already.')\n// delete.r.who-deletes: the author deletes their own; the owner and Legal Admins delete any\nif (!mayComment || !(str(target.author) == me || full)) return fail('NOT_ALLOWED', 'Only the person who wrote it, the owner and Legal Admins can delete a comment.')\nString key = str(th.answerKey), rowId = str(th.rowId), colId = str(th.columnId)\nString token = uuid('u_')\nList cmUp = [], rowCm = []\nMap undoP\nboolean whole = !replyId\nList comFields\nMap replyPatch = [:]\nlong rv0 = th.rv instanceof Number ? ((Number) th.rv).longValue() : 0L\nboolean legacy = !(th.rv instanceof Number)\nif (whole) {\n  // delete.r.asks-first-and-the-thread-goes-with-it, r.a-first-comment-with-no-replies: the whole thread goes, hidden\n  // at once and erased after the 10 s Undo (LB | Review Table Comment Erase); an open thread leaves the cell's count\n  comFields = [setF('deleted', true)]\n  if (str(th.state) != 'resolved') {\n    cmUp = [[id: rowId, updateFields: [[fieldName: 'properties.cm.' + colId, actionType: 'DECREMENT', setValue: 1]]]]\n    rowCm = [[id: rowId, col: colId, delta: 1]]\n  }\n  undoP = [commentSets: [[id: threadId, fields: [deleted: false]]], rowCm: rowCm]\n} else {\n  // a reply alone: held in its own entry of the replies until the Undo time passes\n  List newReps = reps.collect { Object o -> Map r = asMap(o); str(r.id) == replyId ? r + [deleted: true] : r }\n  comFields = [setF('replies', newReps), setF('rv', rv0 + 1)]\n  replyPatch = [deleted: true]\n  undoP = [commentSets: [[id: threadId, fields: [replies: reps]]]]\n}\n// delete.r.undo-brings-it-back: LB | Review Table Undo puts back what this kept\nList undos = [undoRec(token, 'delete-comment', undoP + [threadId: threadId, replyId: replyId, liveKind: 'comments', rows: [rowId], cols: [colId]])]\nreturn [ok: true, whole: whole, replyFields: whole ? [] : comFields, replyPatch: replyPatch, rv: rv0,\n        initUpserts: !whole && legacy ? [[id: threadId, updateFields: [setF('rv', 0)]]] : [], guardFields: whole ? comFields : [],\n        cmUpserts: cmUp, events: [ev(key, 'deleted-a-comment', [threadId: threadId] + (replyId ? [replyId: replyId] : [:]))],\n        undos: undos, undoToken: token, undoRef: token, message: 'Comment deleted', rows: [rowId], cols: [colId]]\n\n}\nObject lcRet = lcMain()\nif (binding.hasVariable('result')) binding.setVariable('result', lcOut(binding.getVariable('result'), ['initUpserts'], ['guardFields']))\nreturn lcOut(lcRet, ['initUpserts'], ['guardFields'])\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        threadId: t.threadId,
        replyId: t.replyId,
        threads: readTheThread.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheDelete.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheDelete.result.reason,
        message: checkTheDelete.result.message,
      };
    }
    // Condition
    if (and(
      eq(checkTheDelete.result.whole, true),
    )) {
      // Hide the thread, only if nobody deleted it since the read
      const hideTheThreadOnly = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        numberOfRecordsToUpdate: "SINGLE",
        triggerInputCondition: and(
          eq("id", t.threadId),
          eq("properties_removed", false),
        ),
        object_type: "legal_comment",
        skipIfBlank: false,
        skipVersionCapture: false,
        updateFields: checkTheDelete.result.guardFields.map((v) => ({
          fieldName: v.fieldName,
          actionType: v.actionType,
          setValue: v.setValue,
        })),
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(hideTheThreadOnly.result, false),
      )) {
        // Callable
        return {
          success: false,
          reason: "NOT_FOUND",
          message: "This comment was deleted already.",
        };
      }
    }
    // Give an old thread its reply counter
    for (const giveAnOldThread of each(checkTheDelete.result.initUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_comment",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: giveAnOldThread.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // Condition
    if (and(
      eq(checkTheDelete.result.whole, false),
    )) {
      // Save the replies: guarded on the thread's rv; each try reads the thread and applies the change to what is there
      const saveTheRepliesGuarded = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
        done: false,
        gone: false,
      }, { disableLogging: false });
      // Loop
      for (const loop of range({
        start: 0,
        limit: 3,
        step: 1,
        captureIterations: true,
      })) {
        // Break
        breakIf(and(
          eq(saveTheRepliesGuarded.done, true),
        ));
        // Break
        breakIf(and(
          eq(saveTheRepliesGuarded.gone, true),
        ));
        // Read the thread as it is now
        const readTheThreadAs = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("id", t.threadId),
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
          includeTotalCount: false,
        }, { disableLogging: false });
        // Apply the change to what is there now
        const applyTheChangeTo = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            additionalProperties: true,
            properties: {
              gone: {
                type: "boolean",
              },
              rv: {
                type: "number",
              },
              fields: {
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
              v_threads: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              v_threadId: {
                type: "string",
              },
              v_replyId: {
                type: "string",
              },
              v_patch: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
          code: "// ---- a review-table thread is a legal_comment row (dec.2026-12-04.review-table-threads-are-legal-comment-rows): the code below\n// works in its own words (answerKey, words, state, deleted, madeOn, author id); these lines turn a legal_comment row into them on\n// the way in, and turn the writes back into legal_comment's own fields (text, status, removed, at, editedAt, author {userId},\n// mentions [{userId}], replies [{id, author {userId}, text, at, edited}]) on the way out ----\ndef lcM = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef lcS = { Object x -> x == null ? '' : x.toString().trim() }\ndef lcL = { Object x ->\n  if (x instanceof String && x.trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.trim()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : [] }\ndef lcN = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(lcS(x)) } catch (Exception e) { return 0L } }\ndef lcOn = { Object x -> x == true || lcS(x) == 'true' }\ndef lcUid = { Object a -> a instanceof Map ? lcS(((Map) a).userId) : lcS(a) }\ndef lcMentIn = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [personId: lcS(((Map) q).userId ?: ((Map) q).personId)] : [personId: lcS(q)] } }\ndef lcMentOut = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [userId: lcS(((Map) q).personId ?: ((Map) q).userId)] : [userId: lcS(q)] }.findAll { it.userId } }\ndef lcReplyIn = { Object o -> Map r = lcM(o); Map x = new LinkedHashMap(r)\n  x.author = lcUid(r.author); x.words = (r.text != null ? r.text : (r.words ?: '')).toString(); x.madeOn = lcN(r.at != null ? r.at : r.madeOn)\n  x.mentions = lcMentIn(r.mentions); x.deleted = lcOn(r.removed) || lcOn(r.deleted); x.edited = lcOn(r.edited); x }\ndef lcReplyOut = { Object o -> Map r = lcM(o)\n  Map x = [id: lcS(r.id), author: [userId: lcUid(r.author)], text: (r.words != null ? r.words : (r.text ?: '')).toString(), at: lcN(r.madeOn != null ? r.madeOn : r.at), edited: lcOn(r.edited)]\n  List ms = lcMentOut(r.mentions); if (ms) x.mentions = ms\n  if (lcOn(r.deleted) || lcOn(r.removed)) x.removed = true\n  x }\ndef lcPropsIn = { Map p -> Map x = new LinkedHashMap(p)\n  if (p.containsKey('reviewAnswerKey')) x.answerKey = lcS(p.reviewAnswerKey)\n  if (p.containsKey('reviewTableId')) x.tableId = lcS(p.reviewTableId)\n  if (p.containsKey('reviewRowId')) x.rowId = lcS(p.reviewRowId)\n  if (p.containsKey('reviewColumnId')) x.columnId = lcS(p.reviewColumnId)\n  if (p.containsKey('author')) x.author = lcUid(p.author)\n  if (p.containsKey('text')) x.words = p.text == null ? '' : p.text.toString()\n  if (p.containsKey('mentions')) x.mentions = lcMentIn(p.mentions)\n  if (p.containsKey('replies')) x.replies = lcL(p.replies).collect { lcReplyIn(it) }\n  x.edited = lcN(p.editedAt) > 0L\n  x.deleted = lcOn(p.removed)\n  if (p.containsKey('at')) x.madeOn = lcN(p.at)\n  if (p.containsKey('status')) x.state = lcS(p.status) == 'resolved' ? 'resolved' : 'open'\n  x }\ndef lcRecIn = { Object o -> if (!(o instanceof Map)) return o; Map r = (Map) o\n  if (r.properties instanceof Map) { Map c = new LinkedHashMap(r); c.properties = lcPropsIn((Map) r.properties); return c }\n  r }\ndef lcIn = { Object o ->\n  if (o instanceof String && o.trim().startsWith('[')) o = lcL(o)\n  if (o instanceof Collection) return ((Collection) o).collect { lcRecIn(it) }\n  if (o instanceof Map && ((Map) o).objects instanceof Collection) { Map c = new LinkedHashMap((Map) o); c.objects = ((Collection) c.objects).collect { lcRecIn(it) }; return c }\n  lcRecIn(o) }\nMap lcRen = [answerKey: 'reviewAnswerKey', tableId: 'reviewTableId', rowId: 'reviewRowId', columnId: 'reviewColumnId', words: 'text', deleted: 'removed', madeOn: 'at', state: 'status']\ndef lcF = { Object f0 -> Map f = lcM(f0); String n = lcS(f.fieldName)\n  if (!n.startsWith('properties.')) return [f]\n  String k = n.substring(11); String act = lcS(f.actionType); Object val = f.setValue\n  if (act == 'UNSET') return [k == 'edited' ? f + [fieldName: 'properties.editedAt'] : (lcRen[k] ? f + [fieldName: 'properties.' + lcRen[k]] : f)]\n  if (k == 'author') return [f + [setValue: [userId: lcUid(val)]]]\n  if (k == 'mentions') return [f + [setValue: lcMentOut(val)]]\n  if (k == 'replies') return [f + [setValue: act == 'SET' ? lcL(val).collect { lcReplyOut(it) } : lcReplyOut(val)]]\n  if (k == 'edited') return lcOn(val) ? [[fieldName: 'properties.editedAt', actionType: 'SET', setValue: System.currentTimeMillis()]] : []\n  if (k == 'state') return [f + [fieldName: 'properties.status']]\n  if (lcRen[k]) return [f + [fieldName: 'properties.' + lcRen[k]]]\n  [f] }\ndef lcFs = { Object l -> lcL(l).collectMany { lcF(it) } }\ndef lcUps = { Object l -> lcL(l).collect { Object u -> Map m = lcM(u); m + [updateFields: lcFs(m.updateFields)] } }\ndef lcOut = { Object r0, List upKeys, List fieldKeys -> if (!(r0 instanceof Map)) return r0; Map r = new LinkedHashMap((Map) r0)\n  upKeys.each { String k -> if (r.containsKey(k)) r[k] = lcUps(r[k]) }\n  fieldKeys.each { String k -> if (r.containsKey(k)) r[k] = lcFs(r[k]) }\n  r }\nif (binding.hasVariable('v_threads')) binding.setVariable('v_threads', lcIn(binding.getVariable('v_threads')))\n// ---- end of the legal_comment part ----\ndef lcMain = {\n// ---- read the thread again and apply the same reply change (guarded save retry, design doc 2.3) ----\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef on = { Object x -> x == true || str(x) == 'true' }\ndef lst = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nMap th = lst(v_threads).collect { m(it) }.find { str(it.id) == str(v_threadId) }\nMap tp = m(th?.properties)\nMap patch = m(v_patch)\nList reps = lst(tp.replies)\nboolean found = th != null && !on(tp.deleted) && reps.any { str(m(it).id) == str(v_replyId) && !on(m(it).deleted) }\nList newReps = reps.collect { Object o -> Map r = m(o); str(r.id) == str(v_replyId) ? r + patch : r }\nlong rv = tp.rv instanceof Number ? ((Number) tp.rv).longValue() : 0L\nresult = [gone: !found, rv: rv, fields: [[fieldName: 'properties.replies', actionType: 'SET', setValue: newReps],\n                                         [fieldName: 'properties.rv', actionType: 'SET', setValue: rv + 1]]]\n\n}\nObject lcRet = lcMain()\nif (binding.hasVariable('result')) binding.setVariable('result', lcOut(binding.getVariable('result'), [], ['fields']))\nreturn lcOut(lcRet, [], ['fields'])\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            v_threads: readTheThreadAs.objects.map((v) => v),
            v_threadId: t.threadId,
            v_replyId: t.replyId,
            v_patch: checkTheDelete.result.replyPatch,
          },
        }, { disableLogging: false });
        // Write only if nobody changed the replies since that read
        const writeOnlyIfNobody = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "SINGLE",
          triggerInputCondition: and(
            eq("id", t.threadId),
            eq("properties_rv", applyTheChangeTo.result.rv),
          ),
          object_type: "legal_comment",
          skipIfBlank: false,
          skipVersionCapture: false,
          updateFields: applyTheChangeTo.result.fields.map((v) => ({
            fieldName: v.fieldName,
            actionType: v.actionType,
            setValue: v.setValue,
          })),
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { disableLogging: false });
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: saveTheRepliesGuarded.done,
              value: writeOnlyIfNobody.result,
            },
            {
              source: saveTheRepliesGuarded.gone,
              value: applyTheChangeTo.result.gone,
            },
          ],
        }, { disableLogging: false });
      }
      // Condition
      if (and(
        eq(saveTheRepliesGuarded.gone, true),
      )) {
        // Callable
        return {
          success: false,
          reason: "NOT_FOUND",
          message: "This comment was deleted.",
        };
      }
      // Condition
      if (and(
        eq(saveTheRepliesGuarded.done, false),
      )) {
        // Callable
        return {
          success: false,
          reason: "CONFLICT",
          message: "Someone changed this thread just now. Look at it again and delete.",
        };
      }
    }
    // Open count on the cell (row.cm path)
    for (const openCountOnThe of each(checkTheDelete.result.cmUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: openCountOnThe.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // History: deleted a comment
    for (const historyDeletedAComment of each(checkTheDelete.result.events, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 500,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: historyDeletedAComment,
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
    // Keep what Undo needs (10 s)
    for (const keepWhatUndoNeed of each(checkTheDelete.result.undos, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: keepWhatUndoNeed.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // Last updated
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_table",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: [
        {
          id: t.tableId,
          updateFields: [
            {
              fieldName: "properties.lastUpdated",
              actionType: "SET",
              setValue: RUN.currentTime,
            },
          ],
        },
      ],
      unsetIfNull: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Tell open tables (live event)
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          rows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
            type: "array",
            items: {
              type: "string",
            },
          },
          kind: {
            type: "string",
          },
        },
        required: [],
      },
      topicName: `legal_review_table_${t.tableId}`,
      applicationId: "app-7d0745e1e831",
      parameters: {
        tableId: t.tableId,
        rows: checkTheDelete.result.rows.map((v) => v),
        cols: checkTheDelete.result.cols.map((v) => v),
        kind: "comments",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // After the Undo time, erase it for good (in the background)
    op("callables", "callables_call_automation", {
      automationId: "6b11a0ab52d0f03f2988ad1a",
      distributeLoad: false,
      inheritParentRuntimeConnections: false,
      synchronous: false,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        undoRef: checkTheDelete.result.undoRef,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      undoToken: checkTheDelete.result.undoRef,
      undoRef: checkTheDelete.result.undoRef,
      message: checkTheDelete.result.message,
    };
  },
);
