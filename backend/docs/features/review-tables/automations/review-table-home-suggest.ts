import { automation, callable, op, TRIGGER, and, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Home Suggest",
    description: "Review Tables on Home: the counterparty of a Repository document the caller may open, for the greeting's Summarise suggestion (legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open): Legal people only; the newest document they may open that names a counterparty; counterparty empty when they may open none (the suggestion is then left out). Reads only. A tool for Clavia's Home greeting: not attached to any agent yet.",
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
          counterparty: {
            type: "string",
          },
          documentName: {
            type: "string",
          },
          documentType: {
            type: "string",
          },
          documentId: {
            type: "string",
          },
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {},
        required: [],
      },
    }),
  },
  () => {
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
    // The newest Repository documents
    const theNewestRepositoryDocuments = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_repository_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_createdOn",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        limit: 5000,
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "id",
        "properties.name",
        "properties.counterpartyName",
        "properties.counterpartyNames",
        "properties.owner",
        "properties.sharedWith",
        "properties.generalAccess",
        "properties.documentType",
        "properties.createdOn",
        "properties.deleteHeldAt",
        "properties.waiting",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: true });
    // One counterparty the caller may open
    const oneCounterpartyTheCaller = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          counterparty: {
            type: "string",
          },
          documentName: {
            type: "string",
          },
          documentType: {
            type: "string",
          },
          documentId: {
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
          docs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- LB | Review Table Home Suggest: a counterparty of a Repository document the caller may open, for Home's greeting\n// (legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open): the newest such document's\n// first counterparty; none when the caller may open none, so the Summarise suggestion is left out ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef num = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return null } }\nMap gate = asMap(v('gate'))\nif (!isOn(gate.success)) return [ok: false, reason: str(gate.reason) ?: 'FAILED', message: str(gate.message) ?: 'Could not check who you are.']\nString uid = str(gate.myId)\nboolean admin = isOn(gate.isLegalAdmin)\n// who may open a document: as the Repository list (Legal Admins, its owner, its viewers, everyone when General access is Everyone)\ndef rowOf = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nList docs = asList(asMap(v('docs')).objects ?: v('docs')).collect { rowOf(it) }.findAll { Map d ->\n  d.id && !isOn(d.waiting) && num(d.deleteHeldAt) == null &&\n    (admin || (uid && str(d.owner) == uid) || asList(d.sharedWith).collect { str(it) }.contains(uid) || str(d.generalAccess) == 'everyone')\n}\ndef cpOf = { Map d ->\n  List l = asList(d.counterpartyNames).collect { str(it) }.findAll { it }\n  l ? l[0] : str(d.counterpartyName)\n}\nMap hit = docs.findAll { cpOf(it) }.sort { a, b -> ((num(b.createdOn) ?: 0L) <=> (num(a.createdOn) ?: 0L)) ?: (str(a.id) <=> str(b.id)) }.find { true }\nif (hit == null) return [ok: true, counterparty: '', documentName: '', documentType: '', documentId: '']\nreturn [ok: true, counterparty: cpOf(hit), documentName: str(hit.name), documentType: str(hit.documentType), documentId: hit.id]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoIsAskingA,
        docs: theNewestRepositoryDocuments.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      ne(oneCounterpartyTheCaller.result.ok, true),
    )) {
      // Callable
      return {
        success: false,
        reason: oneCounterpartyTheCaller.result.reason,
        message: oneCounterpartyTheCaller.result.message,
      };
    }
    // Callable
    return {
      success: true,
      counterparty: oneCounterpartyTheCaller.result.counterparty,
      documentName: oneCounterpartyTheCaller.result.documentName,
      documentType: oneCounterpartyTheCaller.result.documentType,
      documentId: oneCounterpartyTheCaller.result.documentId,
    };
  },
);
