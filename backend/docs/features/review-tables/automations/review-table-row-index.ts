import { automation, callable, op, RUN, TRIGGER, and, eq, gt, isIn, lt, ne, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Row Index",
    description: "Review Tables read 2 (readRowIndex / readIndexRows): the columnar index of the table's rows in position order, one chunk at a time (offset, limit up to 5,000), or just the rows a live event names (rowIds). Each column's cell states are one string with one letter per row ('.' = not run). Gated by LB | Review Table Access.",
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
          index: {
            type: "object",
            additionalProperties: true,
          },
          total: {
            type: "integer",
          },
          offset: {
            type: "integer",
          },
          limit: {
            type: "integer",
          },
          hasMore: {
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
          offset: {
            type: "integer",
            title: "first row of the chunk, in position order (default 0)",
          },
          limit: {
            type: "integer",
            title: "rows in the chunk, 1 to 5000 (default 2000)",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "live refresh: just these rows (at most 5000); offset and limit are ignored",
          },
        },
        required: [
          "tableId",
        ],
      },
    }),
  },
  (t) => {
    let readJustTheRows;
    let countTheTableS;
    let readOneChunkOf;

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
    // Work out the chunk asked for
    const workOutTheChunk = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      offset: `=IF(ISNUMBER(${t.offset}), MAX(0, INT(${t.offset})), 0)`,
      limit: `=IF(ISNUMBER(${t.limit}), INT(${t.limit}), 2000)`,
      n: `=IFERROR(LEN(${t.rowIds}),0)`,
    }, { disableLogging: false });
    // Refuse a chunk out of range
    if (or(
      gt(workOutTheChunk.n, 5000),
      gt(workOutTheChunk.limit, 5000),
      lt(workOutTheChunk.limit, 1),
    )) {
      // Callable
      return {
        success: false,
        reason: "TOO_MANY",
        message: "Ask for 1 to 5,000 rows at a time.",
      };
    }
    // Read the table's columns (their ids key the cell states)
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
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Condition
    if (and(
      gt(workOutTheChunk.n, 0),
    )) {
      // Read just the rows the live event names
      readJustTheRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
          isIn("id", t.rowIds),
          ne("properties_deleted", true),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_row",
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
          limit: 5000,
          offset: 0,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
        fields: [
          "id",
          "properties.position",
          "properties.name",
          "properties.fileKind",
          "properties.source",
          "properties.assigneeId",
          "properties.unreadable",
          "properties.noLongerInFolder",
          "properties.noLongerInRepository",
          "properties.cs",
          "properties.cm",
        ],
        includeTotalCount: false,
      }, { disableLogging: false });
    } else {
      // Count the table's rows
      countTheTableS = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
          ne("properties_deleted", true),
        ),
        object_type: "legal_review_row",
      }, { disableLogging: false });
      // Read one chunk of rows in position order
      readOneChunkOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
          ne("properties_deleted", true),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_row",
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
          limit: workOutTheChunk.limit,
          offset: workOutTheChunk.offset,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
        fields: [
          "id",
          "properties.position",
          "properties.name",
          "properties.fileKind",
          "properties.source",
          "properties.assigneeId",
          "properties.unreadable",
          "properties.noLongerInFolder",
          "properties.noLongerInRepository",
          "properties.cs",
          "properties.cm",
        ],
        includeTotalCount: false,
      }, { disableLogging: false });
    }
    // Build the columnar index in one step
    const buildTheColumnarIndex = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          index: {
            type: "object",
            additionalProperties: true,
          },
          total: {
            type: "integer",
          },
          offset: {
            type: "integer",
          },
          limit: {
            type: "integer",
          },
          hasMore: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          a: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          b: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          total: {
            type: "integer",
          },
          offset: {
            type: "string",
          },
          limit: {
            type: "string",
          },
          n: {
            type: "string",
          },
        },
      },
      code: "def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef toInt = { Object x -> if (x instanceof Number) return ((Number) x).intValue(); String s = x == null ? '' : x.toString().trim(); s ==~ /-?\\d+(\\.\\d+)?/ ? new BigDecimal(s).intValue() : 0 }\nList colIds = ((v('cols') ?: []) as List).collect { (it as Map).id.toString() }\nList recs = toInt(v('n')) > 0 ? ((v('a') ?: []) as List) : ((v('b') ?: []) as List)\nint n = recs.size()\nList ids = new ArrayList(n), position = new ArrayList(n), name = new ArrayList(n), fileKind = new ArrayList(n), source = new ArrayList(n)\nList assigneeId = new ArrayList(n), unreadable = new ArrayList(n), noLongerThere = new ArrayList(n)\nMap<String, StringBuilder> cs = [:]\nMap<String, List> cm = [:]\ncolIds.each { String c -> cs[c] = new StringBuilder(n); cm[c] = new ArrayList(n) }\nfor (Object o : recs) {\n  Map m = (Map) o\n  Map p = (m.properties instanceof Map) ? (Map) m.properties : [:]\n  ids << m.id.toString()\n  position << (p.position ?: 0)\n  name << (p.name == null ? '' : p.name.toString())\n  fileKind << (p.fileKind ?: 'pdf').toString()\n  source << (p.source ?: '').toString()\n  assigneeId << (p.assigneeId ? p.assigneeId.toString() : null)\n  unreadable << (p.unreadable == true)\n  noLongerThere << (p.noLongerInRepository == true ? 'repository' : (p.noLongerInFolder == true ? 'folder' : null))\n  Map rcs = (p.cs instanceof Map) ? (Map) p.cs : [:]\n  Map rcm = (p.cm instanceof Map) ? (Map) p.cm : [:]\n  for (String c : colIds) {\n    Object l = rcs.get(c)\n    String s = l == null ? '' : l.toString()\n    cs[c].append(s.length() > 0 ? s.charAt(0) : (char) 46)\n    Object k = rcm.get(c)\n    cm[c] << (k instanceof Number ? ((Number) k).intValue() : 0)\n  }\n}\nMap csOut = [:]\ncs.each { k, sb -> csOut[k] = sb.toString() }\nint total = toInt(v('n')) > 0 ? n : toInt(v('total'))\nint off = toInt(v('offset'))\nboolean hasMore = toInt(v('n')) > 0 ? false : (off + n < total)\nresult = [index: [ids: ids, position: position, name: name, fileKind: fileKind, source: source, assigneeId: assigneeId,\n                  unreadable: unreadable, noLongerThere: noLongerThere, cs: csOut, cm: cm], total: total, offset: toInt(v('n')) > 0 ? 0 : off, limit: toInt(v('limit')), hasMore: hasMore]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        total: countTheTableS.count,
        offset: workOutTheChunk.offset,
        limit: workOutTheChunk.limit,
        n: workOutTheChunk.n,
        cols: readTheTableS.objects.map((v) => v),
        a: readJustTheRows.objects.map((v) => v),
        b: readOneChunkOf.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      index: buildTheColumnarIndex.result.index,
      total: buildTheColumnarIndex.result.total,
      offset: buildTheColumnarIndex.result.offset,
      limit: buildTheColumnarIndex.result.limit,
      hasMore: buildTheColumnarIndex.result.hasMore,
    };
  },
);
