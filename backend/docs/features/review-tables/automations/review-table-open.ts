import { automation, callable, op, RUN, TRIGGER, and, eq, isIn, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Open",
    description: "Review Tables read 1 (openTable): the table with the caller's role, its columns in order, the caller's own view (or the default) and the readings waiting, running or stopped (until Read the other N starts), with read = the documents fully read (readRows). Gated by LB | Review Table Access.",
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
          table: {
            type: "object",
            additionalProperties: true,
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          view: {
            type: "object",
            additionalProperties: true,
          },
          readings: {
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
        },
        required: [
          "tableId",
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
    // The reading states still on the screen
    const theReadingStatesStill = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      openStates: [
        "waiting",
        "running",
        "stopped",
      ],
    }, { disableLogging: false });
    // Read the table's columns in order
    const readTheTableS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        ne("properties_deleted", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_position",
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
        "properties.name",
        "properties.prompt",
        "properties.answerType",
        "properties.options",
        "properties.position",
        "properties.preview",
        "properties.mentionedColumns",
        "properties.madeBy",
        "properties.fromTemplateId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the caller's own view of this table
    const readTheCallerS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_view_key", `${t.tableId}:${decideTheCallerS.result.myId}`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_view",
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
        "properties.wrap",
        "properties.widths",
        "properties.hiddenColumns",
        "properties.sort",
        "properties.filters",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the readings waiting, running or stopped (a stopped one shows until Read the other N starts), newest 50
    const readTheReadingsWaiting = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_state", theReadingStatesStill.openStates),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_startedOn",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 50,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.kind",
        "properties.state",
        "properties.total",
        "properties.columns",
        "properties.readRows",
        "properties.failed",
        "properties.restReadingId",
        "properties.startedOn",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Put the answer together
    const putTheAnswerTogether = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          table: {
            type: "object",
            additionalProperties: true,
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          view: {
            type: "object",
            additionalProperties: true,
          },
          readings: {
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
          table: {
            type: "object",
            additionalProperties: true,
          },
          role: {
            type: "string",
          },
          myId: {
            type: "string",
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          views: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          readings: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof Collection) ? (v as List) : [] }\ndef str = { Object v -> v == null ? '' : v.toString() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef num = { Object x -> x instanceof Number ? x : (str(x) ==~ /-?\\d+(\\.\\d+)?/ ? new BigDecimal(str(x)) : null) }\nMap tb = asMap(v('table'))\nMap table = [id: str(tb.id), name: str(tb.name), ownerId: str(tb.ownerId), status: str(tb.status) ?: 'active',\n             generalAccess: str(tb.generalAccess) ?: 'restricted', people: asList(tb.people), sources: asList(tb.sources),\n             lastUpdated: num(tb.lastUpdated) ?: 0, rowCount: num(tb.rowCount) ?: 0, myRole: str(v('role')), myId: str(v('myId'))]\nif (str(tb.chatId)) table.chatId = str(tb.chatId)\nList columns = asList(v('cols')).collect { Object o ->\n  Map m = asMap(o); Map p = asMap(m.properties)\n  Map c = [id: str(m.id), name: str(p.name), prompt: str(p.prompt), answerType: str(p.answerType) ?: 'free-text',\n           options: asList(p.options), position: num(p.position) ?: 0, preview: p.preview == true,\n           mentionedColumns: asList(p.mentionedColumns), madeBy: str(p.madeBy) ?: 'person']\n  if (str(p.fromTemplateId)) c.fromTemplateId = str(p.fromTemplateId)\n  c\n}\nMap vp = asMap(asMap(asList(v('views')) ? asList(v('views'))[0] : [:]).properties)\nMap filters = asMap(vp.filters)\nMap view = [wrap: vp.wrap == true, widths: asMap(vp.widths), hiddenColumns: asList(vp.hiddenColumns),\n            sort: (vp.sort instanceof Map && asMap(vp.sort).by) ? vp.sort : null,\n            filters: filters.join ? [join: str(filters.join) == 'or' ? 'or' : 'and', items: asList(filters.items)] : [join: 'and', items: []]]\n// legal-review-reading.start r.the-reading-row-with-stop, read-the-rest: read = documents fully read (readRows, kept by the\n// reading as it goes); a stopped reading shows until its Read the other N starts (restReadingId), oldest first\nList readings = asList(v('readings')).collect { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\n  .findAll { Map p -> !(str(p.state) == 'stopped' && str(p.restReadingId)) }\n  .sort { Map p -> num(p.startedOn) ?: 0 }\n  .collect { Map p ->\n    Map r = [readingId: p.id, kind: str(p.kind), state: str(p.state), read: num(p.readRows) ?: 0, total: num(p.total) ?: 0, columns: asList(p.columns)]\n    if (num(p.failed)) r.failed = num(p.failed)\n    r\n  }\nresult = [table: table, columns: columns, view: view, readings: readings]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        table: decideTheCallerS.result.table,
        role: decideTheCallerS.result.role,
        myId: decideTheCallerS.result.myId,
        cols: readTheTableS.objects.map((v) => v),
        views: readTheCallerS2.objects.map((v) => v),
        readings: readTheReadingsWaiting.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      table: putTheAnswerTogether.result.table,
      columns: putTheAnswerTogether.result.columns.map((v) => v),
      view: putTheAnswerTogether.result.view,
      readings: putTheAnswerTogether.result.readings.map((v) => v),
    };
  },
);
