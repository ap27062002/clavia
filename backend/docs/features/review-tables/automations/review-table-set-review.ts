import { automation, callable, op, RUN, TRIGGER, and, each, eq, isIn, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Set Review",
    description: "Review Tables: verify, unverify, flag or remove the flag on a list of answers (legal-review-answer.verify, unverify, flag, remove-flag). Only rows the caller may review; Not run, Unreadable, generating and two-answer cells are left; one History line per answer changed; 10 s Undo for verify and unverify; a list (the document view's Verify all) lands all or none: if one write fails every written answer is put back and it answers FAILED (legal-review-answer.verify-all.r.all-the-answers-land-or-none); live event.",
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
          changed: {
            type: "number",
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
          cells: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              properties: {
                rowId: {
                  type: "string",
                },
                columnId: {
                  type: "string",
                },
              },
            },
          },
          act: {
            type: "string",
            title: "verify | unverify | flag | unflag",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // The answers asked for
    const theAnswersAskedFor = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          n: {
            type: "number",
          },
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
          cells: {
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
          v_cells: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_columnId: {
            type: "string",
          },
          v_rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      code: "// ---- first step of a many-answer act: the keys and rows asked for (no access yet; the decision step checks it) ----\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef vCells = binding.hasVariable('v_cells') ? binding.getVariable('v_cells') : null\ndef vCol = binding.hasVariable('v_columnId') ? binding.getVariable('v_columnId') : null\ndef vRows = binding.hasVariable('v_rowIds') ? binding.getVariable('v_rowIds') : null\nList cells = (vCells instanceof Collection ? vCells : []).collect { Object c -> c instanceof Map ? [rowId: str(c.rowId), columnId: str(c.columnId)] : null }.findAll { it && it.rowId && it.columnId }.unique()\nString colOne = str(vCol)\nif (colOne) cells = (vRows instanceof Collection ? vRows : []).collect { str(it) }.findAll { it }.unique().collect { [rowId: it, columnId: colOne] }\nresult = [n: cells.size(), keys: cells.collect { it.rowId + ':' + it.columnId }, rowIds: cells.collect { it.rowId }.unique(), cells: cells]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_cells: t.cells.map((v) => v),
        v_columnId: "",
        v_rowIds: [],
      },
    }, { disableLogging: false });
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
    // Read the rows
    const readTheRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        isIn("id", theAnswersAskedFor.result.rowIds),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.tableId",
        "properties.deleted",
        "properties.assigneeId",
        "properties.unreadable",
        "properties.cs",
        "properties.name",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the columns
    const readTheColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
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
    // Read the answers
    const readTheAnswers = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", theAnswersAskedFor.result.keys),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the answer details
    const readTheAnswerDetails = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_answer_key", theAnswersAskedFor.result.keys),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer_detail",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.answer_key",
        "properties.verifiedBy",
        "properties.verifiedOn",
        "properties.flaggedBy",
        "properties.twoAnswers",
        "properties.waitingReading",
        "properties.claviasReading",
        "properties.rerunOutcome",
        "properties.reasoning",
        "properties.citations",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check each answer and work out the change
    const checkEachAnswerAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          changed: {
            type: "number",
          },
          twoLeft: {
            type: "number",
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
          any: {
            type: "boolean",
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
          act: {
            type: "string",
          },
          cells: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          answers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          details: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, for the signed-in caller (__RUN__ userId)\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- answers: the cell letter, the answer as the browser reads it (CellAnswer), and a snapshot for Undo ----\ndef letterOf = { Map a ->\n  if (a == null) return '.'\n  if (isOn(a.hasWaiting)) return 'W'\n  if (str(a.reviewState) == 'verified') return 'V'\n  if (str(a.reviewState) == 'flagged') return 'F'\n  if (isOn(a.needsReview)) return 'N'\n  if (str(a.emptyKind) == 'not-found') return 'n'\n  if (str(a.emptyKind) == 'not-applicable') return 'x'\n  return 'A'\n}\nList ANSWER_FIELDS = ['value', 'emptyKind', 'reviewState', 'needsReview', 'editedByHand', 'hasWaiting', 'hasTwo', 'num', 'date', 'cur', 'amt', 'opts', 'yn', 'readingId', 'updatedAt']\nList TYPED_KEYS = ['num', 'date', 'cur', 'amt', 'opts', 'yn']\nList DETAIL_FIELDS = ['reasoning', 'citations', 'twoAnswers', 'waitingReading', 'claviasReading', 'rerunOutcome', 'verifiedBy', 'verifiedOn', 'flaggedBy']\ndef cellOut = { Map a ->\n  if (a == null) return null\n  Map o = [rowId: str(a.rowId), columnId: str(a.columnId), value: a.value == null ? '' : a.value.toString(), emptyKind: str(a.emptyKind) ?: 'none',\n           reviewState: str(a.reviewState) ?: 'not-yet-verified', needsReview: isOn(a.needsReview), editedByHand: isOn(a.editedByHand),\n           hasWaiting: isOn(a.hasWaiting), hasTwo: isOn(a.hasTwo), updatedAt: numOr(a.updatedAt, 0L)]\n  TYPED_KEYS.each { k -> if (a[k] != null && a[k] != '' && !(a[k] instanceof Collection && ((Collection) a[k]).isEmpty())) o[k] = a[k] }\n  o\n}\n// the fields of a stored answer / detail that an Undo puts back exactly (absent = unset)\ndef snapAnswer = { Map a -> a == null ? null : ANSWER_FIELDS.collectEntries { k -> [k, a[k]] }.findAll { k, x -> x != null } }\ndef snapDetail = { Map d -> d == null ? [:] : DETAIL_FIELDS.collectEntries { k -> [k, d[k]] }.findAll { k, x -> x != null } }\n// update fields that make a stored record hold exactly these values (others in the list unset)\ndef exactFields = { List names, Map vals -> names.collect { k -> (vals != null && vals[k] != null) ? setF(k, vals[k]) : unsetF(k) } }\n// a whole answer upsert by key (answer_key is the primary key, so the record id is the key)\ndef answerUpsert = { String key, Map row, Map col, Map vals -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id))] + exactFields(ANSWER_FIELDS, vals)] }\ndef detailUpsert = { String key, Map row, Map col, List fields -> [id: key, updateFields: [setF('answer_key', key), setF('tableId', str(table.id)), setF('rowId', str(row.id)), setF('columnId', str(col.id)), setF('updatedAt', now)] + fields] }\n// row.cs.<col> by path (spike rule 1): '.' = Not run, so the key goes\ndef csField = { String colId, String letter -> letter == '.' ? [fieldName: 'properties.cs.' + colId, actionType: 'UNSET', setValue: ''] : [fieldName: 'properties.cs.' + colId, actionType: 'SET', setValue: letter] }\ndef rowCs = { String rowId, Map letters -> [id: rowId, updateFields: letters.collect { c, l -> csField(c.toString(), l.toString()) } + [setF('updatedAt', now)]] }\n// what Undo puts back on one cell: the listed answer and detail fields as they were (null = was not set), and the letter\ndef undoCellOf = { String key, String rowId, String colId, Map oldA, Map oldD, String letter, List aFields, List dFields ->\n  [key: key, rowId: rowId, columnId: colId, existed: oldA != null,\n   a: aFields.collectEntries { k -> [k, oldA == null ? null : oldA[k]] }, d: dFields.collectEntries { k -> [k, oldD == null ? null : oldD[k]] }, letter: letter ?: '.']\n}\n// path update fields from a {field: value|null} map (null unsets)\ndef pathFields = { Map m -> m.collect { k, x -> x == null ? unsetF(k.toString()) : setF(k.toString(), x) } }\n// ---- end of answers part ----\n\n// ---- LB | Review Table Set Review (legal-review-answer.verify, unverify, flag, remove-flag) ----\nif (who) return who\nString act = str(v('act'))\nif (!(act in ['verify', 'unverify', 'flag', 'unflag'])) return fail('BAD_INPUT', 'Say verify, unverify, flag or unflag.')\nList cells = asList(v('cells')).collect { asMap(it) }\nif (!cells) return fail('BAD_INPUT', 'Say which answers.')\nif (cells.size() > 10000) return fail('TOO_MANY', 'At most 10,000 answers at a time.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayReviewSome) return fail('NOT_ALLOWED', 'You can’t review answers in this table.')\nMap rows = recsOf(v('rows')).findAll { str(it.tableId) == str(table.id) && !isOn(it.deleted) }.collectEntries { [(it.id): it] }\nMap cols = recsOf(v('cols')).findAll { !isOn(it.deleted) }.collectEntries { [(it.id): it] }\nMap ans = recsOf(v('answers')).collectEntries { [(str(it.answer_key) ?: it.id): it] }\nMap dets = recsOf(v('details')).collectEntries { [(str(it.answer_key) ?: it.id): it] }\nint allowed = 0, two = 0, gone = 0\nList ansUp = [], detUp = [], events = [], undoCells = [], doneRows = [], doneCols = [], out = []\nMap letters = [:] // rowId -> {colId: letter}\nfor (c in cells) {\n  Map row = rows[c.rowId]; Map col = cols[c.columnId]\n  if (row == null || col == null) { gone++; continue }\n  if (!mayReviewRow(row)) continue\n  allowed++\n  String key = akey(row.id, col.id)\n  Map a = ans[key]\n  String letter = (asMap(row.cs)[col.id] ?: '.').toString()\n  // Not run, Unreadable and a reading in progress are not reviewed (r.unreadable-cells-are-not-reviewed)\n  if (a == null || isOn(row.unreadable) || letter == 'G') continue\n  String rs = str(a.reviewState) ?: 'not-yet-verified'\n  Map na = [:], nd = [:]\n  String kind = null\n  if (act == 'verify') {\n    if (isOn(a.hasTwo)) { two++; continue } // r.off-on-two-possible-answers\n    if (rs == 'verified') continue\n    na = [reviewState: 'verified', needsReview: false]; nd = [verifiedBy: me, verifiedOn: now, flaggedBy: null]\n    kind = rs == 'flagged' ? 'verified-and-removed-the-flag' : 'verified'\n  } else if (act == 'unverify') {\n    if (rs != 'verified') continue\n    na = [reviewState: 'not-yet-verified', needsReview: false]; nd = [verifiedBy: null, verifiedOn: null]\n    kind = 'removed-the-verification'\n  } else if (act == 'flag') {\n    if (rs == 'flagged') continue\n    na = [reviewState: 'flagged', needsReview: false]; nd = [flaggedBy: me, verifiedBy: null, verifiedOn: null]\n    kind = rs == 'verified' ? 'flagged-and-removed-the-verification' : 'flagged'\n  } else {\n    if (rs != 'flagged') continue\n    na = [reviewState: 'not-yet-verified', needsReview: false]; nd = [flaggedBy: null]\n    kind = 'removed-the-flag'\n  }\n  na.updatedAt = now\n  Map after = a + na\n  undoCells << undoCellOf(key, row.id, col.id, a, dets[key], letter, ['reviewState', 'needsReview', 'updatedAt'], ['verifiedBy', 'verifiedOn', 'flaggedBy'])\n  ansUp << [id: key, updateFields: pathFields(na)]\n  detUp << detailUpsert(key, row, col, pathFields(nd))\n  if (!letters[row.id]) letters[row.id] = [:]\n  letters[row.id][col.id] = letterOf(after)\n  events << ev(key, kind, [:])\n  doneRows << row.id; doneCols << col.id\n  out << cellOut(after)\n}\nif (!allowed) return fail(gone == cells.size() ? 'NOT_FOUND' : 'NOT_ALLOWED', gone == cells.size() ? 'These answers are no longer in the table.' : 'You can only review rows assigned to you.')\nif (!out && two) return fail('BAD_INPUT', two == 1 ? 'One answer has two possible answers; pick one first.' : two + ' answers have two possible answers; pick one for each first.')\nString token = out && act in ['verify', 'unverify'] ? uuid('u_') : ''\nList undos = token ? [undoRec(token, 'answers', [cells: undoCells, rows: doneRows.unique(), cols: doneCols.unique()])] : []\n// all or none: what puts every written cell back if one write fails (the snapshot Undo keeps)\nList rbAns = undoCells.collect { Map c -> [id: c.key, updateFields: pathFields(asMap(c.a))] }\nList rbDet = undoCells.collect { Map c -> [id: c.key, updateFields: pathFields(asMap(c.d)) + [setF('updatedAt', now)]] }\nList rbRows = undoCells.groupBy { it.rowId }.collect { r, List cs -> rowCs(r.toString(), cs.collectEntries { [(it.columnId): it.letter] }) }\nreturn [ok: true, rbAns: rbAns, rbDet: rbDet, rbRows: rbRows, changed: out.size(), twoLeft: two, ansUpserts: ansUp, detailUpserts: detUp, rowUpserts: letters.collect { r, m -> rowCs(r.toString(), m) },\n        events: events, undos: undos, undoToken: token, undoRef: token, rows: doneRows.unique(), cols: doneCols.unique(), any: out.size() > 0]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        act: t.act,
        cells: theAnswersAskedFor.result.cells.map((v) => v),
        rows: readTheRows.objects.map((v) => v),
        cols: readTheColumns.objects.map((v) => v),
        answers: readTheAnswers.objects.map((v) => v),
        details: readTheAnswerDetails.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkEachAnswerAnd.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkEachAnswerAnd.result.reason,
        message: checkEachAnswerAnd.result.message,
      };
    }
    // All or none: set when one write fails
    const allOrNoneSet = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      failed: "no",
    }, { disableLogging: false });
    // Save the answers (path fields)
    for (const saveTheAnswersPath of each(checkEachAnswerAnd.result.ansUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveTheAnswersPath.map((v) => ({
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
      }, { onError: "CONTINUE", retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
      // A write that did not land
      if (and(
        ne(storageByUnifyapps.success, true),
      )) {
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: allOrNoneSet.failed,
              value: "yes",
            },
          ],
        }, { disableLogging: false });
      }
    }
    // Save the details
    for (const saveTheDetail of each(checkEachAnswerAnd.result.detailUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps2 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_answer_detail",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveTheDetail.map((v) => ({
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
      }, { onError: "CONTINUE", retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
      // A write that did not land
      if (and(
        ne(storageByUnifyapps2.success, true),
      )) {
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: allOrNoneSet.failed,
              value: "yes",
            },
          ],
        }, { disableLogging: false });
      }
    }
    // Set the cell letters on the rows (path writes)
    for (const setTheCellLetter of each(checkEachAnswerAnd.result.rowUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps3 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: setTheCellLetter.map((v) => ({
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
      }, { onError: "CONTINUE", retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
      // A write that did not land
      if (and(
        ne(storageByUnifyapps3.success, true),
      )) {
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: allOrNoneSet.failed,
              value: "yes",
            },
          ],
        }, { disableLogging: false });
      }
    }
    // One write failed: put back every answer as it was, and change nothing
    if (and(
      eq(allOrNoneSet.failed, "yes"),
    )) {
      // Loop
      for (const loop of each(checkEachAnswerAnd.result.rbAns, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: loop.map((v) => ({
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
        }, { onError: "CONTINUE", retryConfig: {
          captureRetries: false,
          count: 2,
          enabled: true,
          initialDelay: 300,
        }, disableLogging: false });
      }
      // Loop
      for (const loop2 of each(checkEachAnswerAnd.result.rbDet, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_answer_detail",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: loop2.map((v) => ({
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
        }, { onError: "CONTINUE", retryConfig: {
          captureRetries: false,
          count: 2,
          enabled: true,
          initialDelay: 300,
        }, disableLogging: false });
      }
      // Loop
      for (const loop3 of each(checkEachAnswerAnd.result.rbRows, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_row",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: loop3.map((v) => ({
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
        }, { onError: "CONTINUE", retryConfig: {
          captureRetries: false,
          count: 2,
          enabled: true,
          initialDelay: 300,
        }, disableLogging: false });
      }
      // Callable
      return {
        success: false,
        reason: "FAILED",
        message: "The answers could not be changed.",
      };
    }
    // Write the History lines
    for (const writeTheHistoryLine of each(checkEachAnswerAnd.result.events, {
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
    // Keep what Undo needs (10 s)
    for (const keepWhatUndoNeed of each(checkEachAnswerAnd.result.undos, {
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
    // Condition
    if (and(
      eq(checkEachAnswerAnd.result.any, true),
    )) {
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
          rows: checkEachAnswerAnd.result.rows.map((v) => v),
          cols: checkEachAnswerAnd.result.cols.map((v) => v),
          kind: "cells",
        },
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      success: true,
      changed: checkEachAnswerAnd.result.changed,
      undoToken: checkEachAnswerAnd.result.undoToken,
      undoRef: checkEachAnswerAnd.result.undoRef,
    };
  },
);
