import { automation, callable, op, TRIGGER, and, eq, isIn, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table List",
    description: "Review Tables list screen (feat.review-tables-list): the tables this person may see - their own, those shared with them, every Active table open to everyone in Legal, every table for a Legal Admin; Archived only for the owner and Legal Admins - filtered by status view, owners, Last updated and search (name or owner's name), sorted, with the status and owner counts. Legal people only.",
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
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          counts: {
            type: "object",
            additionalProperties: true,
          },
          archivedOffered: {
            type: "boolean",
          },
          myId: {
            type: "string",
          },
          isLegalAdmin: {
            type: "boolean",
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          view: {
            type: "string",
            title: "all (default) | active | archived",
          },
          ownerIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "owners ticked in the Owner menu; several mean OR",
          },
          search: {
            type: "string",
            title: "matches the table's name or its owner's name, either case",
          },
          lastUpdated: {
            type: "string",
            title: "this-week | this-month | past-3-months | older | custom (with lastUpdatedFrom / lastUpdatedTo) | empty",
          },
          lastUpdatedFrom: {
            type: "number",
            title: "custom range start, epoch ms",
          },
          lastUpdatedTo: {
            type: "number",
            title: "custom range end, epoch ms",
          },
          sort: {
            type: "object",
            additionalProperties: true,
            title: "{field: name|status|documents|source|owner|lastUpdated, dir: asc|desc}; default lastUpdated desc",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Check the caller is Legal
    const checkTheCallerIs = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: "",
        legalOnly: true,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Refuse a caller who is not Legal
    if (and(
      ne(checkTheCallerIs.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheCallerIs.reason,
        message: checkTheCallerIs.message,
      };
    }
    // Read every table, newest change first
    const readEveryTableNewest = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_lastUpdated",
          order: "DESC",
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
        "properties.name",
        "properties.ownerId",
        "properties.status",
        "properties.people",
        "properties.generalAccess",
        "properties.sources",
        "properties.lastUpdated",
        "properties.rowCount",
        "properties.chatId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the owners' names; a failed read leaves the names blank
    const readTheOwnersNames = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "name",
      ],
      criteria: {
        op: "IN",
        field: "id",
        values: readEveryTableNewest.objects.map((v) => v.properties.ownerId),
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // The new files waiting in each table's watched folders (legal-review-watched-folder.notice-changes)
    const theNewFilesWaiting = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ids: {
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
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def l = binding.hasVariable('tables') ? binding.getVariable('tables') : []\nList ids = ((l instanceof Collection) ? l : []).findAll { it instanceof Map && it.id }.collect { it.id.toString() }\nreturn [ids: ids ?: ['-']]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        tables: readEveryTableNewest.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Storage by UnifyApps
    const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_tableId", theNewFilesWaiting.result.ids),
        eq("properties_watching", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_watched_folder",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 5000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.tableId",
        "properties.newFiles",
      ],
      includeTotalCount: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Keep what the person may see, filter, sort and count
    const keepWhatThePerson = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          counts: {
            type: "object",
            additionalProperties: true,
          },
          archivedOffered: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          myId: {
            type: "string",
          },
          admin: {
            type: "boolean",
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          users: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          view: {
            type: "string",
          },
          ownerIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          search: {
            type: "string",
          },
          lastUpdated: {
            type: "string",
          },
          from: {
            type: "number",
          },
          to: {
            type: "number",
          },
          sort: {
            type: "object",
            additionalProperties: true,
          },
          folders: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof Collection) ? (v as List) : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numL = { Object x -> x instanceof Number ? ((Number) x).longValue() : (str(x) ==~ /-?\\d+(\\.\\d+)?/ ? new BigDecimal(str(x)).longValue() : 0L) }\nString me = str(v('myId')); boolean admin = v('admin') == true\nMap names = [:]\nasList(v('users')).each { def u -> try { names[str(u.id)] = str(u.name) } catch (Exception e) {} }\nMap WORDS = [upload: 'Uploaded', repository: 'Repository', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', onedrive: 'OneDrive', dropbox: 'Dropbox']\n// who may see a table (legal-review-table.c.may-see): owner, Legal Admin, an item of people, or Everyone in Legal (as View); Archived only owner and Legal Admins\n// N new beside the name: the new files of the table's watched folders, for who may add documents (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)\nMap newBy = [:]\nasList(v('folders')).each { Object o -> Map p = asMap(asMap(o).properties); String tid = str(p.tableId); if (tid) newBy[tid] = (newBy[tid] ?: 0) + asList(p.newFiles).size() }\nList visible = []\nasList(v('tables')).each { Object o ->\n  Map m = asMap(o); Map p = asMap(m.properties)\n  String tOwner = str(p.ownerId); String status = str(p.status) ?: 'active'\n  String role = ''\n  if (tOwner == me) role = 'owner'\n  else if (admin) role = 'admin'\n  else {\n    Map it2 = asList(p.people).collect { asMap(it) }.find { str(it.personId) == me }\n    if (it2 != null && str(it2.role) in ['edit', 'review', 'view']) role = str(it2.role)\n    else if (str(p.generalAccess) == 'everyone-in-legal') role = 'view'\n  }\n  if (!role) return\n  if (status == 'archived' && !(role in ['owner', 'admin'])) return\n  List srcs = asList(p.sources).collect { str(it) }\n  long lu = numL(p.lastUpdated)\n  visible << [id: str(m.id), name: str(p.name), status: status, statusLabel: status == 'archived' ? 'Archived' : 'Active',\n              source: srcs.collect { WORDS[it] ?: it }.join(', '), sources: srcs, documents: numL(p.rowCount),\n              ownerId: tOwner, ownerName: names[tOwner] ?: '', lastUpdated: lu,\n              lastUpdatedIso: lu > 0 ? java.time.Instant.ofEpochMilli(lu).toString() : '', newCount: (status == 'active' && role in ['owner', 'admin', 'edit']) ? (newBy[str(m.id)] ?: 0) : 0, myRole: role,\n              chatId: str(p.chatId)]\n}\nMap counts = [all: visible.size(), active: visible.count { it.status == 'active' }, archived: visible.count { it.status == 'archived' }]\nMap byOwner = [:]\nvisible.each { Map r -> byOwner[r.ownerId] = (byOwner[r.ownerId] ?: 0) + 1 }\nList ownersList = byOwner.collect { k, n -> [id: k, name: names[k] ?: '', count: n] }\nownersList.sort { a, b -> a.id == me ? -1 : (b.id == me ? 1 : (a.name.toLowerCase() <=> b.name.toLowerCase())) }\ncounts.owners = ownersList\nboolean archivedOffered = admin || visible.any { it.status == 'archived' && it.ownerId == me }\nString view = str(v('view')) ?: 'all'\nList ownerIds = asList(v('ownerIds')).collect { str(it) }.findAll { it }\nString q = str(v('search')).toLowerCase()\nString lu = str(v('lastUpdated'))\nlong now = System.currentTimeMillis(); long DAY = 86400000L\nlong from = numL(v('from')), to = numL(v('to'))\ndef inWindow = { long at ->\n  double days = (now - at) / (double) DAY\n  switch (lu) {\n    case 'this-week': return days <= 7\n    case 'this-month': return days <= 31\n    case 'past-3-months': return days <= 92\n    case 'older': return days > 92\n    case 'custom': return (from <= 0 || at >= from) && (to <= 0 || at <= to)\n    default: return true\n  }\n}\nList rows = visible.findAll { Map r ->\n  (view == 'all' || r.status == view) && (!ownerIds || r.ownerId in ownerIds) && inWindow(r.lastUpdated as long) &&\n  (!q || (r.name + ' ' + r.ownerName).toLowerCase().contains(q))\n}\nMap sort = asMap(v('sort'))\nString field = str(sort.field) ?: 'lastUpdated'; boolean desc = sort.field ? str(sort.dir) == 'desc' : true\nMap KEY = [name: { Map r -> r.name.toLowerCase() }, status: { Map r -> r.status == 'active' ? 0 : 1 }, documents: { Map r -> r.documents },\n           source: { Map r -> r.source.toLowerCase() }, owner: { Map r -> r.ownerName.toLowerCase() }, lastUpdated: { Map r -> r.lastUpdated }]\ndef key = KEY[field] ?: KEY.lastUpdated\nrows.sort { a, b -> int c = key(a) <=> key(b); if (desc) c = -c; c != 0 ? c : (b.lastUpdated <=> a.lastUpdated) }\nresult = [rows: rows, counts: counts, archivedOffered: archivedOffered]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        myId: checkTheCallerIs.myId,
        admin: checkTheCallerIs.isLegalAdmin,
        view: t.view,
        search: t.search,
        lastUpdated: t.lastUpdated,
        from: t.lastUpdatedFrom,
        to: t.lastUpdatedTo,
        sort: t.sort,
        tables: readEveryTableNewest.objects.map((v) => v),
        users: readTheOwnersNames.users.map((v) => v),
        ownerIds: t.ownerIds.map((v) => v),
        folders: storageByUnifyapps.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      rows: keepWhatThePerson.result.rows.map((v) => v),
      counts: keepWhatThePerson.result.counts,
      archivedOffered: keepWhatThePerson.result.archivedOffered,
      myId: checkTheCallerIs.myId,
      isLegalAdmin: checkTheCallerIs.isLegalAdmin,
    };
  },
);
