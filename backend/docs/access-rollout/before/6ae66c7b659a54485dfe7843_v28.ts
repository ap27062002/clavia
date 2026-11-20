import { automation, callable, op, RUN, TRIGGER, USER, and, eq, ne, or } from "@ua/automations";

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
        additionalProperties: false,
        properties: {
          count: {
            type: "integer",
          },
          note: {
            type: "string",
          },
          ourCompany: {
            type: "string",
          },
          playbooks: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
        },
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          find: {
            description: "Words from the playbook's name or description (NDA, MSA, vendor). Empty lists them all. When the words fit one playbook, its file comes back too.",
            title: "Words",
            type: "string",
          },
          id: {
            description: "A playbook id from an earlier answer: returns that playbook's file, as last published.",
            title: "Playbook",
            type: "string",
          },
          playbookName: {
            description: "The exact name of one playbook, as a list gave it: returns that playbook.",
            title: "Playbook name",
            type: "string",
          },
          shape: {
            description: "word: the Word add-in's record (playbookName, playbookDescription, sections[].clauses[] with startingPosition, fallbacks[], notAcceptable[]), inline instead of a file",
            title: "Shape",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
    }),
  },
  (t) => {
    let resolveTheActingMember2;
    let utilityByUnifyapps;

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
    }, { disableLogging: false });
    // Read the caller's roles (a failed read counts as not a legal admin)
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${storage.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storage.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // The app's playbook sharing setting, from Settings
    const theAppSPlaybook = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          live: {
            type: "string",
          },
          me: {
            type: "string",
          },
          on: {
            type: "string",
          },
          all: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          me: {
            type: "string",
          },
          sharing: {
            additionalProperties: true,
            type: "object",
          },
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
          roles: {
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
      code: "def str = { Object v -> v == null ? '' : v.toString().trim() }\nMap s = (binding.hasVariable('sharing') && sharing instanceof Map) ? (Map) sharing : [:]\n// the app's rule (sharingConfig.ts sharingOn): sharing is on unless the setting says false\nboolean on = str(s.enableArtifactSharing).toLowerCase() != 'false'\nString me = str(binding.hasVariable('me') ? me : null)\n// while sharing is off, only the person's own playbooks match: the audience and shared-with filters get values no row holds\n// (-1, not text: one shared-with filter puts the id inside =CONCATENATE(id,\"\"))\n// a Legal Admin (the Legal team and its Admin role) can open every playbook on screen, so reads every live one\n// (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook); anyone else matches a status no row holds\ndef ids = { Object v -> (v instanceof Collection) ? v.collect { str(it) } : [] }\nMap la = (binding.hasVariable('legalAccess') && legalAccess instanceof Map) ? (Map) legalAccess : [:]\nboolean admin = ids(binding.hasVariable('teams') ? teams : null).contains(str(la.legalTeamId) ?: '6ae6e719bb03e47586493e1c') &&\n    ids(binding.hasVariable('roles') ? roles : null).contains(str(la.teamAdminRoleId) ?: '6ae6e7c19bb47a32e2e9219a')\nreturn [on: on ? 'true' : 'false', live: on ? 'live' : 'sharing-off', me: on ? me : '-1', all: admin ? 'live' : 'admin-only']",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        me: RUN.userId,
        sharing: storage.objects[0].properties.playbookSharing,
        teams: USER.userGroups.map((v) => v),
        roles: readTheCallerS.userRoles.map((v) => v),
        legalAccess: storage.objects[0].properties.legalAccess,
      },
    }, { disableLogging: false });
    // Storage
    const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_status", "live"),
        or(
          and(
            ne("properties_audience", "restricted"),
            eq("properties_status", theAppSPlaybook.result.live),
          ),
          eq("oUId", RUN.userId),
          eq("properties_shared_with", theAppSPlaybook.result.me),
          eq("properties_shared_with", `=CONCATENATE(${theAppSPlaybook.result.me},"")`),
          eq("properties_status", theAppSPlaybook.result.all),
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
    }, { disableLogging: false });
    // Resolve the acting member and decide whether they may act on this request
    const resolveTheActingMember = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          fetch: {
            type: "string",
          },
          key: {
            type: "string",
          },
          list: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          note: {
            type: "string",
          },
          one: {
            additionalProperties: true,
            type: "object",
          },
          version: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          find: {
            type: "string",
          },
          id: {
            type: "string",
          },
          playbookName: {
            type: "string",
          },
          rows: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          sharing: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n\nList rows = asList(binding.hasVariable('rows') ? rows : null).collect { Map o = asMap(it); [id: str(o.id)] + asMap(o.properties) }\nString want = str(binding.hasVariable('id') ? id : null)\n// LB-450: the Word add-in names the playbook it chose by its exact name\nString find = (str(binding.hasVariable('find') ? find : null) ?: str(binding.hasVariable('playbookName') ? playbookName : null)).toLowerCase()\nList all = rows.collect { Map r -> [id: r.id, key: str(r.playbook_key) ?: r.id, name: str(r.name) ?: 'Untitled playbook',\n    description: str(r.description), appliesTo: str(r.applies_to), version: r.published_version] }.sort { it.name.toLowerCase() }\nMap one = null\nString note = ''\nList hit = all\nif (want) {\n    one = all.find { it.id == want || it.key == want }\n    if (!one) note = 'That playbook is not published, or you cannot see it.'\n} else {\n    // every word in the name or description; a file only when exactly one playbook fits\n    List words = find.split(/[^a-z0-9]+/).findAll { it.length() > 1 } as List\n    // a playbook named exactly that wins, even when the words fit others too\n    one = find ? all.find { it.name.toLowerCase() == find } : null\n    if (one) hit = [one]\n    else if (words) {\n        hit = all.findAll { Map r -> String t = (r.name + ' ' + r.description).toLowerCase(); words.every { t.contains(it) } }\n        if (hit.size() == 1) one = hit[0]\n        if (!hit && all) { note = 'None matched those words; these are all the published playbooks.'; hit = all }\n    }\n}\nif (!all) note = str(binding.hasVariable('sharing') ? sharing : null) == 'false' ? 'No published playbook you may use: while sharing is off, only your own are read.' : 'No playbook is published yet.'\nreturn [fetch: one ? 'true' : 'false', key: one ? one.key : 'none', version: one ? str(one.version) : '0', one: one ?: [:],\n        list: hit.collect { [id: it.id, name: it.name, description: it.description.take(200), appliesTo: it.appliesTo] }.take(50),\n        note: note]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        find: t.find,
        id: t.id,
        playbookName: t.playbookName,
        rows: storage2.objects,
        sharing: theAppSPlaybook.result.on,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(resolveTheActingMember.result.fetch, "true"),
    )) {
      // Storage
      const storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_playbook", resolveTheActingMember.result.key),
          eq("properties_number", resolveTheActingMember.result.version),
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
      }, { disableLogging: false });
      // Resolve the acting member and decide whether they may act on this request
      resolveTheActingMember2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            content: {
              type: "string",
            },
            found: {
              type: "string",
            },
            playbook: {
              additionalProperties: true,
              type: "object",
            },
            shownName: {
              type: "string",
            },
            uploadName: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            one: {
              additionalProperties: true,
              type: "object",
            },
            versions: {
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
        code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n\nMap one = asMap(binding.hasVariable('one') ? one : null)\nMap v = asMap(asMap(asList(binding.hasVariable('versions') ? versions : null)[0]).properties)\nObject raw = v.snapshot\nMap snap = (raw instanceof Map) ? (Map) raw : [:]\nif (raw instanceof String && str(raw)) { try { snap = asMap(new groovy.json.JsonSlurper().parseText((String) raw)) } catch (Exception e) { snap = [:] } }\ndef num = { Object x -> x instanceof Number ? ((Number) x).intValue() : (str(x).isInteger() ? str(x).toInteger() : 9999) }\nList cls = asList(snap.clauses).collect { asMap(it) }\n// the app's order: section, then clause; a snapshot without orders keeps its own order\nList ordered = cls.withIndex().sort { a, b -> num(a[0].section_order) <=> num(b[0].section_order) ?: num(a[0].clause_order) <=> num(b[0].clause_order) ?: a[1] <=> b[1] }.collect { it[0] }\nMap sections = [:]\nordered.each { Map c ->\n    String s = str(c.section) ?: 'General'\n    if (!sections.containsKey(s)) sections[s] = []\n    sections[s] << [title: str(c.title), covers: str(c.covers), startingPosition: str(c.starting_position),\n                    notAcceptable: str(c.not_acceptable).split('\\n').collect { it.trim() }.findAll { it },\n                    fallbacks: (1..4).collect { str(c['fallback_' + it]) }.findAll { it }]\n}\nMap pb = [name: str(one.name) ?: str(snap.name), description: str(one.description) ?: str(snap.description), appliesTo: str(one.appliesTo),\n          publishedVersion: str(one.version), sections: sections.collect { k, vv -> [title: k, clauses: vv] }]\n// readable text: a citation of this file opens it as it is. readDocument reads text/plain (not .md or .json on orbit\n// today) and drops line breaks, so every line carries its own label\nList lines = [pb.name + ' · version ' + pb.publishedVersion]\nif (pb.description) lines << pb.description\nString applies = str(pb.appliesTo)\nif (applies.startsWith('[')) { try { applies = new groovy.json.JsonSlurper().parseText(applies).collect { str(it) }.findAll { it }.join(', ') } catch (Exception e) {} }\nif (applies) lines << 'Applies to: ' + applies\npb.sections.eachWithIndex { Map s, int si ->\n    lines << ''\n    lines << 'Section ' + (si + 1) + ': ' + s.title + '.'\n    s.clauses.eachWithIndex { Map c, int ci ->\n        lines << ''\n        lines << 'Clause ' + (si + 1) + '.' + (ci + 1) + ': ' + (c.title ?: 'Untitled clause') + '.'\n        if (c.covers) lines << 'Covers: ' + c.covers\n        if (c.startingPosition) lines << 'Starting position: ' + c.startingPosition\n        if (c.notAcceptable) lines << 'Not acceptable: ' + c.notAcceptable.join('; ')\n        c.fallbacks.eachWithIndex { String f, int fi -> lines << 'Fallback ' + (fi + 1) + ': ' + f }\n    }\n}\nString body = lines.join('\\n') + '\\n'\nString safe = str(one.key).replaceAll(/[^A-Za-z0-9_-]/, '-') ?: 'playbook'\n// the agent names the file it reads after the stored path's last part, and a citation shows that name\nString fileName = ((pb.name ?: '').replaceAll(/[\\\\/:*?\"<>|\\r\\n\\t]/, ' ').replaceAll(/\\s+/, ' ').trim() ?: safe) + ' · v' + str(one.version) + '.txt'\nreturn [found: v ? 'true' : 'false', playbook: pb, content: body.getBytes('UTF-8').encodeBase64().toString(),\n        shownName: fileName,\n        uploadName: 'playbook_sources/lb/' + safe + '/v' + str(one.version) + '/' + UUID.randomUUID().toString() + '/' + fileName]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          one: resolveTheActingMember.result.one,
          versions: storage3.objects,
        },
      }, { disableLogging: false });
      // Utility by UnifyApps
      utilityByUnifyapps = op("utility_by_unifyapps", "utility_by_unifyapps_upload_base_64_content", {
        fileName: resolveTheActingMember2.result.uploadName,
        mimeType: "text/plain",
        content: resolveTheActingMember2.result.content,
      }, { onError: "CONTINUE" });
    }
    // Resolve the acting member and decide whether they may act on this request
    const resolveTheActingMember3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          count: {
            type: "integer",
          },
          note: {
            type: "string",
          },
          ourCompany: {
            type: "string",
          },
          playbooks: {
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
          built: {
            additionalProperties: true,
            type: "object",
          },
          company: {
            type: "string",
          },
          file: {
            additionalProperties: true,
            type: "object",
          },
          pick: {
            additionalProperties: true,
            type: "object",
          },
          shape: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n\nMap pk = asMap(binding.hasVariable('pick') ? pick : null)\nMap one = asMap(pk.one)\nList list = asList(pk.list)\nMap built = asMap(binding.hasVariable('built') ? built : null)\nMap file = asMap(binding.hasVariable('file') ? file : null)\nfile = file.subMap(['name', 'source', 'sourceType', 'fileType', 'mimeType', 'size'].findAll { file.containsKey(it) })\n// the name a citation shows: the playbook and its version, not the stored file's name\nif (file.source && str(built.shownName)) file.name = str(built.shownName)\n// LB-450: the Word add-in's record, inline: its skills read playbookName, playbookDescription and sections\nif (str(binding.hasVariable('shape') ? shape : null) == 'word') {\n    if (str(pk.fetch) == 'true' && str(built.found) == 'true')\n        return [playbooks: [[playbookName: str(one.name), playbookDescription: str(one.description), sections: asList(asMap(built.playbook).sections)]], count: 1, note: '']\n    // our company, so the add-in can tell our side in the document from the other party's (LB-450)\n    return [playbooks: list.collect { Map x -> [playbookName: str(x.name), playbookDescription: str(x.description)] }, count: list.size(),\n            note: str(pk.fetch) == 'true' ? 'Its published version could not be read.' : str(pk.note),\n            ourCompany: str(binding.hasVariable('company') ? company : null)]\n}\nif (str(pk.fetch) == 'true') {\n    Map head = [id: str(one.id), name: str(one.name), description: str(one.description), appliesTo: str(one.appliesTo)]\n    if (str(built.found) != 'true') return [playbooks: [head], count: 1, note: 'Its published version could not be read.']\n    if (file.source) return [playbooks: [head + [file: file]], count: 1, note: 'Read the file for its clauses.']\n    return [playbooks: [head + [sections: asMap(built.playbook).sections]], count: 1, note: '']\n}\nreturn [playbooks: list, count: list.size(), note: str(pk.note)]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        built: resolveTheActingMember2.result,
        company: storage.objects[0].properties.company,
        file: utilityByUnifyapps.fileDetails,
        pick: resolveTheActingMember.result,
        shape: t.shape,
      },
    }, { disableLogging: false });
    // Callable
    return {
      count: resolveTheActingMember3.result.count,
      note: resolveTheActingMember3.result.note,
      ourCompany: resolveTheActingMember3.result.ourCompany,
      playbooks: resolveTheActingMember3.result.playbooks.map((v) => v),
    };
  },
);
