import { automation, callable, op, RUN, TRIGGER, and, eq, missing, or } from "@ua/automations";

export default automation(
  {
    name: "LB | playbook.change_owner",
    description: "NOT YET ABLE TO HAND OVER: runs every check of a playbook hand-over and then refuses, because the platform does not let an automation change ownerUserId. Only the current owner, or a caller holding the Legal or an Admin role and an Admin role, may; the new owner must hold the Legal role or an Admin role. Writes no history row. LB-294.",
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
        properties: {
          success: {
            type: "boolean",
            title: "Success",
          },
          message: {
            type: "string",
            title: "Message",
          },
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          owner: {
            type: "string",
            title: "Owner user id",
          },
        },
        required: [
          "success",
          "message",
        ],
      },
      setup: {
        type: "object",
        properties: {
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          new_owner_user_id: {
            type: "string",
            title: "New owner user id",
          },
        },
        required: [
          "playbook_key",
          "new_owner_user_id",
        ],
      },
    }),
  },
  (t) => {
    // Rule 1: refuse an anonymous or missing caller before anything else
    if (or(
      eq(RUN.isAnonymousUser, true),
      missing(RUN.userId),
      eq(RUN.userId, 0),
      eq(RUN.userId, -1),
    )) {
      // Refuse: not signed in
      return {
        success: false,
        message: "Only the owner or a legal admin can change the owner. Nothing was changed.",
        playbook_key: "",
        owner: "",
      };
    }
    // Rule 2: check the inputs
    const rule2CheckThe = op("code_by_unifyapps", "code_by_unifyapps_javascript", {
      output: {
        type: "object",
        properties: {
          ok: {
            type: "boolean",
          },
          message: {
            type: "string",
          },
          playbook_key: {
            type: "string",
          },
          new_owner: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        properties: {
          playbook_key: {
            type: "string",
          },
          new_owner_user_id: {
            type: "string",
          },
        },
      },
      code: "function given(v) { return typeof v !== 'undefined' && v !== null && String(v).trim() !== ''; }\nvar key = (typeof playbook_key !== 'undefined' && given(playbook_key)) ? String(playbook_key).trim() : '';\nvar who = (typeof new_owner_user_id !== 'undefined' && given(new_owner_user_id)) ? String(new_owner_user_id).trim() : '';\nvar out = { ok: false, message: '', playbook_key: key, new_owner: who };\nif (key === '') out.message = 'playbook_key is required. Nothing was changed.';\nelse if (key.length > 200) out.message = 'playbook_key must be at most 200 characters. Nothing was changed.';\nelse if (who === '') out.message = 'new_owner_user_id is required. Nothing was changed.';\nelse if (!/^[1-9][0-9]{0,18}$/.test(who)) out.message = 'new_owner_user_id must be a platform user id (digits only). Nothing was changed.';\nelse { out.ok = true; out.message = 'Inputs accepted.'; }\nresult = out;",
      isAsync: false,
      parameters: {
        playbook_key: t.playbook_key,
        new_owner_user_id: t.new_owner_user_id,
      },
    }, { disableLogging: false });
    // Inputs refused?
    if (or(
      eq(rule2CheckThe.result.ok, false),
      missing(rule2CheckThe.result.ok),
    )) {
      // Report the bad input
      return {
        success: false,
        message: rule2CheckThe.result.message,
        playbook_key: "",
        owner: "",
      };
    }
    // Read the playbook (whole row: a field projection drops ownerUserId)
    const readThePlaybookWhole = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook_key", rule2CheckThe.result.playbook_key),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_playbook",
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
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read the caller's roles (a failed read counts as not legal)
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: "app-7d0745e1e831",
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the new owner's roles (a failed read counts as not legal)
    const readTheNewOwner = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: "app-7d0745e1e831",
      user: rule2CheckThe.result.new_owner,
    }, { onError: "CONTINUE", disableLogging: false });
    // Rules 3 to 6: found, caller allowed, new owner Legal, already the owner
    const rules3To6 = op("code_by_unifyapps", "code_by_unifyapps_javascript", {
      output: {
        type: "object",
        properties: {
          ok: {
            type: "boolean",
          },
          same: {
            type: "boolean",
          },
          message: {
            type: "string",
          },
          record_id: {
            type: "string",
          },
          current_owner: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        properties: {
          userId: {
            type: "string",
          },
          anon: {
            type: "boolean",
          },
          playbooks: {
            type: "array",
            items: {
              type: "object",
            },
          },
          caller_roles: {
            type: "array",
            items: {
              type: "string",
            },
          },
          new_roles: {
            type: "array",
            items: {
              type: "string",
            },
          },
          new_owner: {
            type: "string",
          },
        },
      },
      code: "var LEGAL_ROLE_IDS = ['6ae6e7c2bb03e47586493e1f', '6ae5d9479bb47a32e2e92165', '6ae6e7c19bb47a32e2e9219a'];\nvar ADMIN_ROLE_IDS = ['6ae5d9479bb47a32e2e92165', '6ae6e7c19bb47a32e2e9219a'];\nfunction plain(v) { if (v !== null && typeof v === 'object' && typeof v.toJSONString === 'function') return JSON.parse(String(v.toJSONString())); if (Array.isArray(v)) return v.map(plain); return v; }\nfunction given(v) { return typeof v !== 'undefined' && v !== null && String(v).trim() !== ''; }\nfunction list(v) { var p = plain(v); if (!Array.isArray(p)) return []; return p.map(function (r) { return String(r); }); }\nfunction holds(roles, ids) { return ids.some(function (id) { return roles.indexOf(id) >= 0; }); }\nvar IN = {\n  userId: typeof userId !== 'undefined' ? userId : null,\n  anon: typeof anon !== 'undefined' ? anon : null,\n  playbooks: typeof playbooks !== 'undefined' ? playbooks : null,\n  caller_roles: typeof caller_roles !== 'undefined' ? caller_roles : null,\n  new_roles: typeof new_roles !== 'undefined' ? new_roles : null,\n  new_owner: typeof new_owner !== 'undefined' ? new_owner : null\n};\nfunction main() {\n  var out = { ok: false, same: false, message: 'Only the owner or a legal admin can change the owner. Nothing was changed.', record_id: '', current_owner: '' };\n  var uid = given(IN.userId) ? String(IN.userId).trim() : '';\n  var isAnon = given(IN.anon) && String(IN.anon) === 'true';\n  if (isAnon || uid === '' || uid === '0' || uid === '-1' || uid === 'undefined' || uid === 'null') return out;\n  var pbs = plain(IN.playbooks); if (!Array.isArray(pbs)) pbs = [];\n  var pb = pbs.length > 0 ? pbs[0] : null;\n  if (!pb || !given(pb.id)) { out.message = 'Playbook not found'; return out; }\n  var owner = given(pb.ownerUserId) ? String(pb.ownerUserId).trim() : '';\n  out.record_id = String(pb.id);\n  out.current_owner = owner;\n  var mine = list(IN.caller_roles);\n  var isOwner = owner !== '' && owner === uid;\n  var isLegalAdmin = holds(mine, LEGAL_ROLE_IDS) && holds(mine, ADMIN_ROLE_IDS);\n  if (!isOwner && !isLegalAdmin) return out;\n  var target = given(IN.new_owner) ? String(IN.new_owner).trim() : '';\n  if (!holds(list(IN.new_roles), LEGAL_ROLE_IDS)) { out.message = 'The new owner must be on the Legal team. Nothing was changed.'; return out; }\n  out.ok = true;\n  if (target === owner) { out.same = true; out.message = 'User ' + target + ' already owns this playbook. Nothing was changed.'; return out; }\n  out.message = 'Checks passed for a hand-over to user ' + target + '.';\n  return out;\n}\nresult = main();",
      isAsync: false,
      parameters: {
        userId: RUN.userId,
        anon: RUN.isAnonymousUser,
        playbooks: readThePlaybookWhole.objects.map((v) => v),
        caller_roles: readTheCallerS.userRoles.map((v) => v),
        new_roles: readTheNewOwner.userRoles.map((v) => v),
        new_owner: rule2CheckThe.result.new_owner,
      },
    }, { disableLogging: false });
    // Refused?
    if (or(
      eq(rules3To6.result.ok, false),
      missing(rules3To6.result.ok),
    )) {
      // Report the refusal, changing nothing
      return {
        success: false,
        message: rules3To6.result.message,
        playbook_key: rule2CheckThe.result.playbook_key,
        owner: rules3To6.result.current_owner,
      };
    }
    // Already the owner?
    if (and(
      eq(rules3To6.result.same, true),
    )) {
      // Report that nothing needed to change
      return {
        success: true,
        message: rules3To6.result.message,
        playbook_key: rule2CheckThe.result.playbook_key,
        owner: rules3To6.result.current_owner,
      };
    }
    // Rule 7 is not built: the platform does not let an automation set ownerUserId (LB-294 proof, 2026-11-03), so nothing is written
    return {
      success: false,
      message: "Changing the owner is not available yet. Nothing was changed.",
      playbook_key: rule2CheckThe.result.playbook_key,
      owner: rules3To6.result.current_owner,
    };
  },
);
