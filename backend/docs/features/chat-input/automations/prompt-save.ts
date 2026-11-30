import { automation, callable, op, RUN, TRIGGER, and, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Prompt Save",
    description: "Create a prompt, change one of the caller's own, or save the caller's own copy of a house prompt in its place (book chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy). A blank name is the first sentence. Legal side only; nobody may change a prompt someone else owns.",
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
          prompt: {
            type: "object",
            additionalProperties: true,
            title: "{id,name,body,kind,scope,people?,isOwner,canEdit,canDelete,pinned,replacesId,updatedAt}",
          },
          copiedFrom: {
            type: "string",
            title: "The house prompt id when this save copied or changed a copy of one",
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
            title: "The prompt to change; empty to create",
          },
          name: {
            type: "string",
            title: "Blank: the body's first sentence, up to 80 characters",
          },
          body: {
            type: "string",
          },
          scope: {
            type: "string",
            title: "ME (default for a new prompt), RESTRICTED or EVERYONE; empty keeps the scope on a change",
          },
          people: {
            type: "array",
            items: {
              type: "string",
            },
            title: "Platform user ids for Restricted; left out keeps the list on a change",
          },
          expectedUpdatedAt: {
            type: "string",
            title: "The updatedAt the caller read; a different stored one answers CONFLICT",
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
    // Read the prompt being edited, if any
    const readThePromptBeing = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // Read the caller's own copy of it, when it is a house prompt
    const readTheCallerS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_ownerId", RUN.userId),
        eq("properties_replacesId", `=IF(ISBLANK(${t.id}), "-", ${t.id})`),
        ne("properties_deleted", true),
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
    // Read the caller's marks on it
    const readTheCallerS3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_userId", RUN.userId),
        eq("properties_promptId", `=IF(ISBLANK(${t.id}), "-", ${t.id})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_prompt_user_state",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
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
    // Count the caller's own prompts
    const countTheCallerS = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_ownerId", RUN.userId),
        eq("properties_kind", "own"),
        ne("properties_deleted", true),
      ),
      object_type: "OBJ_lb_prompt",
    }, { disableLogging: false });
    // Read the people named, to check each is a user of the app
    const readThePeopleNamed = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "name",
      ],
      criteria: {
        field: "id",
        op: "IN",
        values: t.people,
      },
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
    }, { onError: "CONTINUE", disableLogging: false });
    // Check the caller and the input, and decide: create, change, or copy a house prompt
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
          action: {
            type: "string",
          },
          recordId: {
            type: "string",
          },
          rec: {
            type: "object",
            additionalProperties: true,
          },
          prompt: {
            type: "object",
            additionalProperties: true,
            title: "{id,name,body,kind,scope,people?,isOwner,canEdit,canDelete,pinned,replacesId,updatedAt}",
          },
          copiedFrom: {
            type: "string",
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
          name: {
            type: "string",
          },
          body: {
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
          expectedUpdatedAt: {
            type: "string",
          },
          target: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          myCopy: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          state: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          ownCount: {
            type: "integer",
          },
          users: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
        required: [],
      },
      code: "// ---- shared by every LB | Prompt automation: helpers, the caller gate, and the visibility rule ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n    if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n    (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef prop = { Object o, String k -> if (o == null) return null; if (o instanceof Map) return ((Map) o)[k]; try { return o.\"$k\" } catch (Exception e) { return null } }\ndef usersOf = { Object o -> (o instanceof Collection) ? (o as List) : asList(prop(o, 'users')) }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef rowsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { row(it) } }\ndef countOf = { Object o -> numOr((o instanceof Map) ? asMap(o).count : o, 0L) }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nlong now = System.currentTimeMillis()\n\n// the caller: a signed-in person on the legal side (who_may lawyer, legal-admin); role ids come from legal_intake_settings.legalAccess,\n// no id in code, and an empty setting refuses (as Legal Repository | List does)\nMap acc = asMap(v('legalAccess'))\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList mine = idsIn((v('roles') instanceof Map) ? asMap(v('roles')).userRoles : v('roles'))\nList legalSide = idsIn(acc.legalSideRoleIds)\nboolean legal = signedIn && legalSide && mine.any { it in legalSide }\nString gateError = !signedIn ? 'Sign in to use the prompt library.' : (!legalSide ? 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so the prompt library cannot be used.' : 'Only the legal team can use the prompt library.')\n\n// who may see a prompt: a house prompt, my own, one shared with Everyone, or Restricted with me on its people list; never a deleted one\ndef visible = { Map p -> !isOn(p.deleted) && (str(p.kind) == 'house' || str(p.ownerId) == uid || str(p.scope) == 'EVERYONE' || (str(p.scope) == 'RESTRICTED' && idsIn(p.people).contains(uid))) }\ndef isOwner = { Map p -> str(p.kind) != 'house' && str(p.ownerId) == uid }\n// a prompt as the library shows it; people only to its owner\ndef view = { Map p, Map st ->\n    boolean own = isOwner(p), house = str(p.kind) == 'house'\n    Map out = [id: str(p.id), name: str(p.name), body: p.body == null ? '' : p.body.toString(), kind: house ? 'house' : 'own',\n               scope: house ? 'EVERYONE' : (str(p.scope) ?: 'ME'), isOwner: own, canEdit: own || house, canDelete: true,\n               pinned: isOn(asMap(st).pinned), replacesId: str(p.replacesId) ?: null, updatedAt: numOr(p.updatedAt, 0L)]\n    if (own) out.people = idsIn(p.people)\n    out\n}\n\nif (!legal) return fail('NOT_ALLOWED', gateError)\nint MAX_OWN = 500  // placeholder figure: the book names no limit\nString id = str(v('id'))\nString body = v('body') == null ? '' : v('body').toString().trim()\nString nameIn = str(v('name'))\nString scopeIn = str(v('scope')).toUpperCase()\nObject peopleRaw = v('people')\nboolean peopleGiven = peopleRaw instanceof Collection || (peopleRaw instanceof String && str(peopleRaw).startsWith('['))\nList peopleIn = idsIn(peopleRaw).findAll { it != uid }\nString expected = str(v('expectedUpdatedAt'))\n\nif (!body) return fail('BAD_INPUT', 'A prompt needs some words.')\nif (body.length() > 20000) return fail('BAD_INPUT', 'A prompt can be at most 20000 characters.')\nif (scopeIn && !(scopeIn in ['ME', 'RESTRICTED', 'EVERYONE'])) return fail('BAD_INPUT', 'Scope must be ME, RESTRICTED or EVERYONE.')\n// every person named must be a user of the app\nSet known = usersOf(v('users')).collect { str(prop(it, 'id')) } as Set\nList unknown = peopleIn.findAll { !(it in known) }\nif (unknown) return fail('BAD_INPUT', 'Not a user here: ' + unknown.join(', '))\n// a blank name is the body's first sentence, at most 80 characters\ndef firstSentence = { String b ->\n    String line = b.split(/\\r?\\n/).find { str(it) } ?: b\n    def m = (line =~ /^(.+?[.!?])(\\s|$)/)\n    String s = m.find() ? m.group(1) : line\n    s = s.trim(); s.length() > 80 ? s.substring(0, 80).trim() : s\n}\nString name = nameIn ? (nameIn.length() > 200 ? nameIn.substring(0, 200) : nameIn) : firstSentence(body)\n\nMap target = rowsOf(v('target')).find { str(it.id) == id && id }\nMap rec; String action; String recordId = ''; String copiedFrom = null\nif (!id) {\n    action = 'create'\n} else if (target == null || !visible(target)) {\n    return fail('NOT_FOUND', 'That prompt is not in your library.')\n} else if (str(target.kind) == 'house') {\n    // editing a house prompt saves my own copy in its place; a second edit changes that copy rather than making another\n    Map mineCopy = rowsOf(v('myCopy')).find { str(it.ownerId) == uid && str(it.replacesId) == id && !isOn(it.deleted) }\n    copiedFrom = id\n    if (mineCopy) { target = mineCopy; action = 'update' } else { action = 'create' }\n} else if (!isOwner(target)) {\n    return fail('NOT_ALLOWED', 'Only its owner can change a shared prompt.')\n} else {\n    action = 'update'\n}\nif (action == 'create') {\n    if (countOf(v('ownCount')) >= MAX_OWN) return fail('TOO_MANY', 'You can keep at most ' + MAX_OWN + ' prompts. Delete one first.')\n    String scope = scopeIn ?: 'ME'\n    rec = [name: name, body: body, kind: 'own', ownerId: uid, scope: scope, people: peopleIn, replacesId: copiedFrom ?: '',\n           deleted: false, sharedAt: scope == 'ME' ? 0L : now, createdAt: now, updatedAt: now]\n} else {\n    if (expected && expected != String.valueOf(numOr(target.updatedAt, 0L))) return fail('CONFLICT', 'This prompt was changed since you opened it. Open it again to see the latest.')\n    recordId = str(target.id)\n    String oldScope = str(target.scope) ?: 'ME'\n    String scope = scopeIn ?: oldScope\n    // the Restricted list is kept when the scope goes back to Only me\n    List people = peopleGiven ? peopleIn : idsIn(target.people)\n    boolean reshared = scope != 'ME' && (scope != oldScope || (people as Set) != (idsIn(target.people) as Set))\n    rec = [name: name, body: body, kind: 'own', ownerId: uid, scope: scope, people: people, replacesId: str(target.replacesId),\n           deleted: false, sharedAt: reshared ? now : numOr(target.sharedAt, 0L), createdAt: numOr(target.createdAt, now), updatedAt: now]\n}\nMap st = action == 'update' ? (rowsOf(v('state')).find { str(it.promptId) == recordId && str(it.userId) == uid } ?: [:]) : [:]\nMap out = view([id: recordId] + rec, st)\nout.remove('id')\nreturn [ok: true, action: action, recordId: recordId, rec: rec, prompt: out, copiedFrom: copiedFrom]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        roles: readTheCallerS.userRoles.map((v) => v),
        userId: RUN.userId,
        id: t.id,
        name: t.name,
        body: t.body,
        scope: t.scope,
        people: t.people.map((v) => v),
        expectedUpdatedAt: t.expectedUpdatedAt,
        target: readThePromptBeing.objects.map((v) => v),
        myCopy: readTheCallerS2.objects.map((v) => v),
        state: readTheCallerS3.objects.map((v) => v),
        ownCount: countTheCallerS.count,
        users: readThePeopleNamed.users.map((v) => v),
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
    // A new prompt, or a copy of a house prompt
    if (and(
      eq(checkTheCallerAnd.result.action, "create"),
    )) {
      // Save the new prompt
      const saveTheNewPrompt = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_prompt",
        skipIfBlank: false,
        inlineRefresh: false,
        record: {
          name: checkTheCallerAnd.result.rec.name,
          body: checkTheCallerAnd.result.rec.body,
          kind: checkTheCallerAnd.result.rec.kind,
          ownerId: checkTheCallerAnd.result.rec.ownerId,
          scope: checkTheCallerAnd.result.rec.scope,
          replacesId: checkTheCallerAnd.result.rec.replacesId,
          deleted: checkTheCallerAnd.result.rec.deleted,
          sharedAt: checkTheCallerAnd.result.rec.sharedAt,
          createdAt: checkTheCallerAnd.result.rec.createdAt,
          updatedAt: checkTheCallerAnd.result.rec.updatedAt,
          people: checkTheCallerAnd.result.rec.people.map((v) => v),
        },
        skipSchemaValidation: false,
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
      // The saved prompt
      return {
        success: true,
        prompt: {
          id: saveTheNewPrompt.id,
          name: checkTheCallerAnd.result.prompt.name,
          body: checkTheCallerAnd.result.prompt.body,
          kind: checkTheCallerAnd.result.prompt.kind,
          scope: checkTheCallerAnd.result.prompt.scope,
          people: checkTheCallerAnd.result.prompt.people,
          isOwner: checkTheCallerAnd.result.prompt.isOwner,
          canEdit: checkTheCallerAnd.result.prompt.canEdit,
          canDelete: checkTheCallerAnd.result.prompt.canDelete,
          pinned: checkTheCallerAnd.result.prompt.pinned,
          replacesId: checkTheCallerAnd.result.prompt.replacesId,
          updatedAt: checkTheCallerAnd.result.prompt.updatedAt,
        },
        copiedFrom: checkTheCallerAnd.result.copiedFrom,
      };
    }
    // Save the changed prompt (the whole record)
    op("storage_by_unifyapps", "storage_by_unifyapps_update_record_by_id", {
      recordId: checkTheCallerAnd.result.recordId,
      useRawPayload: false,
      writeThroughSessionVariables: false,
      object_type: "OBJ_lb_prompt",
      retryOnFailure: true,
      skipIfBlank: false,
      record: {
        name: checkTheCallerAnd.result.rec.name,
        body: checkTheCallerAnd.result.rec.body,
        kind: checkTheCallerAnd.result.rec.kind,
        ownerId: checkTheCallerAnd.result.rec.ownerId,
        scope: checkTheCallerAnd.result.rec.scope,
        replacesId: checkTheCallerAnd.result.rec.replacesId,
        deleted: checkTheCallerAnd.result.rec.deleted,
        sharedAt: checkTheCallerAnd.result.rec.sharedAt,
        createdAt: checkTheCallerAnd.result.rec.createdAt,
        updatedAt: checkTheCallerAnd.result.rec.updatedAt,
        people: checkTheCallerAnd.result.rec.people.map((v) => v),
      },
      upsert: false,
      skipSchemaValidation: false,
    }, { disableLogging: false });
    // The saved prompt
    return {
      success: true,
      prompt: {
        id: checkTheCallerAnd.result.recordId,
        name: checkTheCallerAnd.result.prompt.name,
        body: checkTheCallerAnd.result.prompt.body,
        kind: checkTheCallerAnd.result.prompt.kind,
        scope: checkTheCallerAnd.result.prompt.scope,
        people: checkTheCallerAnd.result.prompt.people,
        isOwner: checkTheCallerAnd.result.prompt.isOwner,
        canEdit: checkTheCallerAnd.result.prompt.canEdit,
        canDelete: checkTheCallerAnd.result.prompt.canDelete,
        pinned: checkTheCallerAnd.result.prompt.pinned,
        replacesId: checkTheCallerAnd.result.prompt.replacesId,
        updatedAt: checkTheCallerAnd.result.prompt.updatedAt,
      },
      copiedFrom: checkTheCallerAnd.result.copiedFrom,
    };
  },
);
