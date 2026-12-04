import { automation, callable, op, RUN, TRIGGER, and, each, eq, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Undo",
    description: "Review Tables: Undo of one act within its 10 seconds (legal-review-table.r.undo-stays-10-seconds), by the person who did it (a re-run's Answer updated: by anyone who may review the row, while the answer is still the re-run's): puts back the answers, rows, columns, comments and table fields the act kept in its undo record, writes the History lines the book asks for, and marks the record used.",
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
          undoToken: {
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
    // Read the undo record
    const readTheUndoRecord = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.undoRef}), IF(ISBLANK(${t.undoToken}), "-", ${t.undoToken}), ${t.undoRef})`),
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
    // A re-run's Undo: the cells it names, to check their row and that the answer is still the re-run's
    const aReRunS = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          keys: {
            type: "array",
            items: {
              type: "string",
            },
          },
          rowIds: {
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
          undos: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// what a re-run's Undo names (legal-review-answer.reread.r.undo-puts-the-old-answer-back); '-' = nothing to read\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\nMap u = asMap(asList(binding.hasVariable('undos') ? undos : [])[0])\nMap p = asMap(asMap(u.properties).detail)\nif (str(p.act) != 'rerun') return [keys: ['-'], rowIds: ['-']]\nList cells = asList(p.cells).collect { asMap(it) }\nList keys = cells.collect { str(it.key) }.findAll { it }.unique()\nList rowIds = cells.collect { str(it.rowId) }.findAll { it }.unique()\nreturn [keys: keys ?: ['-'], rowIds: rowIds ?: ['-']]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        undos: readTheUndoRecord.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // The answers a re-run's Undo puts back, as they are now
    const theAnswersARe = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", aReRunS.result.keys),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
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
    }, { disableLogging: false });
    // Their rows (who may review each)
    const theirRowsWhoMay = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("id", aReRunS.result.rowIds),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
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
      fields: [
        "id",
        "properties.tableId",
        "properties.assigneeId",
        "properties.deleted",
      ],
    }, { disableLogging: false });
    // Check the undo and work out what goes back
    const checkTheUndoAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          ansUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          detailUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          colUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          commentUpserts: {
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
          tableUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          deleteKeys: {
            type: "array",
            items: {
              type: "string",
            },
          },
          hasDeletes: {
            type: "boolean",
          },
          events: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          used: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          kind: {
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
          undoToken: {
            type: "string",
          },
          undoRef: {
            type: "string",
          },
          undos: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          nowAnswers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          nowRows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- a review-table thread is a legal_comment row (dec.2026-12-04.review-table-threads-are-legal-comment-rows): the code below\n// works in its own words (answerKey, words, state, deleted, madeOn, author id); these lines turn a legal_comment row into them on\n// the way in, and turn the writes back into legal_comment's own fields (text, status, removed, at, editedAt, author {userId},\n// mentions [{userId}], replies [{id, author {userId}, text, at, edited}]) on the way out ----\ndef lcM = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef lcS = { Object x -> x == null ? '' : x.toString().trim() }\ndef lcL = { Object x ->\n  if (x instanceof String && x.trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.trim()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : [] }\ndef lcN = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(lcS(x)) } catch (Exception e) { return 0L } }\ndef lcOn = { Object x -> x == true || lcS(x) == 'true' }\ndef lcUid = { Object a -> a instanceof Map ? lcS(((Map) a).userId) : lcS(a) }\ndef lcMentIn = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [personId: lcS(((Map) q).userId ?: ((Map) q).personId)] : [personId: lcS(q)] } }\ndef lcMentOut = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [userId: lcS(((Map) q).personId ?: ((Map) q).userId)] : [userId: lcS(q)] }.findAll { it.userId } }\ndef lcReplyIn = { Object o -> Map r = lcM(o); Map x = new LinkedHashMap(r)\n  x.author = lcUid(r.author); x.words = (r.text != null ? r.text : (r.words ?: '')).toString(); x.madeOn = lcN(r.at != null ? r.at : r.madeOn)\n  x.mentions = lcMentIn(r.mentions); x.deleted = lcOn(r.removed) || lcOn(r.deleted); x.edited = lcOn(r.edited); x }\ndef lcReplyOut = { Object o -> Map r = lcM(o)\n  Map x = [id: lcS(r.id), author: [userId: lcUid(r.author)], text: (r.words != null ? r.words : (r.text ?: '')).toString(), at: lcN(r.madeOn != null ? r.madeOn : r.at), edited: lcOn(r.edited)]\n  List ms = lcMentOut(r.mentions); if (ms) x.mentions = ms\n  if (lcOn(r.deleted) || lcOn(r.removed)) x.removed = true\n  x }\ndef lcPropsIn = { Map p -> Map x = new LinkedHashMap(p)\n  if (p.containsKey('reviewAnswerKey')) x.answerKey = lcS(p.reviewAnswerKey)\n  if (p.containsKey('reviewTableId')) x.tableId = lcS(p.reviewTableId)\n  if (p.containsKey('reviewRowId')) x.rowId = lcS(p.reviewRowId)\n  if (p.containsKey('reviewColumnId')) x.columnId = lcS(p.reviewColumnId)\n  if (p.containsKey('author')) x.author = lcUid(p.author)\n  if (p.containsKey('text')) x.words = p.text == null ? '' : p.text.toString()\n  if (p.containsKey('mentions')) x.mentions = lcMentIn(p.mentions)\n  if (p.containsKey('replies')) x.replies = lcL(p.replies).collect { lcReplyIn(it) }\n  x.edited = lcN(p.editedAt) > 0L\n  x.deleted = lcOn(p.removed)\n  if (p.containsKey('at')) x.madeOn = lcN(p.at)\n  if (p.containsKey('status')) x.state = lcS(p.status) == 'resolved' ? 'resolved' : 'open'\n  x }\ndef lcRecIn = { Object o -> if (!(o instanceof Map)) return o; Map r = (Map) o\n  if (r.properties instanceof Map) { Map c = new LinkedHashMap(r); c.properties = lcPropsIn((Map) r.properties); return c }\n  r }\ndef lcIn = { Object o ->\n  if (o instanceof String && o.trim().startsWith('[')) o = lcL(o)\n  if (o instanceof Collection) return ((Collection) o).collect { lcRecIn(it) }\n  if (o instanceof Map && ((Map) o).objects instanceof Collection) { Map c = new LinkedHashMap((Map) o); c.objects = ((Collection) c.objects).collect { lcRecIn(it) }; return c }\n  lcRecIn(o) }\nMap lcRen = [answerKey: 'reviewAnswerKey', tableId: 'reviewTableId', rowId: 'reviewRowId', columnId: 'reviewColumnId', words: 'text', deleted: 'removed', madeOn: 'at', state: 'status']\ndef lcF = { Object f0 -> Map f = lcM(f0); String n = lcS(f.fieldName)\n  if (!n.startsWith('properties.')) return [f]\n  String k = n.substring(11); String act = lcS(f.actionType); Object val = f.setValue\n  if (act == 'UNSET') return [k == 'edited' ? f + [fieldName: 'properties.editedAt'] : (lcRen[k] ? f + [fieldName: 'properties.' + lcRen[k]] : f)]\n  if (k == 'author') return [f + [setValue: [userId: lcUid(val)]]]\n  if (k == 'mentions') return [f + [setValue: lcMentOut(val)]]\n  if (k == 'replies') return [f + [setValue: act == 'SET' ? lcL(val).collect { lcReplyOut(it) } : lcReplyOut(val)]]\n  if (k == 'edited') return lcOn(val) ? [[fieldName: 'properties.editedAt', actionType: 'SET', setValue: System.currentTimeMillis()]] : []\n  if (k == 'state') return [f + [fieldName: 'properties.status']]\n  if (lcRen[k]) return [f + [fieldName: 'properties.' + lcRen[k]]]\n  [f] }\ndef lcFs = { Object l -> lcL(l).collectMany { lcF(it) } }\ndef lcUps = { Object l -> lcL(l).collect { Object u -> Map m = lcM(u); m + [updateFields: lcFs(m.updateFields)] } }\ndef lcOut = { Object r0, List upKeys, List fieldKeys -> if (!(r0 instanceof Map)) return r0; Map r = new LinkedHashMap((Map) r0)\n  upKeys.each { String k -> if (r.containsKey(k)) r[k] = lcUps(r[k]) }\n  fieldKeys.each { String k -> if (r.containsKey(k)) r[k] = lcFs(r[k]) }\n  r }\n// ---- end of the legal_comment part ----\ndef lcMain = {\n// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- answers: the cell letter, the answer as the browser reads it (CellAnswer), and a snapshot for Undo ----\ndef letterOf = { Map a ->\n  if (a == null) return '.'\n  if (isOn(a.hasWaiting)) return 'W'\n  if (str(a.reviewState) == 'verified') return 'V'\n  if (str(a.reviewState) == 'flagged') return 'F'\n  if (isOn(a.needsReview)) return 'N'\n  if (str(a.emptyKind) == 'not-found') return 'n'\n  if (str(a.emptyKind) == 'not-applicable') return 'x'\n  return 'A'\n}\nList ANSWER_FIELDS = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId', 'updatedAt']\nList TYPED_KEYS = ['num', 'date', 'cur', 'amt', 'opts', 'yn']\nList DETAIL_FIELDS = ['reasoning', 'citations', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome', 'verifiedBy', 'verifiedOn', 'flaggedBy']\ndef cellOut = { Map a ->\n  if (a == null) return null\n  Map o = [rowId: str(a.rowId), columnId: str(a.columnId), value: a.value == null ? '' : a.value.toString(), emptyKind: str(a.emptyKind) ?: 'none',\n           reviewState: str(a.reviewState) ?: 'not-yet-verified', needsReview: isOn(a.needsReview), editedByHand: isOn(a.editedByHand),\n           hasWaiting: isOn(a.hasWaiting), hasTwo: isOn(a.hasTwo), updatedAt: numOr(a.updatedAt, 0L)]\n  TYPED_KEYS.each { k -> if (a[k] != null && a[k] != '' && !(a[k] instanceof Collection && ((Collection) a[k]).isEmpty())) o[k] = a[k] }\n  o\n}\n// the fields of a stored answer / detail that an Undo puts back exactly (absent = unset)\ndef snapAnswer = { Map a -> a == null ? null : ANSWER_FIELDS.collectEntries { k -> [k, a[k]] }.findAll { k, x -> x != null } }\ndef snapDetail = { Map d -> d == null ? [:] : DETAIL_FIELDS.collectEntries { k -> [k, d[k]] }.findAll { k, x -> x != null } }\n// update fields that make a stored record hold exactly these values (others in the list unset)\ndef exactFields = { List names, Map vals -> names.collect { k -> (vals != null && vals[k] != null) ? setF(k, vals[k]) : unsetF(k) } }\n// a whole answer upsert by key (answer_key is the primary key, so the record id is the key)\ndef answerUpsert = { String key, Map row, Map col, Map vals -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id))] + exactFields(ANSWER_FIELDS, vals)] }\ndef detailUpsert = { String key, Map row, Map col, List fields -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id)), setF('updatedAt', now)] + fields] }\n// row.cs.<col> by path (spike rule 1): '.' = Not run, so the key goes\ndef csField = { String colId, String letter -> letter == '.' ? [fieldName: 'properties.cs.' + colId, actionType: 'UNSET', setValue: ''] : [fieldName: 'properties.cs.' + colId, actionType: 'SET', setValue: letter] }\ndef rowCs = { String rowId, Map letters -> [id: rowId, updateFields: letters.collect { c, l -> csField(c.toString(), l.toString()) } + [setF('updatedAt', now)]] }\n// what Undo puts back on one cell: the listed answer and detail fields as they were (null = was not set), and the letter\ndef undoCellOf = { String key, String rowId, String colId, Map oldA, Map oldD, String letter, List aFields, List dFields ->\n  [key: key, rowId: rowId, columnId: colId, existed: oldA != null,\n   a: aFields.collectEntries { k -> [k, oldA == null ? null : oldA[k]] }, d: dFields.collectEntries { k -> [k, oldD == null ? null : oldD[k]] }, letter: letter ?: '.']\n}\n// path update fields from a {field: value|null} map (null unsets)\ndef pathFields = { Map m -> m.collect { k, x -> x == null ? unsetF(k.toString()) : setF(k.toString(), x) } }\n// ---- end of answers part ----\n\n// ---- LB | Review Table Undo (legal-review-table.r.undo-stays-10-seconds) ----\n// puts back what one act changed, from the record the act kept: only within its 10 seconds, only by the person who did it\nif (who) return who\nString token = str(v('undoRef')) ?: str(v('undoToken'))\nif (!token) return fail('BAD_INPUT', 'Say what to undo.')\nMap u = recsOf(v('undos')).find { it.id == token && str(it.answerKey) == 'undo:' + token }\nif (u == null || str(u.tableId) != str(table.id)) return fail('NOT_FOUND', 'There is nothing to undo.')\nMap p = asMap(u.detail)\nboolean rerunAct = str(p.act) == 'rerun'\n// a re-run's Answer updated: Undo is for anyone who may review the row (legal-review-answer.reread.r.undo-puts-the-old-answer-back);\n// every other act: only the person who did it\nif (!rerunAct && str(u.by) != me) return fail('NOT_ALLOWED', 'Only the person who did it can undo it.')\nif (isOn(p.used)) return fail('CONFLICT', 'That was undone already.')\n// 10 seconds, and 2 more for the call to arrive\nif (now > numOr(p.until, 0L) + 2000L) return fail('CONFLICT', 'It’s too late to undo that.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (rerunAct) {\n  Map nowRow = recsOf(v('nowRows')).collectEntries { [(it.id): it] }\n  Map nowAns = recsOf(v('nowAnswers')).collectEntries { [(str(it.answer_key) ?: it.id): it] }\n  for (Object o in asList(p.cells)) {\n    Map c = asMap(o)\n    Map row = nowRow[str(c.rowId)]\n    if (row == null || isOn(row.deleted) || str(row.tableId) != str(table.id)) return fail('NOT_FOUND', 'This document is no longer in the table.')\n    if (!mayReviewRow(row)) return fail('NOT_ALLOWED', readOnly ? 'This table is archived, so nothing in it changes.' : role == 'review' ? 'You can only change answers on rows assigned to you.' : 'You can’t change answers in this table.')\n    Map a = nowAns[str(c.key)]\n    // the answer changed since the re-run (an edit, a verify, another re-run): Undo would lose that change\n    if (a == null || numOr(a.updatedAt, -1L) != numOr(c.after, -2L)) return fail('CONFLICT', 'This answer changed after the re-run, so it can’t be undone.')\n  }\n}\nList ansUp = [], detUp = [], events = []\nMap rowF = [:] // rowId -> [fields]\ndef addRow = { String id, List fs -> if (!rowF[id]) rowF[id] = []; rowF[id].addAll(fs) }\nfor (Object o in asList(p.cells)) {\n  Map c = asMap(o)\n  if (!isOn(c.existed)) continue\n  Map a = asMap(c.a); Map d = asMap(c.d)\n  // a stored record drops empty values: a cell that names its fields (aKeys, dKeys) unsets the ones it does not hold\n  if (asList(c.aKeys)) a = asList(c.aKeys).collectEntries { k -> [str(k), a[str(k)]] }\n  if (asList(c.dKeys)) d = asList(c.dKeys).collectEntries { k -> [str(k), d[str(k)]] }\n  if (a) ansUp << [id: str(c.key), updateFields: rerunAct ? pathFields(a.findAll { k, x -> k != 'updatedAt' }) + [setF('updatedAt', now)] : pathFields(a)]\n  if (d) detUp << [id: str(c.key), updateFields: pathFields(d) + [setF('updatedAt', now)]]\n  addRow(str(c.rowId), [csField(str(c.columnId), str(c.letter) ?: '.')])\n}\n// a cell that had no answer before the act goes back to Not run\nList deleteKeys = asList(p.cells).collect { asMap(it) }.findAll { !isOn(it.existed) }.collect { str(it.key) }\nasList(p.cells).collect { asMap(it) }.findAll { !isOn(it.existed) }.each { c -> addRow(str(c.rowId), [csField(str(c.columnId), '.')]) }\n// a stored record drops null values: a row set that names its fields (keys) unsets the ones it does not hold\nfor (Object o in asList(p.rowSets)) { Map r = asMap(o); Map rf = asMap(r.fields); if (asList(r.keys)) rf = asList(r.keys).collectEntries { k -> [str(k), rf[str(k)]] }; addRow(str(r.id), pathFields(rf)) }\nList rowUp = rowF.collect { id, fs -> [id: id, updateFields: fs + [setF('updatedAt', now)]] }\nList colUp = asList(p.colSets).collect { Map c = asMap(it); [id: str(c.id), updateFields: pathFields(asMap(c.fields)) + [setF('updatedAt', now)]] }\nList comUp = asList(p.commentSets).collect { Map c = asMap(it); [id: str(c.id), updateFields: pathFields(asMap(c.fields))] }\nList cmUp = asList(p.rowCm).collect { Map c = asMap(it); long dlt = numOr(c.delta, 0L); [id: str(c.id), updateFields: [[fieldName: 'properties.cm.' + str(c.col), actionType: dlt >= 0 ? 'INCREMENT' : 'DECREMENT', setValue: Math.abs(dlt)]]] }\nList tableFields = pathFields(asMap(p.tableSets)) + asMap(p.tableInc).findAll { k, x -> k.toString() != 'rowCount' }.collect { k, x -> long n = numOr(x, 0L); [fieldName: 'properties.' + k, actionType: n >= 0 ? 'INCREMENT' : 'DECREMENT', setValue: Math.abs(n)] }\ntableFields << setF('lastUpdated', now)\nasList(p.undoEvents).each { Object o -> Map e = asMap(o); events << ev(str(e.answerKey), str(e.kind), asMap(e.detail)) }\nList used = [[id: token, updateFields: [[fieldName: 'properties.detail.used', actionType: 'SET', setValue: true]]]]\nreturn [ok: true, ansUpserts: ansUp, detailUpserts: detUp, rowUpserts: rowUp, colUpserts: colUp, commentUpserts: comUp, cmUpserts: cmUp,\n        tableUpserts: [[id: str(table.id), updateFields: tableFields]], deleteKeys: deleteKeys, hasDeletes: deleteKeys.size() > 0, events: events, used: used,\n        kind: str(p.liveKind) ?: 'cells', rows: idsIn(p.rows), cols: idsIn(p.cols)]\n\n}\nObject lcRet = lcMain()\nif (binding.hasVariable('result')) binding.setVariable('result', lcOut(binding.getVariable('result'), ['commentUpserts'], []))\nreturn lcOut(lcRet, ['commentUpserts'], [])\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        undoToken: t.undoToken,
        undoRef: t.undoRef,
        undos: readTheUndoRecord.objects.map((v) => v),
        nowAnswers: theAnswersARe.objects.map((v) => v),
        nowRows: theirRowsWhoMay.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheUndoAnd.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheUndoAnd.result.reason,
        message: checkTheUndoAnd.result.message,
      };
    }
    // Mark the undo record used first (a second Undo is refused)
    for (const markTheUndoRecord of each(checkTheUndoAnd.result.used, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: markTheUndoRecord.map((v) => ({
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
    // Put back the answers
    for (const putBackTheAnswer of each(checkTheUndoAnd.result.ansUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: putBackTheAnswer.map((v) => ({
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
    // Put back the details
    for (const putBackTheDetail of each(checkTheUndoAnd.result.detailUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_detail",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: putBackTheDetail.map((v) => ({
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
    // Answers made by the act go (the cell is Not run again)
    if (and(
      eq(checkTheUndoAnd.result.hasDeletes, true),
    )) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          isIn("properties_answer_key", checkTheUndoAnd.result.deleteKeys),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_answer",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 1000,
          offset: 0,
        },
      }, { disableLogging: false });
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          isIn("properties_answer_key", checkTheUndoAnd.result.deleteKeys),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_answer_detail",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 1000,
          offset: 0,
        },
      }, { disableLogging: false });
    }
    // Put back the rows (letters, deleted, assignee)
    for (const putBackTheRow of each(checkTheUndoAnd.result.rowUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: putBackTheRow.map((v) => ({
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
    // Put back the comment counts
    for (const putBackTheComment of each(checkTheUndoAnd.result.cmUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: putBackTheComment.map((v) => ({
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
    // Put back the columns
    for (const putBackTheColumn of each(checkTheUndoAnd.result.colUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_column",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: putBackTheColumn.map((v) => ({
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
    // Put back the comments
    for (const putBackTheComment2 of each(checkTheUndoAnd.result.commentUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_comment",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: putBackTheComment2.map((v) => ({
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
    // Put back the table fields
    for (const putBackTheTable of each(checkTheUndoAnd.result.tableUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_table",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: putBackTheTable.map((v) => ({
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
    // follows the rows themselves, so two adds or removes at the same time cannot leave it wrong
    const followsTheRowsThemselves = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        eq("properties_deleted", false),
      ),
      object_type: "legal_review_row",
    }, { retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 500,
    }, disableLogging: false });
    // Keep the count on the table
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_table",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: [
        {
          id: t.tableId,
          updateFields: [
            {
              fieldName: "properties.rowCount",
              actionType: "SET",
              setValue: followsTheRowsThemselves.count,
            },
          ],
        },
      ],
      unsetIfNull: false,
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 500,
    }, disableLogging: false });
    // Write the History lines
    for (const writeTheHistoryLine of each(checkTheUndoAnd.result.events, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 500,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: writeTheHistoryLine,
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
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
        rows: checkTheUndoAnd.result.rows.map((v) => v),
        cols: checkTheUndoAnd.result.cols.map((v) => v),
        kind: checkTheUndoAnd.result.kind,
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
    };
  },
);
