import { automation, callable, op, RUN, TRIGGER, and, eq, ne, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Prompt Offer",
    description: "The offer to keep a sent message as a prompt (book chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once): check says whether to show it; accept retires it for good; dismiss hides it for three weeks (a book default).",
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
          show: {
            type: "boolean",
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          action: {
            type: "string",
            title: "check, accept or dismiss",
          },
          text: {
            type: "string",
            title: "check: the message just sent",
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
    // Read where the caller's offer stands
    const readWhereTheCaller = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_userId", RUN.userId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_prompt_offer_state",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
        paginateBy: "OFFSET",
      },
      fields: [
        "id",
        "properties.userId",
        "properties.status",
        "properties.changedAt",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the prompts that can reach the caller, to see if the message is one already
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
    // Check the caller, and decide whether to show the offer, or what to save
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
          show: {
            type: "boolean",
          },
          write: {
            type: "boolean",
          },
          stateId: {
            type: "string",
          },
          offerRec: {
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
          action: {
            type: "string",
          },
          text: {
            type: "string",
          },
          state: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          prompts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
        required: [],
      },
      code: "// ---- shared by every LB | Prompt automation: helpers, the caller gate, and the visibility rule ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n    if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n    (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef prop = { Object o, String k -> if (o == null) return null; if (o instanceof Map) return ((Map) o)[k]; try { return o.\"$k\" } catch (Exception e) { return null } }\ndef usersOf = { Object o -> (o instanceof Collection) ? (o as List) : asList(prop(o, 'users')) }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef rowsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { row(it) } }\ndef countOf = { Object o -> numOr((o instanceof Map) ? asMap(o).count : o, 0L) }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nlong now = System.currentTimeMillis()\n\n// the caller: a signed-in person on the legal side (who_may lawyer, legal-admin); role ids come from legal_intake_settings.legalAccess,\n// no id in code, and an empty setting refuses (as Legal Repository | List does)\nMap acc = asMap(v('legalAccess'))\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList mine = idsIn((v('roles') instanceof Map) ? asMap(v('roles')).userRoles : v('roles'))\nList legalSide = idsIn(acc.legalSideRoleIds)\nboolean legal = signedIn && legalSide && mine.any { it in legalSide }\nString gateError = !signedIn ? 'Sign in to use the prompt library.' : (!legalSide ? 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so the prompt library cannot be used.' : 'Only the legal team can use the prompt library.')\n\n// who may see a prompt: a house prompt, my own, one shared with Everyone, or Restricted with me on its people list; never a deleted one\ndef visible = { Map p -> !isOn(p.deleted) && (str(p.kind) == 'house' || str(p.ownerId) == uid || str(p.scope) == 'EVERYONE' || (str(p.scope) == 'RESTRICTED' && idsIn(p.people).contains(uid))) }\ndef isOwner = { Map p -> str(p.kind) != 'house' && str(p.ownerId) == uid }\n// a prompt as the library shows it; people only to its owner\ndef view = { Map p, Map st ->\n    boolean own = isOwner(p), house = str(p.kind) == 'house'\n    Map out = [id: str(p.id), name: str(p.name), body: p.body == null ? '' : p.body.toString(), kind: house ? 'house' : 'own',\n               scope: house ? 'EVERYONE' : (str(p.scope) ?: 'ME'), isOwner: own, canEdit: own || house, canDelete: true,\n               pinned: isOn(asMap(st).pinned), replacesId: str(p.replacesId) ?: null, updatedAt: numOr(p.updatedAt, 0L)]\n    if (own) out.people = idsIn(p.people)\n    out\n}\n\nif (!legal) return fail('NOT_ALLOWED', gateError)\nlong COME_BACK_MS = 21L * 24 * 60 * 60 * 1000  // three weeks: the book's default, the PM's figure to set\nString action = str(v('action')).toLowerCase()\nif (!(action in ['check', 'accept', 'dismiss'])) return fail('BAD_INPUT', 'action must be check, accept or dismiss.')\nMap st = rowsOf(v('state')).find { str(it.userId) == uid }\nif (action != 'check') {\n    return [ok: true, show: false, write: true, stateId: st ? str(st.id) : '', offerRec: [userId: uid, status: action == 'accept' ? 'ACCEPTED' : 'DISMISSED', changedAt: now]]\n}\nString status = st ? str(st.status) : ''\nboolean open = !st || status == 'OPEN' || status == '' || (status == 'DISMISSED' && now - numOr(st.changedAt, 0L) >= COME_BACK_MS)\nString text = v('text') == null ? '' : v('text').toString().trim()\nboolean show = open\nif (show && text) {\n    // only a message of at least 22 characters and 4 words (book r.the-save-offer-comes-after-sending-and-once) that is not already a prompt\n    int words = text.split(/\\s+/).findAll { it }.size()\n    if (text.length() < 22 || words < 4) show = false\n    String t = text.toLowerCase()\n    if (show && rowsOf(v('prompts')).any { Map p -> visible(p) && (p.body == null ? '' : p.body.toString().trim().toLowerCase()) == t }) show = false\n}\nreturn [ok: true, show: show, write: false]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        roles: readTheCallerS.userRoles.map((v) => v),
        userId: RUN.userId,
        action: t.action,
        text: t.text,
        state: readWhereTheCaller.objects.map((v) => v),
        prompts: readThePromptsThat.objects.map((v) => v),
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
    // Only check: nothing to save
    if (and(
      eq(checkTheCallerAnd.result.write, false),
    )) {
      // Callable
      return {
        success: true,
        show: checkTheCallerAnd.result.show,
      };
    }
    // No offer row yet for the caller
    if (and(
      eq(checkTheCallerAnd.result.stateId, ""),
    )) {
      // Save the answer
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_prompt_offer_state",
        skipIfBlank: false,
        inlineRefresh: false,
        record: {
          userId: checkTheCallerAnd.result.offerRec.userId,
          status: checkTheCallerAnd.result.offerRec.status,
          changedAt: checkTheCallerAnd.result.offerRec.changedAt,
        },
        skipSchemaValidation: false,
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
      // Saved
      return {
        success: true,
        show: false,
      };
    }
    // Save the answer
    op("storage_by_unifyapps", "storage_by_unifyapps_update_record_by_id", {
      recordId: checkTheCallerAnd.result.stateId,
      useRawPayload: false,
      writeThroughSessionVariables: false,
      object_type: "OBJ_lb_prompt_offer_state",
      retryOnFailure: true,
      skipIfBlank: false,
      record: {
        userId: checkTheCallerAnd.result.offerRec.userId,
        status: checkTheCallerAnd.result.offerRec.status,
        changedAt: checkTheCallerAnd.result.offerRec.changedAt,
      },
      upsert: false,
      skipSchemaValidation: false,
    }, { disableLogging: false });
    // Saved
    return {
      success: true,
      show: false,
    };
  },
);
