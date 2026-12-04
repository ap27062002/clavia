import { automation, callable, op, RUN, TRIGGER, and, eq, gt, isIn, lt, ne, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Answers",
    description: "Review Tables read 3 (readAnswers): the compact grid answers of the cells rowIds x columnIds (at most 5,000 cells a call), for the rows and columns in view. A cell with no answer is left out. Gated by LB | Review Table Access.",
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
          answers: {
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
          columnIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
        required: [
          "tableId",
          "rowIds",
          "columnIds",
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
    // Count the cells asked for
    const countTheCellsAsked = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      cells: `=IFERROR(LEN(${t.rowIds})*LEN(${t.columnIds}),0)`,
      rows: `=IFERROR(LEN(${t.rowIds}),0)`,
      cols: `=IFERROR(LEN(${t.columnIds}),0)`,
    }, { disableLogging: false });
    // Refuse an empty ask
    if (or(
      lt(countTheCellsAsked.rows, 1),
      lt(countTheCellsAsked.cols, 1),
    )) {
      // Callable
      return {
        success: false,
        reason: "BAD_INPUT",
        message: "Say which rows and columns.",
      };
    }
    // Refuse more than 5,000 cells
    if (and(
      gt(countTheCellsAsked.cells, 5000),
    )) {
      // Callable
      return {
        success: false,
        reason: "TOO_MANY",
        message: "Ask for at most 5,000 cells at a time.",
      };
    }
    // Read the answers of those cells
    const readTheAnswersOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_rowId", t.rowIds),
        isIn("properties_columnId", t.columnIds),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 5000,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.rowId",
        "properties.columnId",
        "properties.value",
        "properties.emptyKind",
        "properties.reviewState",
        "properties.needsReview",
        "properties.editedByHand",
        "properties.hasWaiting",
        "properties.hasTwo",
        "properties.num",
        "properties.date",
        "properties.cur",
        "properties.amt",
        "properties.opts",
        "properties.yn",
        "properties.updatedAt",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Make them compact
    const makeThemCompact = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          answers: {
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
        additionalProperties: false,
        properties: {
          recs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nList recs = (v('recs') ?: []) as List\nList answers = new ArrayList(recs.size())\nfor (Object o : recs) {\n  Map p = ((Map) o).properties instanceof Map ? (Map) ((Map) o).properties : [:]\n  Map a = [rowId: (p.rowId ?: '').toString(), columnId: (p.columnId ?: '').toString(), value: p.value == null ? '' : p.value.toString(),\n           emptyKind: (p.emptyKind ?: 'none').toString(), reviewState: (p.reviewState ?: 'not-yet-verified').toString(),\n           needsReview: p.needsReview == true, editedByHand: p.editedByHand == true, hasWaiting: p.hasWaiting == true, hasTwo: p.hasTwo == true,\n           updatedAt: p.updatedAt ?: 0]\n  if (p.num instanceof Number) a.num = p.num\n  if (p.date instanceof Number) a.date = p.date\n  if (p.cur) a.cur = p.cur.toString()\n  if (p.amt instanceof Number) a.amt = p.amt\n  if (p.opts instanceof List && !((List) p.opts).isEmpty()) a.opts = p.opts\n  if (p.yn) a.yn = p.yn.toString()\n  answers << a\n}\nresult = [answers: answers]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        recs: readTheAnswersOf.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      answers: makeThemCompact.result.answers.map((v) => v),
    };
  },
);
