// Legal Intake | Update Field (6adca4097922217b4163b717), QA qa.unifyapps.com, saved v34, deployed #26 on 2026-11-21 (LB-995).
// Source as saved with compile_and_save_workflow. UAT still runs v27; backend/entities holds the UAT export (_12).
import { automation, callable, op, RUN, TRIGGER, USER, and, each, eq, or } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | Update Field",
    description: "Changes one field of a request from where it is shown (status pill, stage path, assignee picker, Details tab, Delete and its Undo) and writes the Activity line; status and stage keep each other consistent. The caller gate is the signed-in platform user (RUN.userId and the session's name and email): no OBJ_lb_member record is read for it and no role is checked; roles come later (dec.2026-10-31).",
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
          errors: {
            items: {
              type: "string",
            },
            type: "array",
          },
          maskError: {
            description: "No longer returned: nothing is masked at completion (LB-95, pm:answers.md:36). Kept so callers that read it do not break.",
            type: "string",
          },
          masked: {
            additionalProperties: true,
            description: "No longer returned: nothing is masked at completion (LB-95, pm:answers.md:36). Kept so callers that read it do not break.",
            type: "object",
          },
          ok: {
            type: "boolean",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          confirmed: {
            description: "S-45: cancelling voids every live signature request; the app asks first, then sends true",
            title: "Confirmed",
            type: "boolean",
          },
          expected: {
            description: "What the caller saw before this change: the status key, the stage index, or the follower list. When sent and the stored value differs, the change is refused.",
            title: "Expected",
          },
          field: {
            description: "title | status | stage | assignee | urgent | due | waitingOn | paper | proposedIn | governingLaw | counterpartyName | counterparty | contact (who signs for the other side: {name, role, email}; the name is required) | deal | dealName | type | mainDocumentId | fields | obligations | removed (true deletes the request, false undoes it)",
            title: "Field",
            type: "string",
          },
          force: {
            description: "true to mark Signed with unsigned documents",
            title: "Force",
            type: "boolean",
          },
          id: {
            title: "Request id",
            type: "string",
          },
          name: {
            description: "with field assignee: the person's name as the picker shows it; with no value, someone on the legal team known by name only",
            title: "Assignee name",
            type: "string",
          },
          value: {
            description: "The new value; a status key, a stage index, a user id, epoch ms or yyyy-mm-dd, a list, an object; for fields {name: value}, an empty value clears that field",
            title: "Value",
          },
        },
        required: [
          "id",
          "field",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    // Read who counts as legal on this tenant (Settings legalAccess)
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
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "properties.legalAccess",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Storage
    const storage = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.id,
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the caller's roles (a failed read counts as not a legal admin)
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the roles of the person the request is being given to (assignee only, else the caller again): only somebody on the Legal side may be given it (obj-lb-request.assign.r.only-the-legal-side-may-be-picked); a failed read counts as not on the Legal side
    const readTheNewAssignee = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
      user: `=IF(AND(${t.field} = "assignee", NOT(ISBLANK(${t.value}))), ${t.value}, ${RUN.userId})`,
    }, { onError: "CONTINUE", disableLogging: false });
    // Resolve the acting member and decide whether they may act on this request
    const resolveTheActingMember = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          full_name: {
            type: "string",
          },
          may_act: {
            type: "boolean",
          },
          member_key: {
            type: "string",
          },
          message: {
            type: "string",
          },
          resolved_by: {
            type: "string",
          },
          role: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          assignee_id: {
            type: "string",
          },
          assignee_roles: {
            items: {
              type: "string",
            },
            type: "array",
          },
          field: {
            type: "string",
          },
          legalAccess: {
            additionalProperties: true,
            type: "object",
          },
          need_request: {
            type: "string",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
          roles: {
            items: {
              type: "string",
            },
            type: "array",
          },
          user_email: {
            type: "string",
          },
          user_id: {
            type: "string",
          },
          user_name: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "// who is on which side and at which level: the role ids in legal_intake_settings.legalAccess, with no id in code and no fallback (legal-request.r.a-person-is-one-team-and-one-role, dec.2026-11-19.side-and-level-roles-given-by-six-teams)\nLEGAL_ACCESS_T = (binding.hasVariable('legalAccess') && binding.getVariable('legalAccess') instanceof Map) ? (Map) binding.getVariable('legalAccess') : [:]\nROLE_IDS_T = { Object o -> (o instanceof Collection || o instanceof Object[]) ? o.collect { it == null ? '' : it.toString().trim() }.findAll { it } : [] }\nLEGAL_SIDE_T = ROLE_IDS_T(LEGAL_ACCESS_T.legalSideRoleIds); NON_LEGAL_SIDE_T = ROLE_IDS_T(LEGAL_ACCESS_T.nonLegalSideRoleIds)\nADMIN_LEVEL_T = ROLE_IDS_T(LEGAL_ACCESS_T.adminRoleIds); SENIOR_LEVEL_T = ROLE_IDS_T(LEGAL_ACCESS_T.seniorRoleIds); JUNIOR_LEVEL_T = ROLE_IDS_T(LEGAL_ACCESS_T.juniorRoleIds)\n// an empty or unreadable setting refuses: nobody gets in by default\nACCESS_SET_T = !LEGAL_SIDE_T.isEmpty() && !NON_LEGAL_SIDE_T.isEmpty() && !ADMIN_LEVEL_T.isEmpty() && !SENIOR_LEVEL_T.isEmpty() && !JUNIOR_LEVEL_T.isEmpty()\nACCESS_UNSET_T = 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so nothing was done.'\n// the caller's app roles (standard_entities_fetch_users_roles) as text: userRoles may not arrive as a Groovy List, so ids are matched against its text; a failed read holds no role\nROLE_TEXT_T = { Object r -> try { if (r == null) return ''; if (r instanceof Collection || r instanceof Object[]) return String.valueOf(r as List); Object ur = (r instanceof Map) ? ((Map) r).get('userRoles') : r.userRoles; return ur == null ? '' : String.valueOf(ur) } catch (Exception e) { return '' } }\nHOLDS_T = { String t, List ids -> t != '' && ids.any { t.contains(it) } }\n// Who may change which field (dec.2026-11-02.who-may-change-a-request, pm:answers.md:192):\n// status and stage (Mark as Completed is a status) and the due date are the assignee's or a legal\n// admin's; the assignee is a legal admin's only. A legal admin holds the Legal access side role AND\n// the Admin level role, both (dec.2026-11-19.side-and-level-roles-given-by-six-teams); a failed\n// roles read counts as not a legal admin.\n// Deleting it (removed) is a legal admin's, as Legal Intake | Delete Request; every other field is legal's or the\n// requester's (legal-activity.legal-intake-update-field who_may: lawyer, legal admin, requester).\ndef value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof Collection || v instanceof Object[]) ? v.collect { it == null ? '' : it.toString() } : [] }\n\n\ndef uid = text(value('user_id'))\ndef email = text(value('user_email'))\ndef name = text(value('user_name'))\nboolean needRequest = text(value('need_request')) == 'true'\nMap req = asMap(value('request'))\nString reqId = text(req.id)\nString field = text(value('field'))\nString assigneeId = field == 'assignee' ? text(value('assignee_id')) : ''\nList roles = asList(value('roles'))\nString roleText = ROLE_TEXT_T(value('roles'))\nboolean onLegalSide = ACCESS_SET_T && HOLDS_T(roleText, LEGAL_SIDE_T)\n\nboolean hasId = uid != '' && uid != '0' && uid != '-1'\nboolean signedIn = hasId || email != ''\nString who = name != '' ? name : (email != '' ? email : uid)\n\nboolean legalAdmin = onLegalSide && HOLDS_T(roleText, ADMIN_LEVEL_T)\nboolean isAssignee = hasId && text(asMap(req.properties).assignee) == uid\nboolean isRequester = hasId && text(asMap(asMap(req.properties).submitter).userId) == uid\n\nboolean mayAct = false\nString message = ''\n\nif (!signedIn) {\n  message = 'You are not signed in, so nothing was recorded.'\n} else if (!ACCESS_SET_T) {\n  message = ACCESS_UNSET_T\n} else if (needRequest && reqId == '') {\n  message = 'That request could not be read, so nothing was done.'\n} else if (field == 'assignee' && !legalAdmin) {\n  message = 'Only a legal admin can assign a request, so nothing was changed.'\n} else if (field == 'assignee' && assigneeId != '' && !HOLDS_T(ROLE_TEXT_T(value('assignee_roles')), LEGAL_SIDE_T)) {\n  // only somebody on the Legal side may be given a request (obj-lb-request.assign.r.only-the-legal-side-may-be-picked);\n  // unassigning, or naming somebody the tenant has no user for, sends no id and is not this check's\n  message = 'Only somebody on the legal side can be given a request, so nothing was changed.'\n} else if (field in ['status', 'stage'] && !(isAssignee || legalAdmin)) {\n  message = 'Only the assignee or a legal admin can change the status, so nothing was changed.'\n} else if (field == 'due' && !(isAssignee || legalAdmin)) {\n  message = 'Only the assignee or a legal admin can change the due date, so nothing was changed.'\n} else if (field == 'removed' && !legalAdmin) {\n  message = 'Only a legal admin can delete a request, so nothing was changed.'\n} else if (!(field in ['assignee', 'status', 'stage', 'due', 'removed']) && !(onLegalSide || isRequester)) {\n  message = 'Only legal or the person who asked for this request can change it, so nothing was changed.'\n} else {\n  mayAct = true\n  message = 'Acting as ' + who + '.'\n}\n\nresult = [\n  may_act: mayAct,\n  verdict: mayAct ? 'allow' : 'deny',\n  message: message.toString(),\n  member_key: '',\n  full_name: (signedIn ? who : '').toString(),\n  role: legalAdmin ? 'legal admin' : (isAssignee ? 'assignee' : ''),\n  resolved_by: (signedIn ? 'session' : '').toString()\n]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        assignee_id: t.value,
        assignee_roles: readTheNewAssignee.userRoles.map((v) => v),
        field: t.field,
        legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        need_request: "true",
        request: storage,
        roles: readTheCallerS.userRoles.map((v) => v),
        user_email: USER.contactDetails.email,
        user_id: RUN.userId,
        user_name: USER.name,
      },
    }, { disableLogging: false });
    // Not allowed to act?
    if (and(
      eq(resolveTheActingMember.result.verdict, "deny"),
    )) {
      // Refuse without writing anything
      return {
        errors: [
          resolveTheActingMember.result.message,
        ],
        ok: false,
      };
    }
    // Read the intake settings, for the timezone of the due cutoff and the automations a cancel voids through (S-45)
    const readTheIntakeSettings = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "properties.timezone",
        "properties.automationIds",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          any: {
            type: "string",
          },
          voids: {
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
          settings: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\n// S-45: cancelling with confirmed=true voids each live signature request first, with the reason \"Request cancelled\":\n// one out with DocuSign through Legal Intake | DocuSign (voided in DocuSign, then here), any other through Signing\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nMap p = asMap(binding.hasVariable('params') ? params : null)\nMap r = row(binding.hasVariable('request') ? request : null)\nMap ids = [docusign: '6ae5ad4f6db84f2d75f8c4c9', sign: '6addd56ffabd1f57db884308'] + asMap(asMap(binding.hasVariable('settings') ? settings : null).automationIds)\nboolean cancel = str(p.field) == 'status' && str(p.value) == 'cancelled' && (p.confirmed == true || str(p.confirmed).toLowerCase() == 'true')\n// a void cannot be undone, so it runs only when the cancel itself will go through: not from Done or Cancelled (both final),\n// and not when the status moved under the caller (the plan's own refusals, checked here first)\nString cur = str(r.status)\nboolean moved = p.containsKey('expected') && p.expected != null && str(p.expected) != cur\nboolean goes = cancel && !(cur in ['done', 'cancelled']) && !moved\nList voids = !goes ? [] : asList(r.envelopes).collect { asMap(it) }.findAll { str(it.state) in ['out', 'expired'] }.collect { Map e ->\n    boolean viaDs = str(e.provider) == 'docusign' && str(e.state) == 'out'\n    [automationId: str(viaDs ? ids.docusign : ids.sign), requestId: str(r.id), envelopeId: str(e.id), reason: 'Request cancelled'] }\nreturn [any: voids ? 'true' : 'false', voids: voids]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        params: t,
        request: storage,
        settings: readTheIntakeSettings.objects[0].properties,
      },
    }, { disableLogging: false });
    // Variable
    const variable = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "voidErrors",
      "ua:list_type": "STRING",
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(groovy.result.any, "true"),
    )) {
      // Loop
      for (const loop of each(groovy.result.voids, {
        repeatMode: "SINGLE",
        captureIterations: true,
      })) {
        // Callable
        const callable = op("callables", "callables_call_automation", {
          automationId: loop.automationId,
          runtimeConnections: {},
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            envelopeId: loop.envelopeId,
            op: "void",
            reason: loop.reason,
            requestId: loop.requestId,
          },
          executeOnSameVM: false,
        }, { disableLogging: false });
        // Variable
        op("variable_by_unifyapps", "variable_by_unifyapps_add_items_to_list", {
          captureAddedItems: false,
          insertLocation: "END",
          itemsToAdd: [
            callable.error,
          ],
          listName: variable.items[0],
        }, { disableLogging: false });
      }
    }
    // Storage
    const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.id,
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Groovy
    const groovy2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          activities: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          becameDone: {
            type: "boolean",
          },
          errors: {
            items: {
              type: "string",
            },
            type: "array",
          },
          ok: {
            type: "boolean",
          },
          requestId: {
            type: "string",
          },
          updateFields: {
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
          firstRecord: {
            additionalProperties: true,
            type: "object",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
          record: {
            additionalProperties: true,
            type: "object",
          },
          settings: {
            additionalProperties: true,
            type: "object",
          },
          userId: {
            type: "string",
          },
          userName: {
            type: "string",
          },
          voidErrors: {
            items: {
              type: "string",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nMap rec = asMap(binding.hasVariable('record') ? record : null)\nMap pr = asMap(rec.properties)\nMap p = asMap(binding.hasVariable('params') ? params : null)\nMap st = asMap(binding.hasVariable('settings') ? settings : null)\nString userId = str(binding.hasVariable('userId') ? userId : null)\nString userName = str(binding.hasVariable('userName') ? userName : null)\nList assigneeRows = asList(binding.hasVariable('assigneeRows') ? assigneeRows : null)\nString field = str(p.field)\nObject value = p.containsKey('value') ? p.value : null\nboolean force = p.force == true || str(p.force) == 'true'\nlong now = nowMs()\nList updates = []\nList acts = []\nList errors = []\n// LB-95: true when this call moves the status into done from any other status\nboolean becameDone = false\n// only agreements are signed: a question's finish is Answered, a notice's Sent\nString doneLabel = str(pr.pipe) == 'advice' ? 'Answered' : str(pr.pipe) == 'notice' ? 'Sent' : 'Signed'\nMap STATUS_LABEL = [new: 'New', drafting: 'Drafting', negotiation: 'Negotiation', waiting: 'Waiting', signature: 'Out for signature', done: doneLabel, cancelled: 'Cancelled']\nMap PIPE = [draft: ['Intake','Drafting','Negotiation','Signing','Signed'], review: ['Intake','Review','Negotiation','Signing','Signed'],\n            advice: ['Intake','Research','Answered'], notice: ['Intake','Drafting','Notice Sent'], sign: ['Intake','Signing','Signed']]\nMap STAGE_STATUS = [Intake: 'new', Drafting: 'drafting', Review: 'drafting', Research: 'drafting', Negotiation: 'negotiation', Signing: 'signature', Signed: 'done', Answered: 'done', 'Notice Sent': 'done']\nList stages = PIPE[str(pr.pipe)] ?: PIPE.draft\ndef set = { String f, Object v -> updates << [actionType: 'SET', fieldName: 'properties.' + f, setValue: v] }\ndef unset = { String f -> updates << [actionType: 'UNSET', fieldName: 'properties.' + f] }\n// a line's time; the second line of one change is written a millisecond later, so time-then-id reads it second\n// LB-327: a status move reaches the person who asked; every other line stays unmarked, as before.\ndef act = { String what, String ev, long at = now -> Map line = [requestId: str(rec.id), who: [userId: userId, name: userName], ev: ev, what: what, at: at]; if (ev == 'status') line.internal = false; acts << line }\nString who = userName ?: 'Someone'\n// LB-88 / LB-127: `expected` is what the caller saw before it asked for the change. When it is sent and\n// the stored value is no longer that, the change is refused (r.refuses-when-the-status-moved-under-it,\n// dec.2026-10-29.a-stale-write-is-refused). Callers that send nothing keep today's behaviour.\nboolean hasExpected = p.containsKey('expected') && p.expected != null\nString curStatus = str(pr.status)\nString curLabel = STATUS_LABEL[curStatus] ?: (curStatus ?: 'unknown')\nint curStage = (pr.stage instanceof Number) ? (pr.stage as int) : ((str(pr.stage) ==~ /\\d+/) ? (str(pr.stage) as int) : 0)\nMap SIDE_SAID = [requester: 'the requester', counterparty: 'the other side', legal: 'legal']\n// r.leaving-waiting-writes-two-entries: leaving Waiting clears whichever side is stored\n// (dec.2026-10-29.leaving-waiting-clears-any-side) and writes the second line, after the move's line\ndef leaveWaiting = { ->\n    String side = str(pr.waitingOn)\n    if (side) unset('waitingOn')\n    act('is no longer waiting on ' + (side ? (SIDE_SAID[side] ?: ('the ' + side)) : 'anyone'), 'field', now + 1)\n}\n\nswitch (field) {\n    case 'title': set('title', str(value) ?: 'Untitled request'); act('renamed this to “' + (str(value) ?: 'Untitled request') + '”', 'field'); break\n    case 'status':\n        String k = str(value)\n        if (!STATUS_LABEL.containsKey(k)) { errors << 'unknown status ' + k; break }\n        // S-45: a confirmed cancel voids first, and a void moves Out for signature back to Negotiation; the void step already\n        // checked the caller's expected status against the first read, so that is the status compared here\n        boolean voidedFirst = k == 'cancelled' && (p.confirmed == true || str(p.confirmed).toLowerCase() == 'true')\n        String seenStatus = voidedFirst ? (str(asMap(asMap(binding.hasVariable('firstRecord') ? firstRecord : null).properties).status) ?: curStatus) : curStatus\n        if (hasExpected && str(p.expected) != seenStatus) { errors << 'the status moved under you: it is now ' + curLabel + '. Nothing was changed; look again before you move it'; break }\n        // r.done-is-the-end, r.cancelled-from-open-only: nothing moves a request off Done, Cancelled included\n        if (curStatus == 'done') { errors << 'this request is ' + doneLabel + ', and Done is the end: it cannot be moved to ' + STATUS_LABEL[k]; break }\n        if (k == curStatus) { errors << 'this request is already ' + curLabel + '. Nothing was changed'; break }\n        // S-45: cancelling asks first, then voids every live signature request with the reason “Request cancelled” (the steps\n        // before this plan do it on confirmed=true); one still live here was not voided, and nothing is cancelled\n        List liveEnvs = asList(pr.envelopes).collect { asMap(it) }.findAll { str(it.state) in ['out', 'expired'] }\n        if (k == 'cancelled' && liveEnvs) {\n            boolean confirmed = p.confirmed == true || str(p.confirmed).toLowerCase() == 'true'\n            List voidWhy = asList(binding.hasVariable('voidErrors') ? binding.getVariable('voidErrors') : null).collect { str(it) }.findAll { it }\n            int nl = liveEnvs.size()\n            if (!confirmed) errors << (nl == 1 ? 'A signature request is out.' : (nl + ' signature requests are out.')) + ' Cancelling voids ' + (nl == 1 ? 'it' : 'them') + ' with the reason “Request cancelled”, and the signers are told. Confirm to go ahead (confirmed=true).'\n            else errors << 'Could not void ' + (nl == 1 ? 'the signature request' : (nl + ' signature requests')) + (voidWhy ? ': ' + voidWhy.unique().collect { it.replaceAll(/\\.+$/, '') }.join('; ') : '') + '. Nothing was cancelled.'\n            break\n        }\n        if (k == 'done' && str(pr.pipe) != 'advice' && !force && (asMap(pr.signedCount).of ?: 0) > (asMap(pr.signedCount).signed ?: 0)) { errors << 'unsigned documents; pass force=true to mark it ' + STATUS_LABEL[k].toLowerCase() + ' anyway'; break }\n        set('status', k)\n        if (k == 'done' && curStatus != 'done') becameDone = true\n        // the stage follows the status where the path has that step\n        String stageName = k == 'done' ? stages[-1] : k == 'signature' ? 'Signing' : k == 'negotiation' ? 'Negotiation' : (k in ['drafting'] ? stages[1] : (k == 'new' ? 'Intake' : null))\n        if (stageName != null && stages.indexOf(stageName) >= 0) set('stage', stages.indexOf(stageName))\n        if (k == 'waiting') { if (curStatus != 'waiting') set('waitingOn', 'requester') }\n        else if (curStatus != 'waiting' && str(pr.waitingOn)) unset('waitingOn') // a side left over from before r.a-side-needs-the-waiting-status\n        act('moved this to ' + STATUS_LABEL[k], 'status')\n        if (curStatus == 'waiting' && k != 'waiting') leaveWaiting()\n        break\n    case 'stage':\n        int i = (value instanceof Number) ? value as int : -1\n        if (i < 0 || i >= stages.size()) { errors << 'stage must be 0..' + (stages.size() - 1) + ' for the ' + str(pr.pipe) + ' path'; break }\n        if (hasExpected && str(p.expected) != str(curStage)) { errors << 'the stage moved under you: it is now ' + stages[Math.min(curStage, stages.size() - 1)] + '. Nothing was changed; look again before you move it'; break }\n        // r.a-stage-moves-one-rung-at-a-time: one rung forward or back, and nothing at all from the last rung\n        if (curStatus == 'done' || curStage >= stages.size() - 1) { errors << 'the stage is ' + stages[-1] + ', the last rung, which is final'; break }\n        if (Math.abs(i - curStage) != 1) {\n            List near = [curStage - 1, curStage + 1].findAll { it >= 0 && it < stages.size() }.collect { stages[it] }\n            errors << 'a stage moves one rung at a time: from ' + stages[curStage] + ' only to ' + near.join(' or '); break\n        }\n        String st2 = STAGE_STATUS[stages[i]] ?: 'drafting'\n        // the last rung is done: the same unsigned-documents check the status path makes\n        if (st2 == 'done' && str(pr.pipe) != 'advice' && !force && (asMap(pr.signedCount).of ?: 0) > (asMap(pr.signedCount).signed ?: 0)) { errors << 'unsigned documents; pass force=true to mark it ' + doneLabel.toLowerCase() + ' anyway'; break }\n        set('stage', i); set('status', st2)\n        if (st2 == 'done' && curStatus != 'done') becameDone = true\n        if (curStatus != 'waiting' && str(pr.waitingOn)) unset('waitingOn') // a side left over from before r.a-side-needs-the-waiting-status\n        act('moved this to ' + stages[i], 'status')\n        if (curStatus == 'waiting' && st2 != 'waiting') leaveWaiting()\n        break\n    case 'assignee':\n        String uid = str(value)\n        // someone on the legal team the tenant has no user for yet: known by name only\n        if (!uid && str(p.name)) {\n            unset('assignee'); set('assigneeName', str(p.name))\n            if (str(pr.delegatedTo) == 'clavia') unset('delegatedTo')\n            act('assigned this to ' + str(p.name), 'assign'); break\n        }\n        if (!uid) { unset('assignee'); unset('assigneeName'); act('unassigned this', 'assign'); break }\n        Map arow = assigneeRows ? asMap(assigneeRows[0]) : [:]\n        String aname = str(p.name) ?: (str(arow.name) ?: (str(asMap(arow.properties).name) ?: (uid == userId && userName ? userName : uid)))\n        set('assignee', uid); set('assigneeName', aname)\n        // a person has it now: Clavia stops working it alone (a first pass before a lawyer stays)\n        if (str(pr.delegatedTo) == 'clavia') unset('delegatedTo')\n        act(uid == userId ? 'took this on' : ('assigned this to ' + aname), 'assign'); break\n    case 'urgent': boolean u = value == true || str(value) == 'true'; set('urgent', u); act(u ? 'marked this urgent' : 'cleared the urgent flag', 'field'); break\n    case 'due':\n        // a due date set by hand records a person as its source, not the rule or requester it replaced (LB-94)\n        // LB-112: the 17:00 cutoff is in the intake settings timezone, read as Route Request reads it (Asia/Kolkata when unset)\n        ZoneId dz = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n        Long d = (value instanceof Number) ? (value as long) : null\n        if (d == null) { try { d = LocalDate.parse(str(value)).atTime(17, 0).atZone(dz).toInstant().toEpochMilli() } catch (Exception e) { errors << 'due must be epoch ms or yyyy-mm-dd' } }\n        if (d != null) { set('due', d); set('dueSource', 'manual'); act('changed Due to ' + Instant.ofEpochMilli(d).atZone(dz).toLocalDate().toString(), 'field') }\n        break\n    case 'waitingOn':\n        String w = str(value); if (w && !(w in ['requester','counterparty','legal'])) { errors << 'waitingOn must be requester | counterparty | legal'; break }\n        // r.a-side-needs-the-waiting-status: a side is stored only while the request is Waiting (clearing one is always allowed)\n        if (w && curStatus != 'waiting') { errors << 'a side to wait on needs the Waiting status, and this request is ' + curLabel; break }\n        if (w) set('waitingOn', w) else unset('waitingOn'); act(w ? ('is now waiting on the ' + w) : 'is no longer waiting on anyone', 'field'); break\n    case 'paper': String pp = str(value); if (!(pp in ['ours','theirs'])) { errors << 'paper must be ours | theirs'; break }; set('paper', pp); act('set Starts from to ' + (pp == 'ours' ? 'our template' : 'their paper'), 'field'); break\n    case 'proposedIn': set('proposedIn', str(value)); act('set Proposed in to ' + str(value), 'field'); break\n    case 'contact':\n        // who signs for them: {name, role, email}; once named it is no longer on the request's missing list\n        Map ct = asMap(pr.contact) + asMap(value).findAll { k, v -> k in ['name', 'role', 'email'] && str(v) }\n        if (!str(ct.name)) { errors << 'contact takes {name, role, email}'; break }\n        // an email being set that is not one (a hidden value, stars, or a typo) is refused rather than stored\n        if (str(asMap(value).email) && !(str(asMap(value).email) ==~ /[^@\\s*]+@[^@\\s*]+\\.[^@\\s*]{2,}/)) { errors << 'contact.email is not an email address (it may have been hidden before it reached you): ask the person to type it on the request card'; break }\n        set('contact', ct); set('missing', asList(pr.missing).findAll { str(it) != 'Who signs for them' })\n        act('set who signs for them to ' + str(ct.name) + (str(ct.role) ? (', ' + str(ct.role)) : ''), 'field'); break\n    case 'governingLaw': set('governingLaw', str(value)); act('set Governing law to ' + str(value), 'field'); break\n    case 'counterpartyName': set('counterpartyName', str(value)); set('counterparty', asMap(pr.counterparty) + [name: str(value)]); act('set Counterparty to ' + str(value), 'field'); break\n    case 'counterparty': Map c = asMap(pr.counterparty) + asMap(value); set('counterparty', c); if (c.name) set('counterpartyName', str(c.name)); act('updated the counterparty details', 'field'); break\n    case 'deal': Map d2 = asMap(pr.deal) + asMap(value); set('deal', d2); if (d2.name) set('dealName', str(d2.name)); act('updated the deal details', 'field'); break\n    case 'dealName': set('dealName', str(value)); set('deal', asMap(pr.deal) + [name: str(value)]); act('set Deal to ' + str(value), 'field'); break\n    case 'mainDocumentId': set('mainDocumentId', str(value)); break\n    case 'type': List TYPES = ['NDA','Contract review','Drafting','Advice','Termination','Privacy','Signature']; if (!TYPES.contains(str(value))) { errors << 'unknown type'; break }; set('type', str(value)); act('set Type to ' + str(value), 'field'); break\n    case 'fields':\n        // the Settings › Fields values, by name: a name given an empty value is cleared\n        if (!(value instanceof Map) || ((Map) value).isEmpty()) { errors << 'fields takes {name: value}'; break }\n        Map fs = [:] + asMap(pr.fields)\n        ((Map) value).each { k, v -> String n = str(k); if (!n) return\n            if (str(v)) { if (str(fs[n]) != str(v)) { fs[n] = str(v); act('set ' + n + ' to ' + str(v), 'field') } }\n            else if (fs.containsKey(n)) { fs.remove(n); act('cleared ' + n, 'field') } }\n        set('fields', fs); break\n    case 'obligations':\n        // the request's obligations as the Obligations page keeps them; their own history says who did what\n        if (!(value instanceof List)) { errors << 'obligations takes a list'; break }\n        set('obligations', value); break\n    case 'removed':\n        // ⋯ Delete Request and the row's Delete: a soft delete the list stops showing; false is the toast's Undo\n        boolean rm = value == true || str(value) == 'true'\n        if (rm && pr.removed == true) { errors << 'already deleted'; break }\n        if (!rm && pr.removed != true) { errors << 'not deleted'; break }\n        set('removed', rm); act(rm ? 'deleted this request' : 'restored this request', 'event'); break\n    default: errors << 'field ' + field + ' cannot be changed here'\n}\nif (!errors) set('lastActivityAt', now)\nreturn [ok: errors.isEmpty(), errors: errors, updateFields: updates, activities: acts, requestId: str(rec.id), becameDone: errors.isEmpty() && becameDone]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        firstRecord: storage,
        params: t,
        record: storage2,
        settings: readTheIntakeSettings.objects[0].properties,
        userId: RUN.userId,
        userName: USER.name,
        voidErrors: variable.items.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(groovy2.result.ok, "True"),
    )) {
      // Read the request again just before the write
      const readTheRequestAgain = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        id: t.id,
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Refuse when the request moved since it was first read
      const refuseWhenTheRequest = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            errors: {
              items: {
                type: "string",
              },
              type: "array",
            },
            ok: {
              type: "boolean",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            after: {
              additionalProperties: true,
              type: "object",
            },
            before: {
              additionalProperties: true,
              type: "object",
            },
            field: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        code: "// LB-88 r.refuses-when-the-status-moved-under-it: read the request again just before the write, and\n// refuse when what this change was planned from moved since the run first read it. Only the values the\n// named field's change depends on are compared, so an unrelated change made meanwhile does not refuse it.\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\nMap a = asMap(asMap(binding.hasVariable('before') ? before : null).properties)\nMap b = asMap(asMap(binding.hasVariable('after') ? after : null).properties)\nString field = str(binding.hasVariable('field') ? field : null)\nMap LABEL = [new: 'New', drafting: 'Drafting', negotiation: 'Negotiation', waiting: 'Waiting', signature: 'Out for signature', done: 'Done', cancelled: 'Cancelled']\nList errors = []\nif (field in ['status', 'stage', 'waitingOn']) {\n    if (str(a.status) != str(b.status)) errors << 'the status moved under you while this change ran: it is now ' + (LABEL[str(b.status)] ?: str(b.status)) + '. Nothing was changed; look again before you move it'\n    else if (str(a.stage) != str(b.stage)) errors << 'the stage moved under you while this change ran. Nothing was changed; look again before you move it'\n    else if (str(a.waitingOn) != str(b.waitingOn)) errors << 'who this waits on changed under you while this change ran. Nothing was changed; look again'\n}\nif (field == 'followers' && (asList(a.followers).collect { str(it) } as Set) != (asList(b.followers).collect { str(it) } as Set)) errors << 'the followers changed under you while this change ran. Nothing was changed; look again before you change them'\nreturn [ok: errors.isEmpty(), errors: errors]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          after: readTheRequestAgain,
          before: storage2,
          field: t.field,
        },
      }, { disableLogging: false });
      // Still as it was read?
      if (and(
        eq(refuseWhenTheRequest.result.ok, "True"),
      )) {
        // Storage
        op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
          recordId: t.id,
          writeThroughSessionVariables: false,
          object_type: "legal_request",
          skipIfBlank: false,
          skipPermissionCheck: false,
          updateFields: groovy2.result.updateFields.map((v) => ({
            actionType: v.actionType,
            fieldName: v.fieldName,
            setValue: v.setValue,
          })),
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { disableLogging: false });
        // Storage
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
          useRawPayload: false,
          object_type: "legal_activity",
          skipIfBlank: false,
          records: groovy2.result.activities.map((v) => ({
            at: v.at,
            attachments: {
              "ua:type": "mappedArray",
              source: v.attachments,
              items: v.attachments[0],
            },
            contractId: v.contractId,
            ev: v.ev,
            internal: v.internal,
            mentions: {
              "ua:type": "mappedArray",
              source: v.mentions,
              items: v.mentions[0],
            },
            msg: v.msg,
            ref: v.ref,
            replyTo: v.replyTo,
            requestId: v.requestId,
            rule: v.rule,
            to: v.to,
            via: v.via,
            what: v.what,
            who: v.who,
          })),
          skipUpdate: false,
          skipSchemaValidation: false,
        }, { disableLogging: false });
      } else {
        // Refuse: the request moved under the change, nothing written
        return {
          errors: refuseWhenTheRequest.result.errors.map((v) => v),
          ok: false,
          request: readTheRequestAgain.properties,
        };
      }
    }
    // Storage
    const storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.id,
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // If/else
    if (or(
      eq(t.field, "counterpartyName"),
      eq(t.field, "counterparty"),
    )) {
      // Callable
      op("callables", "callables_call_automation", {
        automationId: "6af6f0e9f3a78544d06d173a",
        distributeLoad: false,
        runtimeConnections: {},
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          op: "add-names",
          requestId: t.id,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      errors: groovy2.result.errors.map((v) => v),
      ok: groovy2.result.ok,
      request: storage3.properties,
    };
  },
);
