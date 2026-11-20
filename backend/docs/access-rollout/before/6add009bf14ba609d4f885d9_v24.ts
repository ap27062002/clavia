import { automation, callable, op, RUN, TRIGGER, USER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | Change Deal Team",
    description: "Adds a UnifyApps user to a request's deal team or removes one.",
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
        additionalProperties: false,
        properties: {
          error: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          id: {
            title: "Request",
            type: "string",
          },
          op: {
            description: "add | remove",
            title: "Op",
            type: "string",
          },
          side: {
            description: "add: business (default) | legal",
            title: "Side",
            type: "string",
          },
          title: {
            description: "add: their title on this deal, e.g. Account Executive",
            title: "Title",
            type: "string",
          },
          userId: {
            description: "The UnifyApps user to add or remove",
            title: "User",
            type: "string",
          },
        },
        required: [
          "id",
          "userId",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    // Storage
    const storage = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.id,
      readThroughSessionVariables: false,
    });
    // Lookup Request
    const lookupRequest = op("standard_entities", "standard_entities_lookup_entities", {
      filter: and(
        eq("id", t.userId),
      ),
      lookupType: "USER",
      page: {
        limit: 1,
        offset: 0,
      },
      fields: [
        "id",
        "name",
        "username",
        "deleted",
      ],
      type: "ByQuery",
    }, { onError: "CONTINUE" });
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          activity: {
            additionalProperties: true,
            type: "object",
          },
          error: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          updates: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          params: {
            additionalProperties: true,
            type: "object",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
          user: {
            additionalProperties: true,
            type: "object",
          },
          userEmail: {
            type: "string",
          },
          userId: {
            type: "string",
          },
          userName: {
            type: "string",
          },
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nString meId = str(binding.hasVariable('userId') ? userId : null)\nString meName = str(binding.hasVariable('userName') ? userName : null)\nString meEmail = str(binding.hasVariable('userEmail') ? userEmail : null)\nMap me = [userId: meId, name: meName, email: meEmail]\n\n// the deal team is our side's people working on it (the prototype's Deal Team), each a platform user; the other side's\n// people are the request's contact and its signers, not the deal team\nMap p = asMap(binding.hasVariable('params') ? params : null)\nMap r = row(binding.hasVariable('request') ? request : null)\nString op = str(p.op)\nString uid = str(p.userId)\n// the USER lookup by query, as the app's people picker reads users: a by-key read, like Fetch User, answers only for\n// the caller when they lack VIEW on users. It answers {response: {objects: [{id, name, username}]}}, no row for no such user\n// in a real run the lookup's `response` is a Hits bean, not a map, so asMap saw no rows and every add was refused\n// (LB-479); a pill into it (response.objects) is null too. `plain` turns a bean, array or JSON node into maps and lists.\ndef plain\nplain = { Object v ->\n    if (v == null || v instanceof CharSequence || v instanceof Number || v instanceof Boolean) return v\n    if (v instanceof Map) return ((Map) v).collectEntries { k, x -> [(str(k)): plain(x)] }\n    if (v instanceof Collection) return ((Collection) v).collect { plain(it) }\n    if (v.getClass().isArray()) return (v as List).collect { plain(it) }\n    String t = v.toString().trim()\n    if (t.startsWith('{') || t.startsWith('[')) { try { return plain(new groovy.json.JsonSlurper().parseText(t)) } catch (Exception e) {} }\n    try { return plain(new groovy.json.JsonSlurper().parseText(groovy.json.JsonOutput.toJson(v))) } catch (Exception e) { return null }\n}\ndef rowsOf = { Object o -> def p2 = plain(o); (p2 instanceof Map) ? ((Map) p2).values().toList() : asList(p2) }\ndef rawUser = binding.hasVariable('user') ? user : null\nList found = rowsOf(asMap(asMap(plain(rawUser)).response).objects)\nMap u = asMap(found.find { str(asMap(it).id) == uid })\nif (u.deleted == true) u = [:]\nlong now = nowMs()\nif (!r.id) return [ok: false, error: 'no such request']\n// only legal changes who is on the deal team (legal-activity.legal-intake-change-deal-team who_may: lawyer, legal admin)\nif (!asList(binding.hasVariable('teams') ? teams : null).collect { str(it) }.contains('6ae6e719bb03e47586493e1c'))\n    return [ok: false, error: 'Only legal can change the deal team, so nothing was changed.']\nif (!uid) return [ok: false, error: 'userId: the deal team is made of UnifyApps users']\nList team = asList(r.dealTeam).collect { asMap(it) }\nMap was = team.find { str(it.userId) == uid }\nif (op == 'add') {\n    if (!str(u.name) && !str(u.username)) return [ok: false, error: 'no UnifyApps user ' + uid]\n    if (was) return [ok: false, error: str(was.name) + ' is already on the deal team']\n    String side = str(p.side) == 'legal' ? 'legal' : 'business'\n    String name = str(u.name) ?: str(u.username)\n    Map person = [userId: uid, name: name, title: str(p.title), side: side, by: str(me.name), at: now]\n    return [ok: true, error: '', updates: [[actionType: 'SET', fieldName: 'properties.dealTeam', setValue: team + [person]]],\n            activity: [requestId: r.id, who: me, ev: 'team', what: 'added ' + name + ' to the deal team', at: now]]\n}\nif (op == 'remove') {\n    if (!was) return [ok: false, error: 'that person is not on the deal team']\n    List ups = [[actionType: 'SET', fieldName: 'properties.dealTeam', setValue: team.findAll { str(it.userId) != uid }]]\n    // removing the assignee also unassigns the request (the prototype's rule)\n    if (uid == str(r.assignee)) ups << [actionType: 'UNSET', fieldName: 'properties.assignee']\n    return [ok: true, error: '', updates: ups,\n            activity: [requestId: r.id, who: me, ev: 'team', what: 'removed ' + str(was.name) + ' from the deal team', at: now]]\n}\nreturn [ok: false, error: 'op must be add or remove']",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        params: t,
        request: storage,
        user: lookupRequest,
        userEmail: USER.contactDetails.email,
        userId: RUN.userId,
        userName: USER.name,
        teams: USER.userGroups.map((v) => v),
      },
    });
    // Condition
    if (and(
      eq(groovy.result.ok, "true"),
    )) {
      // Storage
      op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
        recordId: t.id,
        writeThroughSessionVariables: false,
        object_type: "legal_request",
        skipIfBlank: false,
        skipPermissionCheck: false,
        updateFields: groovy.result.updates,
        skipSchemaValidation: true,
        unsetIfNull: false,
      });
      // Storage
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: true,
        rawPayload: groovy.result.activity,
        writeThroughSessionVariables: false,
        inlineRefresh: false,
        object_type: "legal_activity",
        skipIfBlank: false,
        useUuid: false,
        batching: false,
      });
      // Callable
      return {
        error: "",
        ok: true,
      };
    } else {
      // Callable
      return {
        error: groovy.result.error,
        ok: false,
      };
    }
  },
);
