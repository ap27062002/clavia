import { automation, callable, op, RUN, TRIGGER, and, eq, ne, or } from "@ua/automations";

export default automation(
  {
    name: "Clavia | Read playbooks",
    description: "Our published negotiation playbooks for Clavia, read from the app's Playbooks (OBJ_lb_playbook, status live, visible to the running user as the app shows them): with no id, their names narrowed by find words, plus the file when the words fit one; with id, that playbook's file built from its published version (clauses inline if the upload fails).",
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
          playbooks: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          count: {
            type: "integer",
          },
          note: {
            type: "string",
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          find: {
            type: "string",
            title: "Words",
            description: "Words from the playbook's name or description (NDA, MSA, vendor). Empty lists them all. When the words fit one playbook, its file comes back too.",
          },
          id: {
            type: "string",
            title: "Playbook",
            description: "A playbook id from an earlier answer: returns that playbook's file, as last published.",
          },
        },
      },
    }),
  },
  (t) => {
    let resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest2;
    let utilityByUnifyapps;

    // Storage
    const storage = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_status", "live"),
        or(
          ne("properties_audience", "restricted"),
          eq("oUId", RUN.userId),
          eq("properties_shared_with", RUN.userId),
          eq("properties_shared_with", `=CONCATENATE(${RUN.userId},"")`),
        ),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_playbook",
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
    });
    // Resolve the acting member and decide whether they may act on this request
    const resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          fetch: {
            type: "string",
          },
          key: {
            type: "string",
          },
          version: {
            type: "string",
          },
          one: {
            type: "object",
            additionalProperties: true,
          },
          list: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          note: {
            type: "string",
          },
        },
        required: [],
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          id: {
            type: "string",
          },
          find: {
            type: "string",
          },
        },
        required: [],
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n\nList rows = asList(binding.hasVariable('rows') ? rows : null).collect { Map o = asMap(it); [id: str(o.id)] + asMap(o.properties) }\nString want = str(binding.hasVariable('id') ? id : null)\nString find = str(binding.hasVariable('find') ? find : null).toLowerCase()\nList all = rows.collect { Map r -> [id: r.id, key: str(r.playbook_key) ?: r.id, name: str(r.name) ?: 'Untitled playbook',\n    description: str(r.description), appliesTo: str(r.applies_to), version: r.published_version] }.sort { it.name.toLowerCase() }\nMap one = null\nString note = ''\nList hit = all\nif (want) {\n    one = all.find { it.id == want || it.key == want }\n    if (!one) note = 'That playbook is not published, or you cannot see it.'\n} else {\n    // every word in the name or description; a file only when exactly one playbook fits\n    List words = find.split(/[^a-z0-9]+/).findAll { it.length() > 1 } as List\n    // a playbook named exactly that wins, even when the words fit others too\n    one = find ? all.find { it.name.toLowerCase() == find } : null\n    if (one) hit = [one]\n    else if (words) {\n        hit = all.findAll { Map r -> String t = (r.name + ' ' + r.description).toLowerCase(); words.every { t.contains(it) } }\n        if (hit.size() == 1) one = hit[0]\n        if (!hit && all) { note = 'None matched those words; these are all the published playbooks.'; hit = all }\n    }\n}\nif (!all) note = 'No playbook is published yet.'\nreturn [fetch: one ? 'true' : 'false', key: one ? one.key : 'none', version: one ? str(one.version) : '0', one: one ?: [:],\n        list: hit.collect { [id: it.id, name: it.name, description: it.description.take(200), appliesTo: it.appliesTo] }.take(50),\n        note: note]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        rows: storage.objects,
        id: t.id,
        find: t.find,
      },
    });
    // Condition
    if (and(
      eq(resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest.result.fetch, "true"),
    )) {
      // Storage
      const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_playbook", resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest.result.key),
          eq("properties_number", resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest.result.version),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "OBJ_lb_playbook_version",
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
      // Resolve the acting member and decide whether they may act on this request
      resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
          properties: {
            found: {
              type: "string",
            },
            playbook: {
              type: "object",
              additionalProperties: true,
            },
            content: {
              type: "string",
            },
            uploadName: {
              type: "string",
            },
          },
          required: [],
        },
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            one: {
              type: "object",
              additionalProperties: true,
            },
            versions: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
          required: [],
        },
        code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n\nMap one = asMap(binding.hasVariable('one') ? one : null)\nMap v = asMap(asMap(asList(binding.hasVariable('versions') ? versions : null)[0]).properties)\nObject raw = v.snapshot\nMap snap = (raw instanceof Map) ? (Map) raw : [:]\nif (raw instanceof String && str(raw)) { try { snap = asMap(new groovy.json.JsonSlurper().parseText((String) raw)) } catch (Exception e) { snap = [:] } }\ndef num = { Object x -> x instanceof Number ? ((Number) x).intValue() : (str(x).isInteger() ? str(x).toInteger() : 9999) }\nList cls = asList(snap.clauses).collect { asMap(it) }\n// the app's order: section, then clause; a snapshot without orders keeps its own order\nList ordered = cls.withIndex().sort { a, b -> num(a[0].section_order) <=> num(b[0].section_order) ?: num(a[0].clause_order) <=> num(b[0].clause_order) ?: a[1] <=> b[1] }.collect { it[0] }\nMap sections = [:]\nordered.each { Map c ->\n    String s = str(c.section) ?: 'General'\n    if (!sections.containsKey(s)) sections[s] = []\n    sections[s] << [title: str(c.title), covers: str(c.covers), startingPosition: str(c.starting_position),\n                    notAcceptable: str(c.not_acceptable).split('\\n').collect { it.trim() }.findAll { it },\n                    fallbacks: (1..4).collect { str(c['fallback_' + it]) }.findAll { it }]\n}\nMap pb = [name: str(one.name) ?: str(snap.name), description: str(one.description) ?: str(snap.description), appliesTo: str(one.appliesTo),\n          publishedVersion: str(one.version), sections: sections.collect { k, vv -> [title: k, clauses: vv] }]\n// plain text holding compact JSON: readDocument reads text/plain (not .md, not .json, on orbit today) and drops line\n// breaks, which JSON does not need\nString body = groovy.json.JsonOutput.toJson(pb)\nString safe = str(one.key).replaceAll(/[^A-Za-z0-9_-]/, '-') ?: 'playbook'\nString fileName = safe + '-v' + str(one.version) + '.txt'\nreturn [found: v ? 'true' : 'false', playbook: pb, content: body.getBytes('UTF-8').encodeBase64().toString(),\n        uploadName: 'playbook_sources/lb/' + safe + '/v' + str(one.version) + '/' + UUID.randomUUID().toString() + '/' + fileName]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          one: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest.result.one,
          versions: storage2.objects,
        },
      });
      // Utility by UnifyApps
      utilityByUnifyapps = op("utility_by_unifyapps", "utility_by_unifyapps_upload_base_64_content", {
        fileName: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest2.result.uploadName,
        mimeType: "text/plain",
        content: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest2.result.content,
      }, { onError: "CONTINUE" });
    }
    // Resolve the acting member and decide whether they may act on this request
    const resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          playbooks: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          count: {
            type: "integer",
          },
          note: {
            type: "string",
          },
        },
        required: [],
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          pick: {
            type: "object",
            additionalProperties: true,
          },
          built: {
            type: "object",
            additionalProperties: true,
          },
          file: {
            type: "object",
            additionalProperties: true,
          },
        },
        required: [],
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n\nMap pk = asMap(binding.hasVariable('pick') ? pick : null)\nMap one = asMap(pk.one)\nList list = asList(pk.list)\nMap built = asMap(binding.hasVariable('built') ? built : null)\nMap file = asMap(binding.hasVariable('file') ? file : null)\nfile = file.subMap(['name', 'source', 'sourceType', 'fileType', 'mimeType', 'size'].findAll { file.containsKey(it) })\nif (str(pk.fetch) == 'true') {\n    Map head = [id: str(one.id), name: str(one.name), description: str(one.description), appliesTo: str(one.appliesTo)]\n    if (str(built.found) != 'true') return [playbooks: [head], count: 1, note: 'Its published version could not be read.']\n    if (file.source) return [playbooks: [head + [file: file]], count: 1, note: 'Read the file for its clauses.']\n    return [playbooks: [head + [sections: asMap(built.playbook).sections]], count: 1, note: '']\n}\nreturn [playbooks: list, count: list.size(), note: str(pk.note)]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        pick: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest.result,
        built: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest2.result,
        file: utilityByUnifyapps.fileDetails,
      },
    });
    // Callable
    return {
      playbooks: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest3.result.playbooks.map((v) => v),
      count: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest3.result.count,
      note: resolveTheActingMemberAndDecideWhetherTheyMayActOnThisRequest3.result.note,
    };
  },
);
