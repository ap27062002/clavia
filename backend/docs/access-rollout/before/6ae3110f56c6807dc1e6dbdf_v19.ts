import { automation, callable, op, RUN, TRIGGER, USER, and, eq, missing, or } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | Route Request",
    description: "Runs the ordered routing rules over one legal_request and writes the first fit's owner, handling, rule name and due date onto it, with one assign entry on its activity thread. The matched rule's working days are a floor under a date the requester asked for. A request already triaged is refused unless the caller asks for it again on purpose. The caller gate is the signed-in platform user (RUN.userId and the session's name and email): no OBJ_lb_member record is read for it and no role is checked; roles come later (dec.2026-10-31). No OBJ_lb_member record is read at all: a rule's assign_to is the owner's platform user id (blank means no owner) and the owner's name comes from the platform users; a team condition matches the request's own team code or one of the submitter's platform team ids. Refuses an anonymous, missing, 0 or -1 user.",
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
          activity: {
            additionalProperties: true,
            type: "object",
          },
          assignee: {
            type: "string",
          },
          assigneeName: {
            type: "string",
          },
          due: {
            type: "integer",
          },
          dueIn: {
            type: "integer",
          },
          dueSource: {
            type: "string",
          },
          errors: {
            items: {
              type: "string",
            },
            type: "array",
          },
          fell: {
            type: "boolean",
          },
          handling: {
            type: "string",
          },
          matched: {
            type: "boolean",
          },
          number: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          requestId: {
            type: "string",
          },
          ruleKey: {
            type: "string",
          },
          ruleName: {
            type: "string",
          },
          say: {
            type: "string",
          },
          triaged: {
            type: "boolean",
          },
          truncated: {
            type: "boolean",
          },
          warnings: {
            items: {
              type: "string",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          again: {
            description: "true to re-route a request that is already triaged; without it such a request is refused and nothing is written",
            title: "Run the rules again on purpose",
            type: "boolean",
          },
          caseId: {
            description: "Filled in by the platform for the agent; leave it out",
            title: "Chat",
            type: "string",
          },
          id: {
            description: "The legal_request row id",
            title: "Request",
            type: "string",
          },
        },
        required: [
          "id",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    // Reject a blank request id
    if (or(
      missing(t.id),
      eq(t.id, ""),
    )) {
      // Report the missing input
      return {
        activity: {},
        assignee: "",
        assigneeName: "",
        due: 0,
        dueIn: 0,
        dueSource: "",
        errors: [
          "A request id is required.",
        ],
        fell: false,
        handling: "",
        matched: false,
        number: "",
        ok: false,
        requestId: "",
        ruleKey: "",
        ruleName: "",
        say: "",
        triaged: false,
        truncated: false,
        warnings: [],
      };
    }
    // Read the request being routed
    const readTheRequestBeing = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.id,
      readThroughSessionVariables: false,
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
          is_anonymous: {
            type: "string",
          },
          need_request: {
            type: "string",
          },
          request: {
            additionalProperties: true,
            type: "object",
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
          parent: {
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
      code: "// The caller is the signed-in platform user (dec.2026-10-31): no member record is read and no role is checked; roles come later.\ndef value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\n\ndef uid = text(value('user_id'))\ndef email = text(value('user_email'))\ndef name = text(value('user_name'))\nboolean needRequest = text(value('need_request')) == 'true'\nMap req = asMap(value('request'))\nString reqId = text(req.id)\n\nboolean anon = text(value('is_anonymous')).toLowerCase() == 'true'\nboolean hasId = uid != '' && uid != '0' && uid != '-1' && uid != 'null'\n// Refuse only an anonymous, missing, 0 or -1 user: an email alone is not a signed-in user.\nboolean signedIn = !anon && hasId\nString who = name != '' ? name : (email != '' ? email : uid)\n\n// legal does this, or the automation that files a request (who_may: lawyer, legal admin, Clavia)\nboolean legalOrRun = (value('teams') instanceof Collection && ((Collection) value('teams')).collect { text(it) }.contains('6ae6e719bb03e47586493e1c')) ||\n    ['6ae307518ca2527ac1dab5bb', '6adca356a9322f77ca4a336b'].contains(text(value('parent')))\nboolean mayAct = false\nString message = ''\n\nif (!signedIn) {\n  message = 'You are not signed in, so nothing was recorded.'\n} else if (needRequest && reqId == '') {\n  message = 'That request could not be read, so nothing was done.'\n} else if (!legalOrRun) {\n  message = 'Only legal can route a request, so nothing was done.'\n} else {\n  mayAct = true\n  message = 'Acting as ' + who + '.'\n}\n\nresult = [\n  may_act: mayAct,\n  verdict: mayAct ? 'allow' : 'deny',\n  message: message.toString(),\n  member_key: '',\n  full_name: (signedIn ? who : '').toString(),\n  role: '',\n  resolved_by: (signedIn ? 'session' : '').toString()\n]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        is_anonymous: RUN.isAnonymousUser,
        need_request: "true",
        request: {
          id: readTheRequestBeing.id,
          properties: readTheRequestBeing.properties,
        },
        user_email: USER.contactDetails.email,
        user_id: RUN.userId,
        user_name: USER.name,
        parent: RUN.parentWorkflowId,
        teams: USER.userGroups.map((v) => v),
      },
    }, { disableLogging: false });
    // Not allowed to act?
    if (and(
      eq(resolveTheActingMember.result.verdict, "deny"),
    )) {
      // Refuse without writing anything
      return {
        activity: {},
        assignee: readTheRequestBeing.properties.assignee,
        assigneeName: readTheRequestBeing.properties.assigneeName,
        due: readTheRequestBeing.properties.due,
        dueIn: 0,
        dueSource: readTheRequestBeing.properties.dueSource,
        errors: [
          resolveTheActingMember.result.message,
        ],
        fell: false,
        handling: readTheRequestBeing.properties.handling,
        matched: false,
        number: readTheRequestBeing.properties.number,
        ok: false,
        requestId: readTheRequestBeing.id,
        ruleKey: "",
        ruleName: readTheRequestBeing.properties.ruleName,
        say: "",
        triaged: readTheRequestBeing.properties.triaged,
        truncated: false,
        warnings: [],
      };
    }
    // Decide whether this run may route the request at all
    const decideWhetherThisRun = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          message: {
            type: "string",
          },
          number: {
            type: "string",
          },
          request_id: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
          was_triaged: {
            type: "boolean",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          again: {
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
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef lower = { v -> text(v).toLowerCase() }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\n\nMap req = asMap(value('request'))\nMap p = asMap(req.properties)\nString reqId = text(req.id)\nString number = text(p.number)\nString label = number != '' ? number : reqId\nboolean triaged = lower(p.triaged) == 'true'\nboolean onPurpose = lower(value('again')) == 'true'\n\nString verdict = 'allow'\nString message = ''\nif (reqId == '') {\n  verdict = 'refuse'\n  message = 'That request could not be read, so nothing was done.'\n} else if (triaged && !onPurpose) {\n  verdict = 'refuse'\n  message = label + ' has already been triaged, so the routing rules were not run over it again and nothing was changed. Ask for it again on purpose to re-route it.'\n} else if (triaged) {\n  message = 'Re-routing ' + label + ' on purpose.'\n} else {\n  message = 'Routing ' + label + '.'\n}\n\nreturn [\n  verdict: verdict.toString(),\n  message: message.toString(),\n  request_id: reqId.toString(),\n  number: number.toString(),\n  was_triaged: triaged\n]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        again: t.again,
        request: readTheRequestBeing,
      },
    }, { disableLogging: false });
    // Already triaged, and nobody asked for it again on purpose?
    if (and(
      eq(decideWhetherThisRun.result.verdict, "refuse"),
    )) {
      // Refuse without writing anything
      return {
        activity: {},
        assignee: readTheRequestBeing.properties.assignee,
        assigneeName: readTheRequestBeing.properties.assigneeName,
        due: readTheRequestBeing.properties.due,
        dueIn: 0,
        dueSource: readTheRequestBeing.properties.dueSource,
        errors: [
          decideWhetherThisRun.result.message,
        ],
        fell: false,
        handling: readTheRequestBeing.properties.handling,
        matched: false,
        number: readTheRequestBeing.properties.number,
        ok: false,
        requestId: readTheRequestBeing.id,
        ruleKey: "",
        ruleName: readTheRequestBeing.properties.ruleName,
        say: "",
        triaged: readTheRequestBeing.properties.triaged,
        truncated: false,
        warnings: [],
      };
    }
    // Read the intake settings, for the working-day arithmetic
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
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the rules that are switched on, in rule order, at most two hundred of them
    const readTheRulesThat = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_on", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_routing_rule",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_rule_order",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        limit: 200,
        offset: 0,
        paginateBy: "OFFSET",
      },
      includeTotalCount: true,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the platform users the rules assign to, to name the owner; a failed read leaves the name blank
    const readThePlatformUsers = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "name",
      ],
      criteria: {
        field: "id",
        op: "IN",
        values: readTheRulesThat.objects.map((v) => v.properties.assign_to),
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the submitter as a platform user, for their platform teams; a failed read means no team
    const readTheSubmitterAs = op("standard_entities", "standard_entities_fetch_users_by_criteria", {
      projections: [
        "id",
        "staticUserGroups",
        "dynamicUserGroups",
      ],
      criteria: {
        field: "id",
        op: "IN",
        values: [
          readTheRequestBeing.properties.submitter.userId,
        ],
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Find the first rule that fits, and work out the owner, handling and due date
    const findTheFirstRule = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          activity: {
            additionalProperties: true,
            type: "object",
          },
          assignee: {
            type: "string",
          },
          assignee_name: {
            type: "string",
          },
          due: {
            type: "integer",
          },
          due_in: {
            type: "integer",
          },
          due_note: {
            type: "string",
          },
          due_source: {
            type: "string",
          },
          fell: {
            type: "boolean",
          },
          handling: {
            type: "string",
          },
          matched: {
            type: "boolean",
          },
          now: {
            type: "integer",
          },
          number: {
            type: "string",
          },
          request_id: {
            type: "string",
          },
          rule_key: {
            type: "string",
          },
          rule_name: {
            type: "string",
          },
          rule_order: {
            type: "integer",
          },
          rules_read: {
            type: "integer",
          },
          say: {
            type: "string",
          },
          team_code: {
            type: "string",
          },
          truncated: {
            type: "boolean",
          },
          type_code: {
            type: "string",
          },
          warnings: {
            items: {
              type: "string",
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
          actor_name: {
            type: "string",
          },
          agent_case: {
            type: "string",
          },
          cap: {
            type: "integer",
          },
          has_more: {
            type: "boolean",
          },
          now: {
            type: "number",
          },
          owners: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
          rules: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          settings: {
            additionalProperties: true,
            type: "object",
          },
          submitter_dynamic_groups: {
            items: {
              type: "string",
            },
            type: "array",
          },
          submitter_groups: {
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
      code: "import java.time.*\n\ndef value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef lower = { v -> text(v).toLowerCase() }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef longOf = { v -> if (v == null) return 0L; if (v instanceof Number) return ((Number) v).longValue(); String s = text(v); if (s == '') return 0L; try { return new BigDecimal(s).longValue() } catch (Exception e) { return 0L } }\ndef intOf = { v -> if (v == null) return 0; if (v instanceof Number) return ((Number) v).intValue(); String s = text(v); if (s == '') return 0; try { return new BigDecimal(s).intValue() } catch (Exception e) { return 0 } }\ndef code = { v -> lower(v).replaceAll(' ', '_') }\n\n// Working-day arithmetic, as the rest of the Legal Intake family counts it: n working days\n// after `from`, starting the next working day when `from` is after the cutoff or on a\n// non-working day; the result is at 17:00 in the settings timezone.\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(text(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { text(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { text(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = text(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nlong now = longOf(value('now'))\nif (now <= 0L) { now = System.currentTimeMillis() }\n\nMap req = asMap(value('request'))\nMap p = asMap(req.properties)\nString reqId = text(req.id)\nString number = text(p.number)\n\nMap st = asMap(value('settings'))\n// People are platform users: a rule's assign_to is the owner's platform user id, and the owner's name comes\n// from the platform users read. The submitter's platform team ids come from the platform users read too.\nList owners = asList(value('owners'))\nList subGroups = (asList(value('submitter_groups')) + asList(value('submitter_dynamic_groups'))).collect { text(it) }.findAll { it != '' }\nList ruleRows = asList(value('rules'))\nboolean truncated = lower(value('has_more')) == 'true'\nint cap = intOf(value('cap'))\nif (cap <= 0) { cap = 200 }\n\n// The request's facts, in the vocabulary the routing rules are written in. The legal object\n// stores the type's LABEL ('Contract review') while a rule names the CODE ('contract_review'),\n// and the request copies the submitter's team as a label while a rule names its code.\ndef TYPE_CODE = ['nda':'nda','contract review':'contract_review','drafting':'drafting','advice':'advice','termination':'termination','privacy':'privacy','signature':'signature']\nString reqType = TYPE_CODE[lower(p.type)] ?: code(p.type)\nMap sub = asMap(p.submitter)\nString reqTeam = code(sub.team)\nString reqPaper = lower(p.paper)\nString reqSource = lower(p.source)\nString reqWhere = lower(p.where)\nString words = (text(p.title) + ' ' + text(p.detail)).toLowerCase().trim()\nMap deal = asMap(p.deal)\nObject dealValue = deal.containsKey('value') ? deal.value : null\n\ndef unknownFields = [] as LinkedHashSet\ndef badThresholds = [] as LinkedHashSet\n\ndef hasOne = { String v, List vals -> v != '' && vals.any { it.toLowerCase() == v } }\n\ndef condHolds = { Map rule, Object c ->\n  Map cond = asMap(c)\n  String f = lower(cond.field)\n  List vals = asList(cond.values).collect { text(it) }.findAll { it != '' }\n  if (f == 'type') { return hasOne(reqType, vals) }\n  if (f == 'team') { return hasOne(reqTeam, vals) || vals.any { v -> subGroups.contains(v) } }\n  if (f == 'paper') { return hasOne(reqPaper, vals) }\n  if (f == 'source') { return hasOne(reqSource, vals) }\n  if (f == 'where') { return hasOne(reqWhere, vals) }\n  if (f == 'mentions') { return words != '' && vals.any { words.contains(it.toLowerCase()) } }\n  if (f == 'value') {\n    if (vals.isEmpty()) { return false }\n    def th = null\n    try { th = new BigDecimal(vals[0]) } catch (Exception e) { th = null }\n    if (th == null) {\n      badThresholds << ('rule ' + intOf(rule.rule_order) + ', ' + text(rule.name) + ', threshold \"' + vals[0] + '\"')\n      return false\n    }\n    if (dealValue == null || text(dealValue) == '') { return false }\n    def dv = null\n    try { dv = new BigDecimal(text(dealValue)) } catch (Exception e) { return false }\n    return dv.compareTo(th) >= 0\n  }\n  unknownFields << (f == '' ? '(blank)' : f)\n  return false\n}\n\n// The first rule in order whose every condition fits decides. Every condition of the rule\n// under test is evaluated, so a field it cannot read and a threshold it cannot parse are\n// still collected for the message.\ndef sorted = ruleRows.findAll { it != null }.sort { a, b -> intOf(asMap(a).rule_order) <=> intOf(asMap(b).rule_order) }\nMap hit = null\nfor (r in sorted) {\n  Map rule = asMap(r)\n  List conds = asList(rule.conditions)\n  boolean all = true\n  for (c in conds) { if (!condHolds(rule, c)) { all = false } }\n  if (all) { hit = rule; break }\n}\n\nboolean matched = hit != null\nString ruleKey = matched ? text(hit.rule_key) : ''\nint ruleOrder = matched ? intOf(hit.rule_order) : 0\nString assignKey = matched ? text(hit.assign_to) : ''\n// A blank assign_to means no owner. A user the read did not return keeps a blank name.\nString assigneeId = assignKey\ndef ownerUser = assignKey == '' ? null : owners.find { u -> text(asMap(u).id) == assignKey }\nString assigneeName = ownerUser == null ? '' : text(asMap(ownerUser).name)\n\ndef HANDLING_TO_LEGAL = ['clavia':'ai','first':'ai_then_lawyer','lawyer':'lawyer']\ndef HANDLING_LABEL = ['clavia':'Clavia, end to end','first':'Clavia first, then a lawyer','lawyer':'A lawyer']\nString ruleHandling = matched ? lower(hit.handling) : 'lawyer'\nif (ruleHandling == '') { ruleHandling = 'lawyer' }\nString handling = HANDLING_TO_LEGAL[ruleHandling] ?: 'lawyer'\n\n// Nothing fitting is a real outcome and not a failure, so the answer still carries a rule\n// name. A read cut short cannot change WHICH rule wins (the first fit in rule order wins and\n// an unread rule sorts after it); it only changes what a \"nothing fitted\" answer may claim.\nString NO_FIT = 'No routing rule fits'\nString NOT_ALL_READ = 'The routing rules could not all be read'\nString ruleName = matched ? text(hit.name) : (truncated ? NOT_ALL_READ : NO_FIT)\nif (matched && ruleName == '') { ruleName = ruleKey }\n\n// The matched rule's working days are a FLOOR under the date the person asking named: the\n// stored date is the later of the two, and the source records the requester either way.\nint ruleDays = (matched && intOf(hit.due_days) > 0) ? intOf(hit.due_days) : 0\nlong neededBy = longOf(p.neededBy)\nlong existingDue = longOf(p.due)\nString existingSource = lower(p.dueSource)\nint defaultDueIn = intOf(st.defaultDueIn)\n\nlong due = 0L\nString dueSource = ''\nString dueNote = ''\nint dueIn = 0\n\nif (matched && ruleDays > 0) {\n  long floorMs = dueAfter(now, ruleDays, st)\n  dueIn = ruleDays\n  String days = ruleDays + ' working day' + (ruleDays == 1 ? '' : 's')\n  if (neededBy > 0) {\n    due = Math.max(neededBy, floorMs)\n    dueSource = 'requester'\n    dueNote = neededBy >= floorMs\n      ? ('keeping the date the requester asked for, which is later than the rule\\'s ' + days)\n      : ('due in ' + days + ', because the rule\\'s days are a floor the requester\\'s earlier date cannot undercut')\n  } else {\n    due = floorMs\n    dueSource = 'rule'\n    dueNote = 'due in ' + days\n  }\n} else if (existingDue > 0) {\n  // No rule days to floor by: the due date the request already carries is the floor, and a\n  // later date the requester asked for still wins, with the requester as the source.\n  if (neededBy > 0) {\n    due = Math.max(neededBy, existingDue)\n    dueSource = 'requester'\n    dueNote = neededBy >= existingDue\n      ? 'keeping the date the requester asked for, which is later than the due date it already carried'\n      : 'keeping the due date it already carried, which the requester\\'s earlier date cannot undercut'\n  } else {\n    due = existingDue\n    dueSource = existingSource\n    dueNote = matched ? 'due date unchanged because the rule sets no working days' : 'due date unchanged'\n  }\n} else {\n  // LB-428: no default due date; without a rule's days the requester's date is the due date, else there is none\n  long floorMs = 0L\n  if (neededBy > 0) {\n    due = Math.max(neededBy, floorMs)\n    dueSource = 'requester'\n    dueNote = 'it carried no due date, so the date the requester asked for was stored'\n  } else if (floorMs > 0) {\n    due = floorMs\n    dueSource = 'default'\n    dueNote = 'it carried no due date, so the settings\\' default of ' + defaultDueIn + ' working day' + (defaultDueIn == 1 ? '' : 's') + ' applies'\n  } else {\n    due = 0L\n    dueSource = existingSource\n    dueNote = 'due date unchanged'\n  }\n}\n\nString say\nif (matched) {\n  List bits = []\n  bits << ('Routed by the “' + ruleName + '” rule')\n  bits << (assigneeId == '' ? 'left unassigned' : ('assigned to ' + (assigneeName != '' ? assigneeName : ('user ' + assigneeId))))\n  bits << ((HANDLING_LABEL[ruleHandling] ?: ruleHandling).toLowerCase())\n  if (dueNote != '') { bits << dueNote }\n  say = bits.join(', ')\n} else if (truncated) {\n  say = 'More than ' + cap + ' routing rules exist, so not all of them were read, and none of the ones read fits this request. It waits unassigned for a lawyer to pick it up. The rules themselves may be fine.'\n} else {\n  say = 'No routing rule fits this request, so it waits unassigned for a lawyer to pick it up.'\n}\nif (!matched && dueNote != '' && dueNote != 'due date unchanged') { say = say + ' Also, ' + dueNote + '.' }\n\nList warnings = []\nif (!unknownFields.isEmpty()) { warnings << ('Condition field(s) not understood and treated as no match: ' + unknownFields.toList().join(', ') + '.') }\nif (!badThresholds.isEmpty()) { warnings << ('Deal-value threshold(s) that cannot be read as a number, so the rule can never fit: ' + badThresholds.toList().join('; ') + '.') }\nif (truncated) { warnings << ('More than ' + cap + ' routing rules are switched on, so only the first ' + cap + ' in rule order were read.') }\nString sayFull = warnings.isEmpty() ? say : (say + ' ' + warnings.join(' '))\n\nString meId = text(value('user_id'))\nString meName = text(value('user_name'))\nString meEmail = text(value('user_email'))\nString actorName = text(value('actor_name'))\nMap me = [userId: meId, name: meName != '' ? meName : actorName, email: meEmail]\nboolean agentCall = text(value('agent_case')) != ''\nMap who = agentCall ? [name: 'Clavia', agent: true, onBehalfOf: me] : me\nMap activity = [\n  requestId: reqId,\n  who: who,\n  ev: 'assign',\n  what: matched ? 'routed this request' : 'could not route this request',\n  internal: true,\n  at: now,\n  rule: sayFull\n]\n\nreturn [\n  matched: matched,\n  fell: !matched,\n  truncated: truncated,\n  rule_key: ruleKey.toString(),\n  rule_name: ruleName.toString(),\n  rule_order: ruleOrder,\n  assignee: assigneeId.toString(),\n  assignee_name: assigneeName.toString(),\n  handling: handling.toString(),\n  due: due > 0 ? due : null,\n  due_in: dueIn,\n  due_source: dueSource.toString(),\n  due_note: dueNote.toString(),\n  say: sayFull.toString(),\n  warnings: warnings,\n  activity: activity,\n  now: now,\n  request_id: reqId.toString(),\n  number: number.toString(),\n  type_code: reqType.toString(),\n  team_code: reqTeam.toString(),\n  rules_read: sorted.size()\n]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        actor_name: resolveTheActingMember.result.full_name,
        agent_case: t.caseId,
        cap: 200,
        has_more: readTheRulesThat.hasMore,
        now: RUN.currentTime,
        owners: readThePlatformUsers.users.map((v) => ({
          id: v.id,
          name: v.name,
        })),
        request: {
          id: readTheRequestBeing.id,
          properties: readTheRequestBeing.properties,
        },
        rules: readTheRulesThat.objects.map((v) => ({
          assign_to: v.properties.assign_to,
          conditions: v.properties.conditions,
          due_days: v.properties.due_days,
          handling: v.properties.handling,
          name: v.properties.name,
          rule_key: v.properties.rule_key,
          rule_order: v.properties.rule_order,
        })),
        settings: readTheIntakeSettings.objects[0].properties,
        submitter_dynamic_groups: readTheSubmitterAs.users[0].dynamicUserGroups.map((v) => v),
        submitter_groups: readTheSubmitterAs.users[0].staticUserGroups.map((v) => v),
        user_email: USER.contactDetails.email,
        user_id: RUN.userId,
        user_name: USER.name,
      },
    }, { disableLogging: false });
    // Write the owner, handling, rule and due date, and mark it triaged
    op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
      recordId: readTheRequestBeing.id,
      writeThroughSessionVariables: false,
      object_type: "legal_request",
      skipIfBlank: false,
      skipPermissionCheck: false,
      updateFields: [
        {
          actionType: "SET",
          fieldName: "properties.assignee",
          setValue: findTheFirstRule.result.assignee,
        },
        {
          actionType: "SET",
          fieldName: "properties.assigneeName",
          setValue: findTheFirstRule.result.assignee_name,
        },
        {
          actionType: "SET",
          fieldName: "properties.handling",
          setValue: findTheFirstRule.result.handling,
        },
        {
          actionType: "SET",
          fieldName: "properties.ruleName",
          setValue: findTheFirstRule.result.rule_name,
        },
        {
          actionType: "SET",
          fieldName: "properties.due",
          setValue: findTheFirstRule.result.due,
        },
        {
          actionType: "SET",
          fieldName: "properties.dueSource",
          setValue: findTheFirstRule.result.due_source,
        },
        {
          actionType: "SET",
          fieldName: "properties.triaged",
          setValue: "true",
        },
        {
          actionType: "SET",
          fieldName: "properties.lastActivityAt",
          setValue: findTheFirstRule.result.now,
        },
      ],
      skipSchemaValidation: true,
      unsetIfNull: false,
    }, { disableLogging: false });
    // Add the assign entry to the activity thread
    op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
      useRawPayload: true,
      rawPayload: findTheFirstRule.result.activity,
      writeThroughSessionVariables: false,
      inlineRefresh: false,
      object_type: "legal_activity",
      skipIfBlank: false,
      useUuid: false,
      batching: false,
    }, { disableLogging: false });
    // Return the routing outcome
    return {
      activity: findTheFirstRule.result.activity,
      assignee: findTheFirstRule.result.assignee,
      assigneeName: findTheFirstRule.result.assignee_name,
      due: findTheFirstRule.result.due,
      dueIn: findTheFirstRule.result.due_in,
      dueSource: findTheFirstRule.result.due_source,
      errors: [],
      fell: findTheFirstRule.result.fell,
      handling: findTheFirstRule.result.handling,
      matched: findTheFirstRule.result.matched,
      number: findTheFirstRule.result.number,
      ok: true,
      requestId: findTheFirstRule.result.request_id,
      ruleKey: findTheFirstRule.result.rule_key,
      ruleName: findTheFirstRule.result.rule_name,
      say: findTheFirstRule.result.say,
      triaged: true,
      truncated: findTheFirstRule.result.truncated,
      warnings: findTheFirstRule.result.warnings.map((v) => v),
    };
  },
);
