import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table People",
    description: "Review Tables: the people a table names, for Share, Assign and owner names (legal-review-table.r.only-legal-people-can-be-added): by ids (at most 50, any user of the tenant) or by a search of the Clavia app's users (name or email, first 20). Each answers {id, name, email?, side: legal|non-legal, isLegalAdmin}, side and Legal Admin read from their roles in the app against legalAccess, as LB | Review Table Access reads the caller. Legal people only.",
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
            title: "NOT_ALLOWED|NOT_FOUND|BAD_INPUT|TOO_MANY|CONFLICT|FAILED",
          },
          message: {
            type: "string",
          },
          people: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          search: {
            type: "string",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    let theUsersAskedFor;
    let theAppSUsers;

    // Who is asking: a Legal person (LB | Review Table Access, legalOnly)
    const whoIsAskingA = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: "-",
        legalOnly: true,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Who asks, and what
    const whoAsksAndWhat = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          mode: {
            type: "string",
          },
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          q: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          gate: {
            type: "object",
            additionalProperties: true,
          },
          callerId: {
            type: "string",
          },
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          search: {
            type: "string",
          },
        },
      },
      code: "// ---- LB | Review Table People: who may ask, and what (legal-review-table.r.for-the-legal-team-only) ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nMap gate = asMap(v('gate'))\nif (!isOn(gate.success)) return [ok: false, reason: str(gate.reason) ?: 'FAILED', message: str(gate.message) ?: 'Could not check who you are.']\nList ids = asList(v('ids')).collect { str(it) }.findAll { it && !(it in ['0', '-1', 'null', 'undefined']) }.unique()\nString q = str(v('search')).toLowerCase()\nif (ids.size() > 50) return [ok: false, reason: 'TOO_MANY', message: 'Ask for at most 50 people at a time.']\nif (!ids && !q) return [ok: true, mode: 'none', ids: ['-'], q: '-']\nreturn [ok: true, mode: ids ? 'ids' : 'search', ids: ids ?: ['-'], q: q ?: '-']\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoIsAskingA,
        callerId: RUN.userId,
        ids: t.ids.map((v) => v),
        search: t.search,
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(whoAsksAndWhat.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: whoAsksAndWhat.result.reason,
        message: whoAsksAndWhat.result.message,
      };
    }
    // Condition
    if (and(
      eq(whoAsksAndWhat.result.mode, "none"),
    )) {
      // Callable
      return {
        success: true,
        people: [],
      };
    }
    // Read who counts as Legal (legalAccess)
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
    // Condition
    if (and(
      eq(whoAsksAndWhat.result.mode, "ids"),
    )) {
      // The users asked for
      theUsersAskedFor = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
        projections: [
          "id",
          "name",
          "username",
          "contactDetails",
          "deleted",
        ],
        criteria: {
          op: "IN",
          field: "id",
          values: whoAsksAndWhat.result.ids,
        },
      }, { onError: "CONTINUE", disableLogging: false });
    } else {
      // The app's users whose name or email holds the words
      theAppSUsers = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
        projections: [
          "id",
          "name",
          "username",
          "contactDetails",
          "deleted",
        ],
        criteria: {
          op: "OR",
          values: [
            {
              op: "CONTAINS",
              field: "lcName",
              values: [
                whoAsksAndWhat.result.q,
              ],
            },
            {
              op: "CONTAINS",
              field: "contactDetails.email",
              values: [
                whoAsksAndWhat.result.q,
              ],
            },
          ],
        },
        applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // The users to answer for
    const theUsersToAnswer = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          users: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          n: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_mode: {
            type: "string",
          },
          v_byIds: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_bySearch: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// the users to answer for: those asked by id, or the first 20 a search found (each a platform User bean, not a map)\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\ndef p = { Object o, String k -> try { return o == null ? null : o[k] } catch (Exception e) { return null } }\nList found = (s(v_mode) == 'ids' ? l(v_byIds) : l(v_bySearch)).findAll { Object u -> s(p(u, 'id')) && !(s(p(u, 'id')) in ['0', '-1']) && p(u, 'deleted') != true }\nif (s(v_mode) == 'search') found = found.take(20)\nList users = found.collect { Object u ->\n  String email = s(p(p(u, 'contactDetails'), 'email')) ?: s(p(u, 'email'))\n  [id: s(p(u, 'id')), name: s(p(u, 'name')) ?: s(p(u, 'username')) ?: email ?: s(p(u, 'id')), email: email]\n}\nresult = [users: users, ids: users.collect { it.id }, n: users.size()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_mode: whoAsksAndWhat.result.mode,
        v_byIds: theUsersAskedFor.users.map((v) => v),
        v_bySearch: theAppSUsers.users.map((v) => v),
      },
    }, { disableLogging: false });
    // Their roles in the app
    const theirRolesInThe = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "roles",
      "ua:list_type": "OBJECT",
    }, { disableLogging: false });
    // Loop
    for (const loop of each(theUsersToAnswer.result.users, {
      captureIterations: true,
    })) {
      // Standard entities by UnifyApps
      const standardEntitiesByUnifyapps = op("standard_entities", "standard_entities_fetch_users_roles", {
        applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
        user: loop.id,
      }, { onError: "CONTINUE", disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
        itemToAdd: {
          id: loop.id,
          roles: standardEntitiesByUnifyapps.userRoles,
        },
        insertLocation: "END",
        captureAddedItem: false,
        listName: theirRolesInThe.items[0],
      }, { disableLogging: false });
    }
    // Side and Legal Admin
    const sideAndLegalAdmin = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          people: {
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
        additionalProperties: true,
        properties: {
          v_users: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_roles: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_legalAccess: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// each person's side and Legal Admin, from their roles in the Clavia app read against legalAccess (as LB | Review Table Access reads the caller)\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\nMap acc = m(v_legalAccess)\nList legalSide = l(acc.legalSideRoleIds).collect { s(it) }, adminLevel = l(acc.adminRoleIds).collect { s(it) }\nMap rolesOf = [:]\nl(v_roles).each { Object r -> Map x = m(r); rolesOf[s(x.id)] = l(x.roles).collect { s(it) } }\nList people = l(v_users).collect { Object o ->\n  Map u = m(o)\n  List rs = rolesOf[s(u.id)] ?: []\n  boolean legal = rs.any { it in legalSide }\n  Map p = [id: s(u.id), name: s(u.name), side: legal ? 'legal' : 'non-legal', isLegalAdmin: legal && rs.any { it in adminLevel }]\n  if (s(u.email)) p.email = s(u.email)\n  p\n}\nresult = [people: people]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_users: theUsersToAnswer.result.users.map((v) => v),
        v_roles: theirRolesInThe.items.map((v) => v),
        v_legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      people: sideAndLegalAdmin.result.people.map((v) => v),
    };
  },
);
