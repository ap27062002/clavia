import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Prompt Share",
    description: "Set who may use a prompt: Only me, Restricted to named people, or Everyone at the workspace (book chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit). Owner only; the Restricted list is kept when the scope goes back to Only me; nobody is notified.",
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
          access: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
            title: "[{userId, name, role: OWNER|CAN_USE}]",
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          id: {
            type: "string",
          },
          scope: {
            type: "string",
            title: "ME, RESTRICTED or EVERYONE",
          },
          people: {
            type: "array",
            items: {
              type: "string",
            },
            title: "Platform user ids; left out keeps the stored list",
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
    // Read the prompt
    const readThePrompt = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.id}), "-", ${t.id})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_prompt",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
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
    // Read the owner and the people named, for their names and to check each is a user of the app
    const readTheOwnerAnd = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "name",
        "username",
      ],
      criteria: {
        field: "id",
        op: "IN",
        values: readThePrompt.objects[0].properties.people,
      },
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the people sent with the call
    const readThePeopleSent = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "name",
        "username",
      ],
      criteria: {
        field: "id",
        op: "IN",
        values: t.people,
      },
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the caller, for the Owner row
    const readTheCallerFor = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "name",
        "username",
      ],
      criteria: {
        field: "id",
        op: "IN",
        values: [
          RUN.userId,
        ],
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Check the caller owns it and every person is a user here, and build the access list
    const checkTheCallerOwns = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          recordId: {
            type: "string",
          },
          rec: {
            type: "object",
            additionalProperties: true,
          },
          access: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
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
          id: {
            type: "string",
          },
          scope: {
            type: "string",
          },
          people: {
            type: "array",
            items: {
              type: "string",
            },
          },
          target: {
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
          sentUsers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          me: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
        required: [],
      },
      code: "// ---- shared by every LB | Prompt automation: helpers, the caller gate, and the visibility rule ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n    if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n    (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef prop = { Object o, String k -> if (o == null) return null; if (o instanceof Map) return ((Map) o)[k]; try { return o.\"$k\" } catch (Exception e) { return null } }\ndef usersOf = { Object o -> (o instanceof Collection) ? (o as List) : asList(prop(o, 'users')) }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef rowsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { row(it) } }\ndef countOf = { Object o -> numOr((o instanceof Map) ? asMap(o).count : o, 0L) }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nlong now = System.currentTimeMillis()\n\n// the caller: a signed-in person on the legal side (who_may lawyer, legal-admin); role ids come from legal_intake_settings.legalAccess,\n// no id in code, and an empty setting refuses (as Legal Repository | List does)\nMap acc = asMap(v('legalAccess'))\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList mine = idsIn((v('roles') instanceof Map) ? asMap(v('roles')).userRoles : v('roles'))\nList legalSide = idsIn(acc.legalSideRoleIds)\nboolean legal = signedIn && legalSide && mine.any { it in legalSide }\nString gateError = !signedIn ? 'Sign in to use the prompt library.' : (!legalSide ? 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so the prompt library cannot be used.' : 'Only the legal team can use the prompt library.')\n\n// who may see a prompt: a house prompt, my own, one shared with Everyone, or Restricted with me on its people list; never a deleted one\ndef visible = { Map p -> !isOn(p.deleted) && (str(p.kind) == 'house' || str(p.ownerId) == uid || str(p.scope) == 'EVERYONE' || (str(p.scope) == 'RESTRICTED' && idsIn(p.people).contains(uid))) }\ndef isOwner = { Map p -> str(p.kind) != 'house' && str(p.ownerId) == uid }\n// a prompt as the library shows it; people only to its owner\ndef view = { Map p, Map st ->\n    boolean own = isOwner(p), house = str(p.kind) == 'house'\n    Map out = [id: str(p.id), name: str(p.name), body: p.body == null ? '' : p.body.toString(), kind: house ? 'house' : 'own',\n               scope: house ? 'EVERYONE' : (str(p.scope) ?: 'ME'), isOwner: own, canEdit: own || house, canDelete: true,\n               pinned: isOn(asMap(st).pinned), replacesId: str(p.replacesId) ?: null, updatedAt: numOr(p.updatedAt, 0L)]\n    if (own) out.people = idsIn(p.people)\n    out\n}\n\nif (!legal) return fail('NOT_ALLOWED', gateError)\nString id = str(v('id'))\nString scope = str(v('scope')).toUpperCase()\nObject peopleRaw = v('people')\nboolean peopleGiven = peopleRaw instanceof Collection || (peopleRaw instanceof String && str(peopleRaw).startsWith('['))\nList peopleIn = idsIn(peopleRaw).findAll { it != uid }\nMap p = rowsOf(v('target')).find { str(it.id) == id && id }\nif (p == null || !visible(p)) return fail('NOT_FOUND', 'That prompt is not in your library.')\nif (!isOwner(p)) return fail('NOT_ALLOWED', 'Only its owner can share a prompt.')\nif (!(scope in ['ME', 'RESTRICTED', 'EVERYONE'])) return fail('BAD_INPUT', 'Scope must be ME, RESTRICTED or EVERYONE.')\nMap names = [:]\n(usersOf(v('users')) + usersOf(v('sentUsers')) + usersOf(v('me'))).each { Object u -> names[str(prop(u, 'id'))] = str(prop(u, 'name')) ?: str(prop(u, 'username')) }\n// the Restricted list is kept when the scope goes back to Only me; a list sent with the call replaces it\nList people = peopleGiven ? peopleIn : idsIn(p.people)\nList unknown = people.findAll { !names.containsKey(it) }\nif (unknown) return fail('BAD_INPUT', 'Not a user here: ' + unknown.join(', '))\nString oldScope = str(p.scope) ?: 'ME'\nboolean reshared = scope != 'ME' && (scope != oldScope || (people as Set) != (idsIn(p.people) as Set))\nList access = [[userId: uid, name: names[uid] ?: '', role: 'OWNER']] + people.collect { [userId: it, name: names[it], role: 'CAN_USE'] }\nMap rec = (p.findAll { k, x -> k != 'id' }) + [scope: scope, people: people, sharedAt: reshared ? now : numOr(p.sharedAt, 0L), updatedAt: now]\nreturn [ok: true, recordId: str(p.id), rec: rec, access: access]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        roles: readTheCallerS.userRoles.map((v) => v),
        userId: RUN.userId,
        id: t.id,
        scope: t.scope,
        people: t.people.map((v) => v),
        target: readThePrompt.objects.map((v) => v),
        users: readTheOwnerAnd.users.map((v) => v),
        sentUsers: readThePeopleSent.users.map((v) => v),
        me: readTheCallerFor.users.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheCallerOwns.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheCallerOwns.result.reason,
        message: checkTheCallerOwns.result.message,
      };
    }
    // Save the new scope and people (the whole record); nobody is notified
    op("storage_by_unifyapps", "storage_by_unifyapps_update_record_by_id", {
      recordId: checkTheCallerOwns.result.recordId,
      useRawPayload: false,
      writeThroughSessionVariables: false,
      object_type: "OBJ_lb_prompt",
      retryOnFailure: true,
      skipIfBlank: false,
      record: {
        name: checkTheCallerOwns.result.rec.name,
        body: checkTheCallerOwns.result.rec.body,
        kind: checkTheCallerOwns.result.rec.kind,
        ownerId: checkTheCallerOwns.result.rec.ownerId,
        scope: checkTheCallerOwns.result.rec.scope,
        replacesId: checkTheCallerOwns.result.rec.replacesId,
        deleted: checkTheCallerOwns.result.rec.deleted,
        sharedAt: checkTheCallerOwns.result.rec.sharedAt,
        createdAt: checkTheCallerOwns.result.rec.createdAt,
        updatedAt: checkTheCallerOwns.result.rec.updatedAt,
        people: checkTheCallerOwns.result.rec.people.map((v) => v),
      },
      upsert: false,
      skipSchemaValidation: false,
    }, { disableLogging: false });
    // Who has access
    return {
      success: true,
      access: checkTheCallerOwns.result.access.map((v) => v),
    };
  },
);
