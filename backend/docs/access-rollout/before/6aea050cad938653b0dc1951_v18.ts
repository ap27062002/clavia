import { automation, callable, op, RUN, TRIGGER, USER, and, eq, gte } from "@ua/automations";

export default automation(
  {
    name: "Legal Document | Record Edit",
    description: "Called by Clavia when a person's in-place edits of a version's editable doc are saved: records who last edited the wording, adds at most one Activity line per person per version per 10 minutes naming that version, and clears that version's approval through Legal Document | Approval (LB-561).",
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
            type: "boolean",
          },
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
          documentId: {
            title: "Document",
            type: "string",
          },
          revision: {
            description: "The live doc's revision after the save",
            title: "Revision",
            type: "integer",
          },
          version: {
            description: "The version the save wrote into (default: the current version)",
            title: "Version",
            type: "integer",
          },
        },
        required: [
          "documentId",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    // Read the document
    const readTheDocument = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", t.documentId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Check the document and build the lastEdited update
    const checkTheDocumentAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          currentVersion: {
            type: "integer",
          },
          cutoff: {
            type: "integer",
          },
          error: {
            type: "string",
          },
          now: {
            type: "integer",
          },
          ok: {
            type: "boolean",
          },
          requestId: {
            type: "string",
          },
          title: {
            type: "string",
          },
          updates: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          userId: {
            type: "string",
          },
          userName: {
            type: "string",
          },
          version: {
            type: "integer",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          documentId: {
            type: "string",
          },
          documents: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          revision: {
            type: "integer",
          },
          userId: {
            type: "string",
          },
          userName: {
            type: "string",
          },
          version: {
            type: "integer",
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
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\nString wanted = str(binding.hasVariable('documentId') ? documentId : null)\nList found = asList(binding.hasVariable('documents') ? documents : null).collect { asMap(it) }\nMap doc = found ? found[0] : [:]\nMap dp = asMap(doc.properties)\nif (!wanted || !doc || str(doc.id) != wanted || dp.removed == true || str(dp.removed) == 'true') {\n    return [ok: false, error: 'This document was deleted.', updates: [], requestId: '', cutoff: 0, now: 0, userId: '', userName: '', title: '', currentVersion: 0, version: 0]\n}\nString meId = str(binding.hasVariable('userId') ? userId : null)\n// only legal edits a document in place (legal-document.edit-in-place.r.who-may)\nif (!asList(binding.hasVariable('teams') ? teams : null).collect { str(it) }.contains('6ae6e719bb03e47586493e1c'))\n    return [ok: false, error: 'Only legal edits a document in place.', updates: [], requestId: '', cutoff: 0, now: 0, userId: '', userName: '', title: '', currentVersion: 0, version: 0]\nString meName = str(binding.hasVariable('userName') ? userName : null)\nString revRaw = str(binding.hasVariable('revision') ? revision : null)\nLong rev = null\ntry { if (revRaw) rev = (long) Double.parseDouble(revRaw) } catch (Exception e) { rev = null }\nlong now = System.currentTimeMillis()\nMap last = [userId: meId, name: meName, at: now, n: rev]\nInteger cv = null\ntry { cv = dp.currentVersion == null ? null : ((dp.currentVersion as Number).intValue()) } catch (Exception e) { cv = null }\n// LB-561: the version the save wrote into, older ones included; none given is the current version, as before\nString vRaw = str(binding.hasVariable('version') ? version : null)\nInteger ver = null\ntry { if (vRaw) ver = (int) Double.parseDouble(vRaw) } catch (Exception e) { ver = null }\nif (ver == null) ver = cv\nint nvs = (dp.versions instanceof List) ? ((List) dp.versions).size() : 0\nif (ver != null && (ver < 1 || (nvs && ver > nvs))) {\n    return [ok: false, error: 'There is no version ' + ver + ' of ' + (str(dp.title) ?: 'the document') + '.', updates: [], requestId: '', cutoff: 0, now: 0, userId: '', userName: '', title: '', currentVersion: 0, version: 0]\n}\n// the document's one last editor is set on a save into any version (edit-in-place.r.one-edit-line-per-version-or-per-document)\nreturn [ok: true, error: '', updates: [[actionType: 'SET', fieldName: 'properties.lastEdited', setValue: last]],\n        requestId: str(dp.requestId), cutoff: now - 600000L, now: now, userId: meId, userName: meName,\n        title: str(dp.title) ?: 'the document', currentVersion: cv, version: ver]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        documentId: t.documentId,
        documents: readTheDocument.objects.map((v) => v),
        revision: t.revision,
        userId: RUN.userId,
        userName: USER.name,
        version: t.version,
        teams: USER.userGroups.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(checkTheDocumentAnd.result.ok, "true"),
    )) {
      // Set lastEdited only
      op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
        recordId: t.documentId,
        writeThroughSessionVariables: false,
        object_type: "legal_document",
        skipIfBlank: false,
        skipPermissionCheck: false,
        updateFields: checkTheDocumentAnd.result.updates.map((v) => ({
          actionType: v.actionType,
          fieldName: v.fieldName,
          setValue: v.setValue,
        })),
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { disableLogging: false });
      // Recent edit lines on this request
      const recentEditLinesOn = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_requestId", checkTheDocumentAnd.result.requestId),
          eq("properties_ev", "event"),
          gte("properties_at", checkTheDocumentAnd.result.cutoff),
          eq("properties_ref_docId", t.documentId),
          eq("properties_ref_v", checkTheDocumentAnd.result.version),
          eq("properties_who_userId", checkTheDocumentAnd.result.userId),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_activity",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 100,
          paginateBy: "OFFSET",
        },
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Decide whether to write an Activity line
      const decideWhetherToWrite = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            activity: {
              additionalProperties: true,
              type: "object",
            },
            write: {
              type: "boolean",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            documentId: {
              type: "string",
            },
            info: {
              additionalProperties: true,
              type: "object",
            },
            recent: {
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
        code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> try { v == null ? null : (v instanceof Number ? ((Number) v).longValue() : (long) Double.parseDouble(v.toString())) } catch (Exception e) { null } }\nMap i = asMap(binding.hasVariable('info') ? info : null)\nString docId = str(binding.hasVariable('documentId') ? documentId : null)\nString requestId = str(i.requestId)\nString meId = str(i.userId)\nLong cutoff = num(i.cutoff) ?: 0L\nList rows = asList(binding.hasVariable('recent') ? recent : null).collect { asMap(asMap(it).properties) }\n// LB-561: one line per person per version per 10 minutes, so an edit to v1 and one to v3 each get their line\nLong ver = num(i.version)\nboolean seen = rows.any { Map p -> str(asMap(p.ref).docId) == docId && num(asMap(p.ref).v) == ver && str(asMap(p.who).userId) == meId && str(p.ev) == 'event' && str(p.what).endsWith(' in place') && (num(p.at) ?: 0L) >= cutoff }\nif (!requestId || seen) return [write: false, activity: [:]]\nLong now = num(i.now) ?: System.currentTimeMillis()\nMap row = [requestId: requestId, who: [name: str(i.userName), userId: meId], ev: 'event', what: 'edited ' + (str(i.title) ?: 'the document') + ' in place', at: now, ref: [docId: docId, v: ver]]\nreturn [write: true, activity: row]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          documentId: t.documentId,
          info: checkTheDocumentAnd.result,
          recent: recentEditLinesOn.objects.map((v) => v),
        },
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(decideWhetherToWrite.result.write, "true"),
      )) {
        // Write the Activity line
        op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
          useRawPayload: true,
          rawPayload: decideWhetherToWrite.result.activity,
          writeThroughSessionVariables: false,
          inlineRefresh: false,
          object_type: "legal_activity",
          skipIfBlank: false,
          skipSchemaValidation: false,
          useUuid: false,
          batching: false,
        }, { disableLogging: false });
      }
      // asked to restart a waiting one; Legal Document | Approval writes its own Activity line and messages nobody
      op("callables", "callables_call_automation", {
        automationId: "6addd575fabd1f57db8843f2",
        runtimeConnections: {},
        synchronous: true,
        parameters: {
          documentId: t.documentId,
          from: "page",
          op: "clear",
          version: checkTheDocumentAnd.result.version,
        },
        version: "-1",
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Answer
      return {
        activity: decideWhetherToWrite.result.write,
        error: "",
        ok: true,
      };
    } else {
      // Answer: deleted
      return {
        activity: false,
        error: checkTheDocumentAnd.result.error,
        ok: false,
      };
    }
  },
);
