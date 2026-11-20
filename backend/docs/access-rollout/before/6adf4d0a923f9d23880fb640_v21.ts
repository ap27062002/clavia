import { automation, callable, op, RUN, TRIGGER, USER, and, eq, exists } from "@ua/automations";

export default automation(
  {
    name: "Legal Document | Save Version",
    description: "Names the document's editable doc as it is now as the next version (what people typed, what Clavia edited with edit_doc) and lists it on the request; from a chat the doc opens there in the doc editor.",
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
          artifactId: {
            type: "string",
          },
          documentId: {
            type: "string",
          },
          error: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          versionN: {
            type: "integer",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          caseId: {
            description: "Filled in by the platform for the agent; leave it out",
            title: "Chat",
            type: "string",
          },
          documentId: {
            title: "Document",
            type: "string",
          },
          name: {
            description: "Default: Clavia's edit (from the chat) or Our revision",
            title: "Version name",
            type: "string",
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
    let storage3;

    // Storage
    const storage = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    });
    // Storage
    const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    });
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          artifactId: {
            type: "string",
          },
          by: {
            type: "string",
          },
          error: {
            type: "string",
          },
          name: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          whose: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          agentCase: {
            type: "string",
          },
          document: {
            additionalProperties: true,
            type: "object",
          },
          name: {
            type: "string",
          },
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
          legalAccess: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nMap d = row(binding.hasVariable('document') ? document : null)\nboolean agent = str(binding.hasVariable('agentCase') ? agentCase : null) != ''\nString err = !d.id ? 'no such document' : d.removed == true ? 'that document was deleted' : !str(d.artifactId) ? (str(d.title) + ' has no text to version (a file, or a comparison)') : (d.locked == true ? (str(d.title) + ' is locked while it is out for signature') : '')\n// only legal saves a version (legal-document.save-version who_may: lawyer, legal admin)\nif (!err && !asList(binding.hasVariable('teams') ? teams : null).collect { str(it) }.contains(str(asMap(binding.hasVariable('legalAccess') ? legalAccess : null).legalTeamId) ?: '6ae6e719bb03e47586493e1c'))\n    err = 'Only legal can save a version of a document.'\nreturn [ok: !err, error: err, artifactId: str(d.artifactId), whose: agent ? 'clavia' : 'ours', by: agent ? 'agent' : 'person',\n        name: str(binding.hasVariable('name') ? name : null) ?: (agent ? 'Clavia’s edit' : 'Our revision')]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        agentCase: t.caseId,
        document: storage2.objects[0],
        name: t.name,
        teams: USER.userGroups.map((v) => v),
        legalAccess: storage.objects[0].properties.legalAccess,
      },
    });
    // Condition
    if (and(
      eq(groovy.result.ok, "true"),
    )) {
      // Callable
      const callable = op("callables", "callables_call_automation", {
        automationId: `=IF(ISBLANK(${storage.objects[0].properties.automationIds.doc_api}), "6adf4d01dc9159704c386e3d", ${storage.objects[0].properties.automationIds.doc_api})`,
        runtimeConnections: {},
        synchronous: true,
        parameters: {
          body: {
            by: groovy.result.by,
          },
          method: "POST",
          path: `/api/doc/${groovy.result.artifactId}/versions`,
        },
        version: "-1",
        executeOnSameVM: false,
      });
      // Condition
      if (and(
        eq(callable.ok, "true"),
      )) {
        // Groovy
        const groovy2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              action: {
                type: "string",
              },
              activities: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              create: {
                additionalProperties: true,
                type: "object",
              },
              documentId: {
                type: "string",
              },
              updates: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              versionN: {
                type: "integer",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              docs: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              named: {
                additionalProperties: true,
                type: "object",
              },
              params: {
                additionalProperties: true,
                type: "object",
              },
              userId: {
                type: "string",
              },
              userName: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\n// the request's document gets this as its next version, or is created with it; one Activity line says so\nMap p = asMap(binding.hasVariable('params') ? params : null)\nList found = asList(binding.hasVariable('docs') ? docs : null).collect { asMap(it) }\nMap named = asMap(asMap(binding.hasVariable('named') ? named : null).body)\nString userId = str(binding.hasVariable('userId') ? userId : null)\nString userName = str(binding.hasVariable('userName') ? userName : null)\nlong now = nowMs()\nString whose = str(p.whose) ?: 'clavia'\nString vname = str(p.name) ?: (whose == 'theirs' ? 'Their version' : whose == 'ours' ? 'Our version' : 'Clavia’s draft')\nMap by = whose == 'clavia' ? [name: 'Clavia'] : [userId: userId, name: userName]\nif (whose == 'clavia' && str(p.agentCase) && userId) by = [name: 'Clavia', agent: true, onBehalfOf: [userId: userId, name: userName]]\nMap doc = found ? found[0] : null\nMap dp = doc ? asMap(doc.properties) : [:]\nList vs = doc ? asList(dp.versions).collect { asMap(it) } : []\nint n = vs.size() + 1\nMap version = [n: n, name: vname, whose: whose, by: by, at: now]\nif (num(named.entityVersion) != null) { version.docVersion = num(named.entityVersion) as long; version.revision = num(named.revision) != null ? (num(named.revision) as long) : null }\n['file', 'changes', 'cmp', 'redline', 'note', 'signedCopy'].each { String k -> Object v = p[k]; if (v instanceof Map ? !((Map) v).isEmpty() : (v instanceof List ? !((List) v).isEmpty() : str(v))) version[k] = v }\nif (p.pdf == true || str(p.pdf) == 'true') version.pdf = true\nString title = str(p.title) ?: str(dp.title) ?: 'Document'\nString action = doc ? 'update' : (str(p.requestId) ? 'create' : 'none')\nList updates = doc ? [[actionType: 'SET', fieldName: 'properties.versions', setValue: vs + [version]],\n                      [actionType: 'SET', fieldName: 'properties.currentVersion', setValue: n]] : []\nif (doc && str(p.artifactId) && str(p.artifactId) != str(dp.artifactId)) updates << [actionType: 'SET', fieldName: 'properties.artifactId', setValue: str(p.artifactId)]\nMap create = doc ? [:] : [requestId: str(p.requestId), title: title, kind: str(p.kind) == 'comparison' ? 'comparison' : 'document',\n                          source: whose, shared: false, currentVersion: 1, locked: false, removed: false, versions: [version]]\n// a comparison or a PDF has no doc\nif (create && str(p.artifactId)) create.artifactId = str(p.artifactId)\nString requestId = doc ? str(dp.requestId) : str(p.requestId)\nString what = (whose == 'clavia' ? 'published' : 'added') + ' v' + n + ' of ' + title + (vname ? (': ' + vname) : '') + (str(p.note) ? (' (' + str(p.note) + ')') : '')\nList acts = requestId ? [[requestId: requestId, who: by, ev: 'version', at: now, what: what, ref: [docId: doc ? str(doc.id) : null, v: n]]] : []\nreturn [action: action, updates: updates, create: create, activities: acts, documentId: doc ? str(doc.id) : '', versionN: n]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            docs: storage2.objects,
            named: callable,
            params: {
              agentCase: t.caseId,
              name: groovy.result.name,
              whose: groovy.result.whose,
            },
            userId: RUN.userId,
            userName: USER.name,
          },
        });
        // Condition
        if (and(
          eq(groovy2.result.action, "update"),
        )) {
          // Storage
          op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
            recordId: groovy2.result.documentId,
            writeThroughSessionVariables: false,
            object_type: "legal_document",
            skipIfBlank: false,
            skipPermissionCheck: false,
            updateFields: groovy2.result.updates,
            skipSchemaValidation: true,
            unsetIfNull: false,
          });
        } else {
          // Storage
          storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
            useRawPayload: true,
            rawPayload: groovy2.result.create,
            writeThroughSessionVariables: false,
            inlineRefresh: false,
            object_type: "legal_document",
            skipIfBlank: false,
            useUuid: false,
            batching: false,
          });
        }
        // Storage
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
          object_type: "legal_activity",
          records: groovy2.result.activities,
        });
        // Groovy
        op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              documentId: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              created: {
                type: "string",
              },
              existing: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nString a = str(binding.hasVariable('existing') ? existing : null)\nString b = str(binding.hasVariable('created') ? created : null)\nreturn [documentId: a ?: b]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            created: storage3.id,
            existing: groovy2.result.documentId,
          },
        });
        // Condition
        if (and(
          exists(t.caseId),
        )) {
          // Storage
          const storage4 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("id", t.caseId),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "e_ai_agent_conversation_state",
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
          });
          // Condition
          if (and(
            exists(storage4.objects[0].properties.currentAIAgentId),
          )) {
            // Groovy
            const groovy3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
              output: {
                additionalProperties: false,
                properties: {
                  previewDetails: {
                    additionalProperties: true,
                    type: "object",
                  },
                },
                required: [],
                type: "object",
              },
              input: {
                additionalProperties: false,
                properties: {
                  artifactId: {
                    type: "string",
                  },
                  named: {
                    additionalProperties: true,
                    type: "object",
                  },
                  title: {
                    type: "string",
                  },
                },
                required: [],
                type: "object",
              },
              code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nMap n = asMap(asMap(binding.hasVariable('named') ? named : null).body)\nString aid = str(binding.hasVariable('artifactId') ? artifactId : null)\nString title = str(binding.hasVariable('title') ? title : null) ?: 'Document'\n// the platform's doc editor: the pointer it opens, as Doc | Finish posts it\nMap ptr = [type: 'ENTITY', artifactId: aid, currentVersion: num(n.entityVersion), title: title,\n           data: [entityType: 'e_artifact_detail', entityId: aid, entityVersion: num(n.entityVersion)]]\nreturn [previewDetails: [canvas: [type: 'doc_editor', props: [pageInputs: ptr]],\n                         thumbnail: [type: 'card', display: 'inline', props: [title: title, description: 'Doc']]]]",
              compile_static: false,
              captureStdOutput: false,
              parameters: {
                artifactId: groovy.result.artifactId,
                named: callable,
                title: storage2.objects[0].properties.title,
              },
            });
            // Callable
            op("callables", "callables_call_automation", {
              automationId: "689aed17aebbc06353598193",
              runtimeConnections: {},
              synchronous: true,
              parameters: {
                caseId: t.caseId,
                previewDetails: groovy3.result.previewDetails,
              },
              version: "-1",
              executeOnSameVM: false,
            }, { onError: "CONTINUE" });
          }
        }
        // Callable
        return {
          artifactId: groovy.result.artifactId,
          documentId: t.documentId,
          error: "",
          ok: true,
          versionN: groovy2.result.versionN,
        };
      } else {
        // Callable
        return {
          error: callable.error,
          ok: false,
        };
      }
    } else {
      // Callable
      return {
        error: groovy.result.error,
        ok: false,
      };
    }
  },
);
