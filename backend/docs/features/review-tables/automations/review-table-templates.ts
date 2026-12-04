import { automation, callable, op, TRIGGER, and, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Templates",
    description: "Review Tables: the review-table templates the caller may pick, field by field, in the template picker (Start from a template, and Add columns > From a template): Legal people only; their own and those made available to all Legal (legal-review-template.r.which-templates-a-person-sees), newest first, the first 50 (r.the-picker-lists-the-first-50-newest-first), an optional name search. Each with its columns (name, prompt, answer type, options). Reads only.",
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
          templates: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          total: {
            type: "number",
          },
          more: {
            type: "boolean",
          },
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          search: {
            type: "string",
            title: "words in the template name (optional)",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Who is asking: a Legal person (LB | Review Table Access, legalOnly)
    const whoIsAskingA = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: "",
        legalOnly: true,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Refuse a caller who is not Legal
    if (and(
      ne(whoIsAskingA.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: whoIsAskingA.reason,
        message: whoIsAskingA.message,
      };
    }
    // Their own templates, newest first
    const theirOwnTemplatesNewest = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_ownerId", whoIsAskingA.myId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_template",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_madeOn",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Templates made available to all Legal, newest first
    const templatesMadeAvailableTo = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_allLegal", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_template",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_madeOn",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // The picker's list
    const thePickerSList = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          templates: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          total: {
            type: "number",
          },
          more: {
            type: "boolean",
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
          own: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          shared: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          search: {
            type: "string",
          },
        },
      },
      code: "// ---- LB | Review Table Templates: the templates a person may pick (legal-review-template.r.which-templates-a-person-sees,\n// r.the-picker-lists-the-first-50-newest-first, r.one-picker-in-two-places) ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef num = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return 0L } }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null && it.id } }\nMap gate = asMap(v('gate'))\nif (!isOn(gate.success)) return [ok: false, reason: str(gate.reason) ?: 'FAILED', message: str(gate.message) ?: 'Could not check who you are.']\nString me = str(gate.myId)\n// a person sees their own templates and those made available to all Legal; a private template of someone else is never listed\nList all = (recsOf(v('own')) + recsOf(v('shared'))).findAll { str(it.ownerId) == me || isOn(it.allLegal) }.unique { it.id }\nall = all.sort { a, b -> (num(b.madeOn) <=> num(a.madeOn)) ?: (a.id <=> b.id) }\nString q = str(v('search')).toLowerCase()\nList hits = q ? all.findAll { str(it.name).toLowerCase().contains(q) } : all\nList out = hits.take(50).collect { Map t ->\n  [id: t.id, name: str(t.name), ownerId: str(t.ownerId), allLegal: isOn(t.allLegal), madeOn: num(t.madeOn), mine: str(t.ownerId) == me,\n   columns: asList(t.columns).collect { Object c -> Map m = asMap(c); [name: str(m.name), prompt: m.prompt == null ? '' : m.prompt.toString(),\n     answerType: str(m.answerType) ?: 'free-text', options: asList(m.options)] }]\n}\nreturn [ok: true, templates: out, total: hits.size(), more: hits.size() > 50]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoIsAskingA,
        own: theirOwnTemplatesNewest.objects.map((v) => v),
        shared: templatesMadeAvailableTo.objects.map((v) => v),
        search: t.search,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(thePickerSList.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: thePickerSList.result.reason,
        message: thePickerSList.result.message,
      };
    }
    // Callable
    return {
      success: true,
      templates: thePickerSList.result.templates.map((v) => v),
      total: thePickerSList.result.total,
      more: thePickerSList.result.more,
    };
  },
);
