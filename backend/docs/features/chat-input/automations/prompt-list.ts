import { automation, callable, op, RUN, TRIGGER, and, eq, ne, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Prompt List",
    description: "The chat prompt library for the caller (book chat-thread.use-the-prompt-library): house prompts, their own, and prompts shared with them, less the ones they hid and the house prompts a copy replaces; pinned first by pin time, the rest by name. Legal side only.",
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
        required: [],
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
          pinned: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              title: "{id,name,body,kind,scope,people?,isOwner,canEdit,canDelete,pinned,replacesId,updatedAt}",
            },
          },
          rest: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              title: "{id,name,body,kind,scope,people?,isOwner,canEdit,canDelete,pinned,replacesId,updatedAt}",
            },
          },
          cursor: {
            type: "string",
            title: "Pass back for the next page; empty when there is none",
          },
          total: {
            type: "integer",
            title: "How many rows rest holds in all",
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          search: {
            type: "string",
            title: "Case-insensitive words to find in a name or body",
          },
          cursor: {
            type: "string",
            title: "From the last page's cursor; empty for the first page",
          },
          limit: {
            type: "integer",
            default: 50,
            title: "Rows of rest per page (1-200, 50 by default)",
          },
        },
      },
    }),
  },
  (t) => {
    // Read who counts as Legal (legal_intake_settings.legalAccess)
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
        limit: 1,
        paginateBy: "OFFSET",
      },
      fields: [
        "id",
        "properties.legalAccess",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the caller's roles in the Clavia app
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the prompts that can reach the caller (the visibility rule is checked again in code)
    const readThePromptsThat = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        ne("properties_deleted", true),
        or(
          eq("properties_kind", "house"),
          eq("properties_ownerId", RUN.userId),
          eq("properties_scope", "EVERYONE"),
          eq("properties_people", RUN.userId),
        ),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_prompt",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 5000,
        paginateBy: "OFFSET",
      },
      fields: [
        "id",
        "properties.name",
        "properties.body",
        "properties.kind",
        "properties.ownerId",
        "properties.scope",
        "properties.people",
        "properties.replacesId",
        "properties.deleted",
        "properties.sharedAt",
        "properties.createdAt",
        "properties.updatedAt",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the caller's pins and hidden marks
    const readTheCallerS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_userId", RUN.userId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_prompt_user_state",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 5000,
        paginateBy: "OFFSET",
      },
      fields: [
        "id",
        "properties.stateKey",
        "properties.promptId",
        "properties.userId",
        "properties.pinned",
        "properties.pinnedAt",
        "properties.hidden",
        "properties.updatedAt",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Check the caller, and build the library: hidden and replaced prompts left out, pinned first
    const checkTheCallerAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          pinned: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              title: "{id,name,body,kind,scope,people?,isOwner,canEdit,canDelete,pinned,replacesId,updatedAt}",
            },
          },
          rest: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              title: "{id,name,body,kind,scope,people?,isOwner,canEdit,canDelete,pinned,replacesId,updatedAt}",
            },
          },
          cursor: {
            type: "string",
          },
          total: {
            type: "integer",
          },
        },
        required: [],
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          anon: {
            type: "string",
          },
          legalAccess: {
            type: "object",
            additionalProperties: true,
          },
          roles: {
            type: "array",
            items: {
              type: "string",
            },
          },
          userId: {
            type: "string",
          },
          prompts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          states: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          search: {
            type: "string",
          },
          cursor: {
            type: "string",
          },
          limit: {
            type: "integer",
          },
        },
        required: [],
      },
      code: "// ---- shared by every LB | Prompt automation: helpers, the caller gate, and the visibility rule ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n    if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n    (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef prop = { Object o, String k -> if (o == null) return null; if (o instanceof Map) return ((Map) o)[k]; try { return o.\"$k\" } catch (Exception e) { return null } }\ndef usersOf = { Object o -> (o instanceof Collection) ? (o as List) : asList(prop(o, 'users')) }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef rowsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { row(it) } }\ndef countOf = { Object o -> numOr((o instanceof Map) ? asMap(o).count : o, 0L) }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nlong now = System.currentTimeMillis()\n\n// the caller: a signed-in person on the legal side (who_may lawyer, legal-admin); role ids come from legal_intake_settings.legalAccess,\n// no id in code, and an empty setting refuses (as Legal Repository | List does)\nMap acc = asMap(v('legalAccess'))\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList mine = idsIn((v('roles') instanceof Map) ? asMap(v('roles')).userRoles : v('roles'))\nList legalSide = idsIn(acc.legalSideRoleIds)\nboolean legal = signedIn && legalSide && mine.any { it in legalSide }\nString gateError = !signedIn ? 'Sign in to use the prompt library.' : (!legalSide ? 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so the prompt library cannot be used.' : 'Only the legal team can use the prompt library.')\n\n// who may see a prompt: a house prompt, my own, one shared with Everyone, or Restricted with me on its people list; never a deleted one\ndef visible = { Map p -> !isOn(p.deleted) && (str(p.kind) == 'house' || str(p.ownerId) == uid || str(p.scope) == 'EVERYONE' || (str(p.scope) == 'RESTRICTED' && idsIn(p.people).contains(uid))) }\ndef isOwner = { Map p -> str(p.kind) != 'house' && str(p.ownerId) == uid }\n// a prompt as the library shows it; people only to its owner\ndef view = { Map p, Map st ->\n    boolean own = isOwner(p), house = str(p.kind) == 'house'\n    Map out = [id: str(p.id), name: str(p.name), body: p.body == null ? '' : p.body.toString(), kind: house ? 'house' : 'own',\n               scope: house ? 'EVERYONE' : (str(p.scope) ?: 'ME'), isOwner: own, canEdit: own || house, canDelete: true,\n               pinned: isOn(asMap(st).pinned), replacesId: str(p.replacesId) ?: null, updatedAt: numOr(p.updatedAt, 0L)]\n    if (own) out.people = idsIn(p.people)\n    out\n}\n\nif (!legal) return fail('NOT_ALLOWED', gateError)\nString search = str(v('search')).toLowerCase()\nint limit = (int) numOr(v('limit'), 50L); if (limit < 1 || limit > 200) limit = 50\nint offset = (int) numOr(v('cursor'), 0L); if (offset < 0) offset = 0\n\n// my marks, by prompt id\nMap states = [:]\nrowsOf(v('states')).each { Map s -> if (str(s.userId) == uid) states[str(s.promptId)] = s }\n// what reaches me, less what I removed from my library (hidden never applies to my own prompts)\nList cands = rowsOf(v('prompts')).findAll { Map p -> visible(p) && (isOwner(p) || !isOn(asMap(states[p.id]).hidden)) }\n// a copy of a house prompt that reaches me takes that house prompt's place; of several copies of one house prompt, mine wins,\n// else the last one shared (chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers)\nMap byHouse = [:]\ncands.findAll { str(it.kind) != 'house' && str(it.replacesId) }.each { Map c -> byHouse.get(str(c.replacesId), []) << c }\nSet dropped = [] as Set\nbyHouse.each { String hid, List cs ->\n    dropped << hid\n    Map win = cs.find { isOwner(it) } ?: cs.max { numOr(it.sharedAt, numOr(it.updatedAt, 0L)) }\n    cs.each { if (!it.is(win)) dropped << str(it.id) }\n}\nList lib = cands.findAll { !(str(it.id) in dropped) }\nif (search) lib = lib.findAll { Map p -> str(p.name).toLowerCase().contains(search) || (p.body == null ? '' : p.body.toString()).toLowerCase().contains(search) }\nList views = lib.collect { view(it, states[str(it.id)]) }\nList pinned = views.findAll { it.pinned }.sort { a, b -> numOr(asMap(states[b.id]).pinnedAt, 0L) <=> numOr(asMap(states[a.id]).pinnedAt, 0L) }\nList rest = views.findAll { !it.pinned }.sort { a, b -> (a.name.toLowerCase() <=> b.name.toLowerCase()) ?: (a.id <=> b.id) }\nList page = offset < rest.size() ? rest.subList(offset, Math.min(rest.size(), offset + limit)) : []\nString next = offset + limit < rest.size() ? String.valueOf(offset + limit) : null\n// pinned rows come with the first page only\nreturn [ok: true, pinned: offset == 0 ? pinned : [], rest: page, cursor: next, total: rest.size()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        roles: readTheCallerS.userRoles.map((v) => v),
        userId: RUN.userId,
        prompts: readThePromptsThat.objects.map((v) => v),
        states: readTheCallerS2.objects.map((v) => v),
        search: t.search,
        cursor: t.cursor,
        limit: t.limit,
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheCallerAnd.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheCallerAnd.result.reason,
        message: checkTheCallerAnd.result.message,
      };
    }
    // The library
    return {
      success: true,
      pinned: checkTheCallerAnd.result.pinned.map((v) => v),
      rest: checkTheCallerAnd.result.rest.map((v) => v),
      cursor: checkTheCallerAnd.result.cursor,
      total: checkTheCallerAnd.result.total,
    };
  },
);
