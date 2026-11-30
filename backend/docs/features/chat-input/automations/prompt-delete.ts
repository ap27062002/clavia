import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Prompt Delete",
    description: "Delete a prompt from the caller's library: their own goes for good (a soft delete, deleted = true); a house prompt, or one shared with them, is hidden for them only (book chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete).",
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
          removed: {
            type: "string",
            title: "deleted or hidden",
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
    // Read the caller's marks on it
    const readTheCallerS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // Check the caller can see it, and decide: delete their own, or hide it for them
    const checkTheCallerCan = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          removed: {
            type: "string",
          },
          recordId: {
            type: "string",
          },
          stateId: {
            type: "string",
          },
          promptRec: {
            type: "object",
            additionalProperties: true,
          },
          stateRec: {
            type: "object",
            additionalProperties: true,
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
          target: {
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
        },
        required: [],
      },
      code: "// ---- shared by every LB | Prompt automation: helpers, the caller gate, and the visibility rule ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n    if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n    (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef prop = { Object o, String k -> if (o == null) return null; if (o instanceof Map) return ((Map) o)[k]; try { return o.\"$k\" } catch (Exception e) { return null } }\ndef usersOf = { Object o -> (o instanceof Collection) ? (o as List) : asList(prop(o, 'users')) }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef rowsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { row(it) } }\ndef countOf = { Object o -> numOr((o instanceof Map) ? asMap(o).count : o, 0L) }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nlong now = System.currentTimeMillis()\n\n// the caller: a signed-in person on the legal side (who_may lawyer, legal-admin); role ids come from legal_intake_settings.legalAccess,\n// no id in code, and an empty setting refuses (as Legal Repository | List does)\nMap acc = asMap(v('legalAccess'))\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList mine = idsIn((v('roles') instanceof Map) ? asMap(v('roles')).userRoles : v('roles'))\nList legalSide = idsIn(acc.legalSideRoleIds)\nboolean legal = signedIn && legalSide && mine.any { it in legalSide }\nString gateError = !signedIn ? 'Sign in to use the prompt library.' : (!legalSide ? 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so the prompt library cannot be used.' : 'Only the legal team can use the prompt library.')\n\n// who may see a prompt: a house prompt, my own, one shared with Everyone, or Restricted with me on its people list; never a deleted one\ndef visible = { Map p -> !isOn(p.deleted) && (str(p.kind) == 'house' || str(p.ownerId) == uid || str(p.scope) == 'EVERYONE' || (str(p.scope) == 'RESTRICTED' && idsIn(p.people).contains(uid))) }\ndef isOwner = { Map p -> str(p.kind) != 'house' && str(p.ownerId) == uid }\n// a prompt as the library shows it; people only to its owner\ndef view = { Map p, Map st ->\n    boolean own = isOwner(p), house = str(p.kind) == 'house'\n    Map out = [id: str(p.id), name: str(p.name), body: p.body == null ? '' : p.body.toString(), kind: house ? 'house' : 'own',\n               scope: house ? 'EVERYONE' : (str(p.scope) ?: 'ME'), isOwner: own, canEdit: own || house, canDelete: true,\n               pinned: isOn(asMap(st).pinned), replacesId: str(p.replacesId) ?: null, updatedAt: numOr(p.updatedAt, 0L)]\n    if (own) out.people = idsIn(p.people)\n    out\n}\n\nif (!legal) return fail('NOT_ALLOWED', gateError)\nString id = str(v('id'))\nMap p = rowsOf(v('target')).find { str(it.id) == id && id }\nif (p == null || !visible(p)) return fail('NOT_FOUND', 'That prompt is not in your library.')\nMap st = rowsOf(v('state')).find { str(it.promptId) == id && str(it.userId) == uid }\n// my own prompt goes for good (soft delete); a house prompt, or one shared with me, leaves my library only\nString removed = isOwner(p) ? 'deleted' : 'hidden'\nMap promptRec = (p.findAll { k, x -> k != 'id' }) + [deleted: true, updatedAt: now]\n// hiding also unpins it for me\nMap stateRec = [stateKey: id + ':' + uid, promptId: id, userId: uid, pinned: false, pinnedAt: 0L, hidden: true, updatedAt: now]\nreturn [ok: true, removed: removed, recordId: id, stateId: st ? str(st.id) : '', promptRec: promptRec, stateRec: stateRec]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        roles: readTheCallerS.userRoles.map((v) => v),
        userId: RUN.userId,
        id: t.id,
        target: readThePrompt.objects.map((v) => v),
        state: readTheCallerS2.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheCallerCan.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheCallerCan.result.reason,
        message: checkTheCallerCan.result.message,
      };
    }
    // The caller's own prompt
    if (and(
      eq(checkTheCallerCan.result.removed, "deleted"),
    )) {
      // Mark it deleted (soft delete: the record stays)
      op("storage_by_unifyapps", "storage_by_unifyapps_update_record_by_id", {
        recordId: checkTheCallerCan.result.recordId,
        useRawPayload: false,
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_prompt",
        retryOnFailure: true,
        skipIfBlank: false,
        record: {
          name: checkTheCallerCan.result.promptRec.name,
          body: checkTheCallerCan.result.promptRec.body,
          kind: checkTheCallerCan.result.promptRec.kind,
          ownerId: checkTheCallerCan.result.promptRec.ownerId,
          scope: checkTheCallerCan.result.promptRec.scope,
          replacesId: checkTheCallerCan.result.promptRec.replacesId,
          deleted: checkTheCallerCan.result.promptRec.deleted,
          sharedAt: checkTheCallerCan.result.promptRec.sharedAt,
          createdAt: checkTheCallerCan.result.promptRec.createdAt,
          updatedAt: checkTheCallerCan.result.promptRec.updatedAt,
          people: checkTheCallerCan.result.promptRec.people.map((v) => v),
        },
        upsert: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
      // Deleted
      return {
        success: true,
        removed: "deleted",
      };
    }
    // No marks yet for this prompt
    if (and(
      eq(checkTheCallerCan.result.stateId, ""),
    )) {
      // Hide it for the caller
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_prompt_user_state",
        skipIfBlank: false,
        inlineRefresh: false,
        record: {
          stateKey: checkTheCallerCan.result.stateRec.stateKey,
          promptId: checkTheCallerCan.result.stateRec.promptId,
          userId: checkTheCallerCan.result.stateRec.userId,
          pinned: checkTheCallerCan.result.stateRec.pinned,
          pinnedAt: checkTheCallerCan.result.stateRec.pinnedAt,
          hidden: checkTheCallerCan.result.stateRec.hidden,
          updatedAt: checkTheCallerCan.result.stateRec.updatedAt,
        },
        skipSchemaValidation: false,
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
      // Hidden
      return {
        success: true,
        removed: "hidden",
      };
    }
    // Hide it for the caller
    op("storage_by_unifyapps", "storage_by_unifyapps_update_record_by_id", {
      recordId: checkTheCallerCan.result.stateId,
      useRawPayload: false,
      writeThroughSessionVariables: false,
      object_type: "OBJ_lb_prompt_user_state",
      retryOnFailure: true,
      skipIfBlank: false,
      record: {
        stateKey: checkTheCallerCan.result.stateRec.stateKey,
        promptId: checkTheCallerCan.result.stateRec.promptId,
        userId: checkTheCallerCan.result.stateRec.userId,
        pinned: checkTheCallerCan.result.stateRec.pinned,
        pinnedAt: checkTheCallerCan.result.stateRec.pinnedAt,
        hidden: checkTheCallerCan.result.stateRec.hidden,
        updatedAt: checkTheCallerCan.result.stateRec.updatedAt,
      },
      upsert: false,
      skipSchemaValidation: false,
    }, { disableLogging: false });
    // Hidden
    return {
      success: true,
      removed: "hidden",
    };
  },
);
