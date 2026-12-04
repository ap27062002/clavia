import { automation, callable, op, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Comment Erase (internal)",
    description: "Review Tables, background: after a comment's delete and its 10 s Undo (legal-review-comment.delete.r.undo-brings-it-back), erases it for good: the whole thread record for a first comment, or the reply's entry for a reply. Does nothing when the delete was undone. Called without waiting by LB | Review Table Delete Comment.",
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
          erased: {
            type: "boolean",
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
          undoRef: {
            type: "string",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Wait out the Undo time (10 s and the 2 s an Undo may take to arrive)
    op("delay", "delay_for", {
      duration: 13,
      unit: "SECONDS",
    }, { disableLogging: false });
    // Read the undo record
    const readTheUndoRecord = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.undoRef}), "-", ${t.undoRef})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_event",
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
        eq("id", `=IF(ISBLANK(${readTheUndoRecord.objects[0].properties.detail.threadId}), "-", ${readTheUndoRecord.objects[0].properties.detail.threadId})`),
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
    // Was it undone? What goes?
    const wasItUndoneWhat = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          whole: {
            type: "boolean",
          },
          reply: {
            type: "boolean",
          },
          threadId: {
            type: "string",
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
          v_undos: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_threads: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_token: {
            type: "string",
          },
          v_tableId: {
            type: "string",
          },
        },
      },
      code: "// ---- a review-table thread is a legal_comment row (dec.2026-12-04.review-table-threads-are-legal-comment-rows): the code below\n// works in its own words (answerKey, words, state, deleted, madeOn, author id); these lines turn a legal_comment row into them on\n// the way in, and turn the writes back into legal_comment's own fields (text, status, removed, at, editedAt, author {userId},\n// mentions [{userId}], replies [{id, author {userId}, text, at, edited}]) on the way out ----\ndef lcM = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef lcS = { Object x -> x == null ? '' : x.toString().trim() }\ndef lcL = { Object x ->\n  if (x instanceof String && x.trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.trim()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : [] }\ndef lcN = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(lcS(x)) } catch (Exception e) { return 0L } }\ndef lcOn = { Object x -> x == true || lcS(x) == 'true' }\ndef lcUid = { Object a -> a instanceof Map ? lcS(((Map) a).userId) : lcS(a) }\ndef lcMentIn = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [personId: lcS(((Map) q).userId ?: ((Map) q).personId)] : [personId: lcS(q)] } }\ndef lcMentOut = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [userId: lcS(((Map) q).personId ?: ((Map) q).userId)] : [userId: lcS(q)] }.findAll { it.userId } }\ndef lcReplyIn = { Object o -> Map r = lcM(o); Map x = new LinkedHashMap(r)\n  x.author = lcUid(r.author); x.words = (r.text != null ? r.text : (r.words ?: '')).toString(); x.madeOn = lcN(r.at != null ? r.at : r.madeOn)\n  x.mentions = lcMentIn(r.mentions); x.deleted = lcOn(r.removed) || lcOn(r.deleted); x.edited = lcOn(r.edited); x }\ndef lcReplyOut = { Object o -> Map r = lcM(o)\n  Map x = [id: lcS(r.id), author: [userId: lcUid(r.author)], text: (r.words != null ? r.words : (r.text ?: '')).toString(), at: lcN(r.madeOn != null ? r.madeOn : r.at), edited: lcOn(r.edited)]\n  List ms = lcMentOut(r.mentions); if (ms) x.mentions = ms\n  if (lcOn(r.deleted) || lcOn(r.removed)) x.removed = true\n  x }\ndef lcPropsIn = { Map p -> Map x = new LinkedHashMap(p)\n  if (p.containsKey('reviewAnswerKey')) x.answerKey = lcS(p.reviewAnswerKey)\n  if (p.containsKey('reviewTableId')) x.tableId = lcS(p.reviewTableId)\n  if (p.containsKey('reviewRowId')) x.rowId = lcS(p.reviewRowId)\n  if (p.containsKey('reviewColumnId')) x.columnId = lcS(p.reviewColumnId)\n  if (p.containsKey('author')) x.author = lcUid(p.author)\n  if (p.containsKey('text')) x.words = p.text == null ? '' : p.text.toString()\n  if (p.containsKey('mentions')) x.mentions = lcMentIn(p.mentions)\n  if (p.containsKey('replies')) x.replies = lcL(p.replies).collect { lcReplyIn(it) }\n  x.edited = lcN(p.editedAt) > 0L\n  x.deleted = lcOn(p.removed)\n  if (p.containsKey('at')) x.madeOn = lcN(p.at)\n  if (p.containsKey('status')) x.state = lcS(p.status) == 'resolved' ? 'resolved' : 'open'\n  x }\ndef lcRecIn = { Object o -> if (!(o instanceof Map)) return o; Map r = (Map) o\n  if (r.properties instanceof Map) { Map c = new LinkedHashMap(r); c.properties = lcPropsIn((Map) r.properties); return c }\n  r }\ndef lcIn = { Object o ->\n  if (o instanceof String && o.trim().startsWith('[')) o = lcL(o)\n  if (o instanceof Collection) return ((Collection) o).collect { lcRecIn(it) }\n  if (o instanceof Map && ((Map) o).objects instanceof Collection) { Map c = new LinkedHashMap((Map) o); c.objects = ((Collection) c.objects).collect { lcRecIn(it) }; return c }\n  lcRecIn(o) }\nMap lcRen = [answerKey: 'reviewAnswerKey', tableId: 'reviewTableId', rowId: 'reviewRowId', columnId: 'reviewColumnId', words: 'text', deleted: 'removed', madeOn: 'at', state: 'status']\ndef lcF = { Object f0 -> Map f = lcM(f0); String n = lcS(f.fieldName)\n  if (!n.startsWith('properties.')) return [f]\n  String k = n.substring(11); String act = lcS(f.actionType); Object val = f.setValue\n  if (act == 'UNSET') return [k == 'edited' ? f + [fieldName: 'properties.editedAt'] : (lcRen[k] ? f + [fieldName: 'properties.' + lcRen[k]] : f)]\n  if (k == 'author') return [f + [setValue: [userId: lcUid(val)]]]\n  if (k == 'mentions') return [f + [setValue: lcMentOut(val)]]\n  if (k == 'replies') return [f + [setValue: act == 'SET' ? lcL(val).collect { lcReplyOut(it) } : lcReplyOut(val)]]\n  if (k == 'edited') return lcOn(val) ? [[fieldName: 'properties.editedAt', actionType: 'SET', setValue: System.currentTimeMillis()]] : []\n  if (k == 'state') return [f + [fieldName: 'properties.status']]\n  if (lcRen[k]) return [f + [fieldName: 'properties.' + lcRen[k]]]\n  [f] }\ndef lcFs = { Object l -> lcL(l).collectMany { lcF(it) } }\ndef lcUps = { Object l -> lcL(l).collect { Object u -> Map m = lcM(u); m + [updateFields: lcFs(m.updateFields)] } }\ndef lcOut = { Object r0, List upKeys, List fieldKeys -> if (!(r0 instanceof Map)) return r0; Map r = new LinkedHashMap((Map) r0)\n  upKeys.each { String k -> if (r.containsKey(k)) r[k] = lcUps(r[k]) }\n  fieldKeys.each { String k -> if (r.containsKey(k)) r[k] = lcFs(r[k]) }\n  r }\nif (binding.hasVariable('v_threads')) binding.setVariable('v_threads', lcIn(binding.getVariable('v_threads')))\n// ---- end of the legal_comment part ----\ndef lcMain = {\n// ---- LB | Review Table Comment Erase: after a comment's delete and its 10 s Undo, erase it for good ----\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef on = { Object x -> x == true || str(x) == 'true' }\ndef lst = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nMap u = lst(v_undos).collect { m(it) }.find { str(it.id) == str(v_token) }\nMap up = m(u?.properties)\nMap p = m(up.detail)\nboolean ok = u != null && str(up.tableId) == str(v_tableId) && !on(p.used) && str(p.act) == 'delete-comment'\nString threadId = str(p.threadId), replyId = str(p.replyId)\nMap th = lst(v_threads).collect { m(it) }.find { str(it.id) == threadId }\nMap tp = m(th?.properties)\nList reps = lst(tp.replies)\nList kept = reps.findAll { Object r -> !(str(m(r).id) == replyId && on(m(r).deleted)) }\nboolean whole = ok && !replyId && th != null && on(tp.deleted)\nboolean reply = ok && replyId != '' && th != null && kept.size() < reps.size()\nlong rv = tp.rv instanceof Number ? ((Number) tp.rv).longValue() : 0L\nresult = [whole: whole, reply: reply && tp.rv instanceof Number, threadId: threadId, rv: rv,\n          fields: [[fieldName: 'properties.replies', actionType: 'SET', setValue: kept], [fieldName: 'properties.rv', actionType: 'SET', setValue: rv + 1]]]\n\n}\nObject lcRet = lcMain()\nif (binding.hasVariable('result')) binding.setVariable('result', lcOut(binding.getVariable('result'), [], ['fields']))\nreturn lcOut(lcRet, [], ['fields'])\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_undos: readTheUndoRecord.objects.map((v) => v),
        v_threads: readTheThread.objects.map((v) => v),
        v_token: t.undoRef,
        v_tableId: t.tableId,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(wasItUndoneWhat.result.whole, true),
    )) {
      // Erase the thread and its replies
      op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("id", wasItUndoneWhat.result.threadId),
          eq("properties_removed", true),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_comment",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 1,
          offset: 0,
        },
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        erased: true,
      };
    }
    // Condition
    if (and(
      eq(wasItUndoneWhat.result.reply, true),
    )) {
      // Erase the reply's entry, only if no reply came since (else it stays hidden, as deleted)
      const eraseTheReplyS = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        numberOfRecordsToUpdate: "SINGLE",
        triggerInputCondition: and(
          eq("id", wasItUndoneWhat.result.threadId),
          eq("properties_rv", wasItUndoneWhat.result.rv),
        ),
        object_type: "legal_comment",
        skipIfBlank: false,
        skipVersionCapture: false,
        updateFields: wasItUndoneWhat.result.fields.map((v) => ({
          fieldName: v.fieldName,
          actionType: v.actionType,
          setValue: v.setValue,
        })),
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        erased: eraseTheReplyS.result,
      };
    }
    // Callable
    return {
      erased: false,
    };
  },
);
