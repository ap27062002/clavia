import { automation, callable, op, RUN, TRIGGER, and, eq, gt, missing, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Cell",
    description: "Review Tables read 5 (readCell): one cell's card - its compact answer, its detail (reasoning, citations, readings), its history newest first (at most 200 lines) and its comment threads. Citations are left out for who may not open them (View, and Review on a row not theirs). Gated by LB | Review Table Access.",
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
          answer: {
            type: "object",
            additionalProperties: true,
          },
          detail: {
            type: "object",
            additionalProperties: true,
          },
          history: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          comments: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          readOnly: {
            type: "boolean",
            title: "true when nothing on the card but comments may be acted on",
          },
          citationsHidden: {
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
          },
          rowId: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
        },
        required: [
          "tableId",
          "rowId",
          "columnId",
        ],
      },
    }),
  },
  (t) => {
    // Who is asking: the signed-in caller of this run (never a parameter)
    const whoIsAskingThe = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      uid: RUN.userId,
      tid: `=IF(LEN(${t.tableId})>0, ${t.tableId}, "-")`,
    }, { disableLogging: false });
    // Read who counts as Legal (legalAccess role ids)
    const readWhoCountsAs = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      fields: [
        "id",
        "properties.legalAccess",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the caller's app roles
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
      user: whoIsAskingThe.uid,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the table
    const readTheTable = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", whoIsAskingThe.tid),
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
    // The asked row (whose it is, and whether it is still there)
    const theAskedRowWhose = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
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
      fields: [
        "id",
        "properties.assigneeId",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Decide the caller's role on the table (the same rules as LB | Review Table Access, inline: no child run)
    const decideTheCallerS = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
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
          role: {
            type: "string",
          },
          myId: {
            type: "string",
          },
          isLegalAdmin: {
            type: "boolean",
          },
          readOnly: {
            type: "boolean",
          },
          table: {
            type: "object",
            additionalProperties: true,
          },
          rowsMissing: {
            type: "array",
            items: {
              type: "string",
            },
          },
          rowsNotMine: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          anon: {
            type: "string",
          },
          userId: {
            type: "string",
          },
          legalAccess: {
            type: "object",
            additionalProperties: true,
          },
          roles: {
            type: "object",
            additionalProperties: true,
          },
          tableId: {
            type: "string",
          },
          legalOnly: {
            type: "boolean",
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef idsIn = { Object o ->\n  if (o instanceof String && str(o).startsWith('[')) {\n    try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n  }\n  (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\ndef no = { String reason, String message -> [success: false, reason: reason, message: message, role: '', myId: '', isLegalAdmin: false, readOnly: false, table: [:], rowsMissing: [], rowsNotMine: []] }\nMap acc = asMap(v('legalAccess'))\nList mine = idsIn(asMap(v('roles')).userRoles)\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList legalSide = idsIn(acc.legalSideRoleIds), nonLegalSide = idsIn(acc.nonLegalSideRoleIds), adminLevel = idsIn(acc.adminRoleIds)\nList seniorLevel = idsIn(acc.seniorRoleIds), juniorLevel = idsIn(acc.juniorRoleIds)\nboolean accessSet = legalSide && nonLegalSide && adminLevel && seniorLevel && juniorLevel\nboolean legal = signedIn && accessSet && mine.any { it in legalSide }\nboolean admin = legal && mine.any { it in adminLevel }\nString tableId = str(v('tableId'))\ndef out\nif (!signedIn) out = no('NOT_ALLOWED', 'Sign in to use Review Tables.')\nelse if (!accessSet) out = no('NOT_ALLOWED', 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so Review Tables cannot be used.')\nelse if (!legal) out = no('NOT_ALLOWED', 'Only the legal team can use Review Tables.')\nelse if (isOn(v('legalOnly'))) out = [success: true, reason: '', message: '', role: '', myId: uid, isLegalAdmin: admin, readOnly: false, table: [:], rowsMissing: [], rowsNotMine: []]\nelse if (!tableId) out = no('BAD_INPUT', 'Say which table.')\nelse {\n  Map rec = asList(v('tables')).collect { asMap(it) }.find { str(it.id) == tableId }\n  if (rec == null) out = no('NOT_FOUND', 'This table no longer exists.')\n  else {\n    Map p = asMap(rec.properties)\n    String role = ''\n    if (str(p.ownerId) == uid) role = 'owner'\n    else if (admin) role = 'admin'\n    else {\n      Map item = asList(p.people).collect { asMap(it) }.find { str(it.personId) == uid }\n      if (item != null && str(item.role) in ['edit', 'review', 'view']) role = str(item.role)\n      else if (str(p.generalAccess) == 'everyone-in-legal') role = 'view'\n    }\n    boolean archived = str(p.status) == 'archived'\n    if (!role) out = no('NOT_ALLOWED', 'You do not have access to this table.')\n    else if (archived && !(role in ['owner', 'admin'])) out = no('NOT_ALLOWED', 'This table is archived. Only its owner and Legal Admins can open it.')\n    else {\n      List asked = idsIn(v('rowIds')).unique()\n      Map byId = [:]\n      asList(v('rows')).each { Object o -> Map m = asMap(o); byId[str(m.id)] = asMap(m.properties) }\n      List missing = asked.findAll { String id -> !byId.containsKey(id) || isOn(byId[id].deleted) }\n      List notMine = []\n      if (role == 'view') notMine = asked.findAll { !(it in missing) }\n      else if (role == 'review') notMine = asked.findAll { String id -> !(id in missing) && str(byId[id].assigneeId) != uid }\n      Map tb = [id: tableId, name: str(p.name), ownerId: str(p.ownerId), status: str(p.status) ?: 'active', chatId: str(p.chatId),\n                generalAccess: str(p.generalAccess) ?: 'restricted', people: asList(p.people), sources: asList(p.sources),\n                templatesUsed: asList(p.templatesUsed), createdOn: p.createdOn, lastUpdated: p.lastUpdated,\n                rowCount: p.rowCount ?: 0, nextPosition: p.nextPosition ?: 0]\n      out = [success: true, reason: '', message: '', role: role, myId: uid, isLegalAdmin: admin, readOnly: archived, table: tb,\n             rowsMissing: missing, rowsNotMine: notMine]\n    }\n  }\n}\nresult = out",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        userId: whoIsAskingThe.uid,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        roles: readTheCallerS,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        rowIds: [
          t.rowId,
        ],
        rows: theAskedRowWhose.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refuse a caller with no access
    if (and(
      ne(decideTheCallerS.result.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: decideTheCallerS.result.reason,
        message: decideTheCallerS.result.message,
      };
    }
    // Refuse a row that is not in the table
    if (and(
      gt(`=LEN(${decideTheCallerS.result.rowsMissing})`, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_FOUND",
        message: "This document is no longer in the table.",
      };
    }
    // The cell's key
    const theCellSKey = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      col: `=IF(LEN(${t.columnId})>0, ${t.columnId}, "-")`,
      answerKey: `${t.rowId}:${t.columnId}`,
    }, { disableLogging: false });
    // Read the column
    const readTheColumn = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", theCellSKey.col),
        eq("properties_tableId", t.tableId),
        ne("properties_deleted", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Refuse a column that is not in the table
    if (and(
      missing(readTheColumn.objects[0].id),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_FOUND",
        message: "This column no longer exists.",
      };
    }
    // Read the compact answer
    const readTheCompactAnswer = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_answer_key", theCellSKey.answerKey),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the detail
    const readTheDetail = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_answer_key", theCellSKey.answerKey),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_detail",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the history, newest first
    const readTheHistoryNewest = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_answerKey", theCellSKey.answerKey),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_event",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_at",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.kind",
        "properties.by",
        "properties.at",
        "properties.detail",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the comment threads, oldest first
    const readTheCommentThreads = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_reviewAnswerKey", theCellSKey.answerKey),
        ne("properties_removed", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_comment",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_at",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 500,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.author",
        "properties.text",
        "properties.at",
        "properties.status",
        "properties.flagReason",
        "properties.replies",
        "properties.editedAt",
        "properties.mentions",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Put the card together
    const putTheCardTogether = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          answer: {
            type: "object",
            additionalProperties: true,
          },
          detail: {
            type: "object",
            additionalProperties: true,
          },
          history: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          comments: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          readOnly: {
            type: "boolean",
          },
          citationsHidden: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          role: {
            type: "string",
          },
          readOnlyTable: {
            type: "boolean",
          },
          notMine: {
            type: "array",
            items: {
              type: "string",
            },
          },
          ans: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          det: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hist: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          com: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- a review-table thread is a legal_comment row (dec.2026-12-04.review-table-threads-are-legal-comment-rows): the code below\n// works in its own words (answerKey, words, state, deleted, madeOn, author id); these lines turn a legal_comment row into them on\n// the way in, and turn the writes back into legal_comment's own fields (text, status, removed, at, editedAt, author {userId},\n// mentions [{userId}], replies [{id, author {userId}, text, at, edited}]) on the way out ----\ndef lcM = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef lcS = { Object x -> x == null ? '' : x.toString().trim() }\ndef lcL = { Object x ->\n  if (x instanceof String && x.trim().startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(x.trim()) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : [] }\ndef lcN = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(lcS(x)) } catch (Exception e) { return 0L } }\ndef lcOn = { Object x -> x == true || lcS(x) == 'true' }\ndef lcUid = { Object a -> a instanceof Map ? lcS(((Map) a).userId) : lcS(a) }\ndef lcMentIn = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [personId: lcS(((Map) q).userId ?: ((Map) q).personId)] : [personId: lcS(q)] } }\ndef lcMentOut = { Object o -> lcL(o).collect { Object q -> q instanceof Map ? [userId: lcS(((Map) q).personId ?: ((Map) q).userId)] : [userId: lcS(q)] }.findAll { it.userId } }\ndef lcReplyIn = { Object o -> Map r = lcM(o); Map x = new LinkedHashMap(r)\n  x.author = lcUid(r.author); x.words = (r.text != null ? r.text : (r.words ?: '')).toString(); x.madeOn = lcN(r.at != null ? r.at : r.madeOn)\n  x.mentions = lcMentIn(r.mentions); x.deleted = lcOn(r.removed) || lcOn(r.deleted); x.edited = lcOn(r.edited); x }\ndef lcReplyOut = { Object o -> Map r = lcM(o)\n  Map x = [id: lcS(r.id), author: [userId: lcUid(r.author)], text: (r.words != null ? r.words : (r.text ?: '')).toString(), at: lcN(r.madeOn != null ? r.madeOn : r.at), edited: lcOn(r.edited)]\n  List ms = lcMentOut(r.mentions); if (ms) x.mentions = ms\n  if (lcOn(r.deleted) || lcOn(r.removed)) x.removed = true\n  x }\ndef lcPropsIn = { Map p -> Map x = new LinkedHashMap(p)\n  if (p.containsKey('reviewAnswerKey')) x.answerKey = lcS(p.reviewAnswerKey)\n  if (p.containsKey('reviewTableId')) x.tableId = lcS(p.reviewTableId)\n  if (p.containsKey('reviewRowId')) x.rowId = lcS(p.reviewRowId)\n  if (p.containsKey('reviewColumnId')) x.columnId = lcS(p.reviewColumnId)\n  if (p.containsKey('author')) x.author = lcUid(p.author)\n  if (p.containsKey('text')) x.words = p.text == null ? '' : p.text.toString()\n  if (p.containsKey('mentions')) x.mentions = lcMentIn(p.mentions)\n  if (p.containsKey('replies')) x.replies = lcL(p.replies).collect { lcReplyIn(it) }\n  x.edited = lcN(p.editedAt) > 0L\n  x.deleted = lcOn(p.removed)\n  if (p.containsKey('at')) x.madeOn = lcN(p.at)\n  if (p.containsKey('status')) x.state = lcS(p.status) == 'resolved' ? 'resolved' : 'open'\n  x }\ndef lcRecIn = { Object o -> if (!(o instanceof Map)) return o; Map r = (Map) o\n  if (r.properties instanceof Map) { Map c = new LinkedHashMap(r); c.properties = lcPropsIn((Map) r.properties); return c }\n  r }\ndef lcIn = { Object o ->\n  if (o instanceof String && o.trim().startsWith('[')) o = lcL(o)\n  if (o instanceof Collection) return ((Collection) o).collect { lcRecIn(it) }\n  if (o instanceof Map && ((Map) o).objects instanceof Collection) { Map c = new LinkedHashMap((Map) o); c.objects = ((Collection) c.objects).collect { lcRecIn(it) }; return c }\n  lcRecIn(o) }\nMap lcRen = [answerKey: 'reviewAnswerKey', tableId: 'reviewTableId', rowId: 'reviewRowId', columnId: 'reviewColumnId', words: 'text', deleted: 'removed', madeOn: 'at', state: 'status']\ndef lcF = { Object f0 -> Map f = lcM(f0); String n = lcS(f.fieldName)\n  if (!n.startsWith('properties.')) return [f]\n  String k = n.substring(11); String act = lcS(f.actionType); Object val = f.setValue\n  if (act == 'UNSET') return [k == 'edited' ? f + [fieldName: 'properties.editedAt'] : (lcRen[k] ? f + [fieldName: 'properties.' + lcRen[k]] : f)]\n  if (k == 'author') return [f + [setValue: [userId: lcUid(val)]]]\n  if (k == 'mentions') return [f + [setValue: lcMentOut(val)]]\n  if (k == 'replies') return [f + [setValue: act == 'SET' ? lcL(val).collect { lcReplyOut(it) } : lcReplyOut(val)]]\n  if (k == 'edited') return lcOn(val) ? [[fieldName: 'properties.editedAt', actionType: 'SET', setValue: System.currentTimeMillis()]] : []\n  if (k == 'state') return [f + [fieldName: 'properties.status']]\n  if (lcRen[k]) return [f + [fieldName: 'properties.' + lcRen[k]]]\n  [f] }\ndef lcFs = { Object l -> lcL(l).collectMany { lcF(it) } }\ndef lcUps = { Object l -> lcL(l).collect { Object u -> Map m = lcM(u); m + [updateFields: lcFs(m.updateFields)] } }\ndef lcOut = { Object r0, List upKeys, List fieldKeys -> if (!(r0 instanceof Map)) return r0; Map r = new LinkedHashMap((Map) r0)\n  upKeys.each { String k -> if (r.containsKey(k)) r[k] = lcUps(r[k]) }\n  fieldKeys.each { String k -> if (r.containsKey(k)) r[k] = lcFs(r[k]) }\n  r }\nif (binding.hasVariable('com')) binding.setVariable('com', lcIn(binding.getVariable('com')))\n// ---- end of the legal_comment part ----\ndef lcMain = {\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof Collection) ? (v as List) : [] }\ndef str = { Object v -> v == null ? '' : v.toString() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nString role = str(v('role'))\nboolean notMine = !asList(v('notMine')).isEmpty()\n// View never opens a citation; Review only on their own rows (legal-review-table.c.may-open-a-citation)\nboolean hideCites = role == 'view' || (role == 'review' && notMine)\nboolean readOnly = v('readOnlyTable') == true || role == 'view' || (role == 'review' && notMine)\nMap ap = asMap(asMap(asList(v('ans')) ? asList(v('ans'))[0] : null).properties)\nMap answer = null\nif (ap) {\n  answer = [rowId: str(ap.rowId), columnId: str(ap.columnId), value: str(ap.value), emptyKind: str(ap.emptyKind) ?: 'none',\n            reviewState: str(ap.reviewState) ?: 'not-yet-verified', needsReview: ap.needsReview == true, editedByHand: ap.editedByHand == true,\n            hasWaiting: ap.hasWaiting == true, hasTwo: ap.hasTwo == true, updatedAt: ap.updatedAt ?: 0]\n  if (ap.num instanceof Number) answer.num = ap.num\n  if (ap.date instanceof Number) answer.date = ap.date\n  if (ap.cur) answer.cur = str(ap.cur)\n  if (ap.amt instanceof Number) answer.amt = ap.amt\n  if (ap.opts instanceof List && !((List) ap.opts).isEmpty()) answer.opts = ap.opts\n  if (ap.yn) answer.yn = str(ap.yn)\n}\ndef cites = { Object c -> hideCites ? [] : asList(c) }\ndef reading = { Object r -> Map m = asMap(r); if (!m) return null; Map o = [:] + m; if (o.containsKey('citations')) o.citations = cites(o.citations); o }\nMap dp = asMap(asMap(asList(v('det')) ? asList(v('det'))[0] : null).properties)\nMap detail = null\nif (dp) {\n  detail = [reasoning: str(dp.reasoning), citations: cites(dp.citations)]\n  if (dp.twoAnswers instanceof List && !((List) dp.twoAnswers).isEmpty()) detail.twoAnswers = hideCites ? asList(dp.twoAnswers).collect { [value: asMap(it).value] } : dp.twoAnswers\n  if (dp.waitingReading instanceof Map && !((Map) dp.waitingReading).isEmpty()) detail.waitingReading = reading(dp.waitingReading)\n  if (dp.claviasReading instanceof Map && !((Map) dp.claviasReading).isEmpty()) detail.claviasReading = reading(dp.claviasReading)\n  if (dp.rerunOutcome) detail.rerunOutcome = str(dp.rerunOutcome)\n  if (dp.verifiedBy) detail.verifiedBy = str(dp.verifiedBy)\n  if (dp.verifiedOn instanceof Number) detail.verifiedOn = dp.verifiedOn\n  if (dp.flaggedBy) detail.flaggedBy = str(dp.flaggedBy)\n}\nList history = asList(v('hist')).collect { Object o ->\n  Map p = asMap(asMap(o).properties)\n  Map h = [kind: str(p.kind), by: str(p.by), at: p.at ?: 0]\n  if (p.detail instanceof Map && !((Map) p.detail).isEmpty()) h.detail = p.detail\n  h\n}\nList comments = asList(v('com')).collect { Object o ->\n  Map m = asMap(o); Map p = asMap(m.properties)\n  Map c = [id: str(m.id), author: str(p.author), words: str(p.words), madeOn: p.madeOn ?: 0, state: str(p.state) ?: 'open',\n           replies: asList(p.replies).collect { asMap(it) }.findAll { !(it.deleted == true || str(it.deleted) == 'true') }.collect { Map x ->\n             Map rp = [id: str(x.id), author: str(x.author), words: str(x.words), madeOn: x.madeOn ?: 0]\n             // legal-review-comment.edit: (edited) and the people it mentions; a deleted reply is hidden at once\n             if (x.edited == true) rp.edited = true\n             List rm = asList(x.mentions).collect { Object q -> q instanceof Map ? str(((Map) q).personId) : str(q) }.findAll { it }\n             if (rm) rp.mentions = rm\n             rp }]\n  if (p.flagReason == true) c.flagReason = true\n  if (p.edited == true) c.edited = true\n  List cmn = asList(p.mentions).collect { Object q -> q instanceof Map ? str(((Map) q).personId) : str(q) }.findAll { it }\n  if (cmn) c.mentions = cmn\n  c\n}\nMap res = [history: history, comments: comments, readOnly: readOnly, citationsHidden: hideCites]\nif (answer != null) res.answer = answer\nif (detail != null) res.detail = detail\nresult = res\n}\nObject lcRet = lcMain()\nif (binding.hasVariable('result')) binding.setVariable('result', lcOut(binding.getVariable('result'), [], []))\nreturn lcOut(lcRet, [], [])\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        role: decideTheCallerS.result.role,
        readOnlyTable: decideTheCallerS.result.readOnly,
        notMine: decideTheCallerS.result.rowsNotMine.map((v) => v),
        ans: readTheCompactAnswer.objects.map((v) => v),
        det: readTheDetail.objects.map((v) => v),
        hist: readTheHistoryNewest.objects.map((v) => v),
        com: readTheCommentThreads.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      answer: putTheCardTogether.result.answer,
      detail: putTheCardTogether.result.detail,
      history: putTheCardTogether.result.history.map((v) => v),
      comments: putTheCardTogether.result.comments.map((v) => v),
      readOnly: putTheCardTogether.result.readOnly,
      citationsHidden: putTheCardTogether.result.citationsHidden,
    };
  },
);
