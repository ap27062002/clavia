import { automation, callable, op, RUN, TRIGGER, and, each, eq, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Assign",
    description: "Review Tables: assigns rows to one person, or unassigns them with personId empty (legal-review-row.assign, unassign): owner, Edit and Legal Admins; Legal people only; a person with no access or View is given Review; keepAssigned leaves rows assigned to others; one History line on every answer of each row; 10 s Undo (takes back the Review it gave); live event. The person given rows, or each person whose rows are taken back, is emailed from legal's mailbox in the background (LB | Review Table Tell Assignee); the in-app notice comes later.",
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
          changed: {
            type: "number",
          },
          leftAsTheyWere: {
            type: "number",
          },
          gaveReview: {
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
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          personId: {
            type: "string",
            title: "empty = unassign",
          },
          keepAssigned: {
            type: "boolean",
            title: "leave rows assigned to someone else as they are",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    let thePersonAreThey;
    let thePersonSRoles;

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
    // Read who counts as Legal (legalAccess)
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
    // Is a person named? (empty = unassign)
    const isAPersonNamed = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      p: `=IF(ISBLANK(${t.personId}), "no", "yes")`,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(isAPersonNamed.p, "yes"),
    )) {
      // The person: are they a user here?
      thePersonAreThey = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
        projections: [
          "id",
          "name",
          "username",
        ],
        criteria: {
          field: "id",
          op: "IN",
          values: [
            `=IF(ISBLANK(${t.personId}), "-", ${t.personId})`,
          ],
        },
        applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
      }, { onError: "CONTINUE", disableLogging: false });
      // The person's roles in the Clavia app
      thePersonSRoles = op("standard_entities", "standard_entities_fetch_users_roles", {
        applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
        user: `=IF(ISBLANK(${t.personId}), "-", ${t.personId})`,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Read the rows
    const readTheRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        isIn("id", t.rowIds),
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
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the answers of those rows (one History line on each)
    const readTheAnswersOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        isIn("properties_rowId", t.rowIds),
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
      fields: [
        "id",
        "properties.answer_key",
        "properties.rowId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the assign
    const checkTheAssign = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          rowUpserts: {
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
          changed: {
            type: "number",
          },
          leftAsTheyWere: {
            type: "number",
          },
          gaveReview: {
            type: "boolean",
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
          tellKind: {
            type: "string",
          },
          tell: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasTell: {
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
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          personId: {
            type: "string",
          },
          keepAssigned: {
            type: "boolean",
          },
          legalAccess: {
            type: "object",
            additionalProperties: true,
          },
          users: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          personRoles: {
            type: "object",
            additionalProperties: true,
          },
          rows: {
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
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- a person sent with the call: are they a Legal person, and a Legal Admin? (only Legal people hold a role) ----\ndef personInfo = { String pid, Object usersOut, Object rolesOut ->\n  Map acc = asMap(v('legalAccess'))\n  List users = (usersOut instanceof Map) ? asList(asMap(usersOut).users) : asList(usersOut)\n  Map u = users.collect { asMap(it) }.find { str(it.id) == pid }\n  List rs = idsIn(asMap(rolesOut).userRoles)\n  boolean legal = rs.any { it in idsIn(acc.legalSideRoleIds) }\n  return [exists: u != null || !rs.isEmpty(), legal: legal, admin: legal && rs.any { it in idsIn(acc.adminRoleIds) }, name: u == null ? pid : (str(u.name) ?: str(u.username) ?: pid)]\n}\n// the role a person holds on this table (not the caller)\ndef roleOfPerson = { String pid, boolean pAdmin ->\n  if (str(table.ownerId) == pid) return 'owner'\n  if (pAdmin) return 'admin'\n  Map item = asList(table.people).collect { asMap(it) }.find { str(it.personId) == pid }\n  if (item != null) return str(item.role)\n  return str(table.generalAccess) == 'everyone-in-legal' ? 'view' : ''\n}\n// ---- end of person part ----\n\n// ---- LB | Review Table Assign (legal-review-row.assign, legal-review-row.unassign) ----\nif (who) return who\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins assign rows.')\nList ids = idsIn(v('rowIds'))\nif (!ids) return fail('BAD_INPUT', 'Say which rows to assign.')\nif (ids.size() > 10000) return fail('TOO_MANY', 'A table holds at most 10,000 documents.')\nString pid = str(v('personId'))\nList rows = recsOf(v('rows')).findAll { str(it.tableId) == str(table.id) && !isOn(it.deleted) && it.id in ids }\nif (!rows) return fail('NOT_FOUND', 'These documents are no longer in the table.')\nList people = asList(table.people).collect { asMap(it) }\nboolean gaveReview = false\nString pname = ''\nif (pid) {\n  Map pi = personInfo(pid, v('users'), v('personRoles'))\n  if (!pi.exists) return fail('NOT_FOUND', 'No one matches.')\n  pname = pi.name\n  if (!pi.legal) return fail('BAD_INPUT', pi.name + ' isn’t on the Legal team, so they can’t be added.')\n  String pr = roleOfPerson(pid, pi.admin)\n  // r.a-person-without-review-is-asked-about-and-given-it: no access or View -> Review (the browser asks first)\n  if (!(pr in ['owner', 'admin', 'edit', 'review'])) {\n    people = people.findAll { str(it.personId) != pid } + [[personId: pid, role: 'review']]\n    gaveReview = true\n  }\n}\n// with keepAssigned (the toolbar with nothing ticked) a row assigned to someone else is left as it was\nboolean keep = isOn(v('keepAssigned'))\nList left = keep ? rows.findAll { str(it.assigneeId) && str(it.assigneeId) != pid } : []\nList take = rows.findAll { !(it in left) && str(it.assigneeId) != pid }\nMap keysByRow = [:]\nrecsOf(v('answers')).each { a -> String r = str(a.rowId); if (!keysByRow[r]) keysByRow[r] = []; keysByRow[r] << (str(a.answer_key) ?: a.id) }\nList rowUp = [], events = [], undoEvents = [], rowSets = []\nfor (Map r in take) {\n  rowUp << [id: r.id, updateFields: [pid ? setF('assigneeId', pid) : unsetF('assigneeId'), setF('updatedAt', now)]]\n  String prev = str(r.assigneeId)\n  rowSets << [id: r.id, fields: [assigneeId: prev ?: null], keys: ['assigneeId']]\n  for (String k in (keysByRow[r.id] ?: [])) {\n    events << ev(k, pid ? 'assigned' : 'removed-the-assignment', pid ? [to: pid, toName: pname] : [from: prev])\n    undoEvents << [answerKey: k, kind: prev ? 'assigned' : 'removed-the-assignment', detail: prev ? [to: prev, undo: true] : [from: pid, undo: true]]\n  }\n}\nString token = uuid('u_')\nMap payload = [rowSets: rowSets, undoEvents: undoEvents, liveKind: 'rows', rows: take.collect { it.id }]\nList tableUp = []\nif (gaveReview) {\n  payload.tableSets = [people: asList(table.people)]\n  tableUp << [id: str(table.id), updateFields: [setF('people', people)]]\n}\nreturn [ok: true, rowUpserts: rowUp, tableUpserts: tableUp, events: events, undos: [undoRec(token, 'assign', payload)], undoToken: token, undoRef: token,\n        changed: take.size(), leftAsTheyWere: left.size(), gaveReview: gaveReview, rows: take.collect { it.id }, cols: [],\n        // who is told (legal-review-row.tell-the-assignee, legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email): the new assignee, or each person whose rows were taken back\n        tellKind: pid ? 'assign' : 'unassign',\n        tell: pid ? (take ? [[to: pid, n: take.size()]] : []) : take.findAll { str(it.assigneeId) }.groupBy { str(it.assigneeId) }.collect { k, l -> [to: k, n: l.size()] },\n        hasTell: take.size() > 0]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        rowIds: t.rowIds.map((v) => v),
        personId: t.personId,
        keepAssigned: t.keepAssigned,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        users: thePersonAreThey.users.map((v) => v),
        personRoles: thePersonSRoles,
        rows: readTheRows.objects.map((v) => v),
        answers: readTheAnswersOf.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheAssign.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheAssign.result.reason,
        message: checkTheAssign.result.message,
      };
    }
    // Keep what Undo needs (10 s)
    for (const keepWhatUndoNeed of each(checkTheAssign.result.undos, {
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
    // Give Review when needed
    for (const giveReviewWhenNeeded of each(checkTheAssign.result.tableUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_table",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: giveReviewWhenNeeded.map((v) => ({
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
    // Set the assignee
    for (const setTheAssignee of each(checkTheAssign.result.rowUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: setTheAssignee.map((v) => ({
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
    // Write the History lines
    for (const writeTheHistoryLine of each(checkTheAssign.result.events, {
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
        rows: checkTheAssign.result.rows.map((v) => v),
        cols: checkTheAssign.result.cols.map((v) => v),
        kind: "rows",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Tell who now has the rows, or who lost them (LB | Review Table Tell Assignee), in the background; email only, the in-app notice comes later
    if (and(
      eq(checkTheAssign.result.hasTell, true),
    )) {
      // Callable
      op("callables", "callables_call_automation", {
        automationId: "6b11c8c452d0f03f2914894e",
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          by: RUN.userId,
          kind: checkTheAssign.result.tellKind,
          tell: checkTheAssign.result.tell.map((v) => ({
            to: v.to,
            n: v.n,
          })),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      success: true,
      undoToken: checkTheAssign.result.undoToken,
      undoRef: checkTheAssign.result.undoRef,
      changed: checkTheAssign.result.changed,
      leftAsTheyWere: checkTheAssign.result.leftAsTheyWere,
      gaveReview: checkTheAssign.result.gaveReview,
    };
  },
);
