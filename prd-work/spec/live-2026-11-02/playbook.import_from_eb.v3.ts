import { automation, callable, op, RUN, TRIGGER, and, each, eq, exists, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | playbook.import_from_eb",
    description: "Imports Enterprise Brain playbook artifacts as Clavia playbook drafts. Maps sections and clauses onto OBJ_lb_playbook_clause, upserts by source_eb_playbook_id so a second import updates instead of duplicating (only the playbook's owner may re-import into it). It writes no version: a version is what a publish takes (LB-209). Bad artifacts are skipped with a reason rather than failing the call.",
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
        properties: {
          success: {
            type: "boolean",
            title: "Success",
          },
          message: {
            type: "string",
            title: "Message",
          },
          imported: {
            type: "array",
            title: "Imported",
            items: {
              type: "object",
              properties: {
                artifact_id: {
                  type: "string",
                },
                playbook_key: {
                  type: "string",
                },
                name: {
                  type: "string",
                },
                clauses: {
                  type: "integer",
                },
                updated: {
                  type: "boolean",
                },
              },
            },
          },
          skipped: {
            type: "array",
            title: "Skipped",
            items: {
              type: "object",
              properties: {
                artifact_id: {
                  type: "string",
                },
                reason: {
                  type: "string",
                },
              },
            },
          },
        },
      },
      setup: {
        type: "object",
        properties: {
          artifact_ids: {
            type: "array",
            title: "Artifact ids",
            description: "Enterprise Brain e_artifact_detail record ids to import.",
            items: {
              type: "string",
            },
          },
          key_prefix: {
            type: "string",
            title: "Playbook key prefix",
            description: "Prefix for generated playbook keys. Defaults to 'eb-'. Tests pass 'TEST-eb-' so the fixtures are identifiable.",
          },
        },
        required: [
          "artifact_ids",
        ],
      },
    }),
  },
  (t) => {
    // Was any artifact id sent at all?
    if (and(
      exists(t.artifact_ids[0]),
      ne(t.artifact_ids[0], ""),
    )) {
      // Check the inputs
      const checkTheInputs = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          properties: {
            ok: {
              type: "string",
              title: "Ok",
            },
            message: {
              type: "string",
              title: "Message",
            },
            ids: {
              type: "array",
              title: "Ids",
              items: {
                type: "string",
              },
            },
            fetch_ids: {
              type: "array",
              title: "Fetch ids",
              items: {
                type: "string",
              },
            },
            over: {
              type: "array",
              title: "Over the cap",
              items: {
                type: "object",
              },
            },
            key_prefix: {
              type: "string",
              title: "Key prefix",
            },
            empty_list: {
              type: "array",
              title: "Empty list",
              items: {
                type: "object",
              },
            },
          },
          required: [
            "ok",
            "message",
            "ids",
            "fetch_ids",
            "over",
            "key_prefix",
          ],
        },
        input: {
          type: "object",
          properties: {
            artifact_ids: {
              type: "array",
              title: "Artifact ids",
              items: {
                type: "string",
              },
            },
            key_prefix: {
              type: "string",
              title: "Key prefix",
            },
          },
        },
        code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return null\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : null\n}\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\ndef asList = { v -> (v instanceof List) ? (v as List) : [] }\n\ndef MAX = 25\ndef raw = val('artifact_ids')\ndef list = (raw instanceof List) ? (raw as List) : (txt(raw).isEmpty() ? [] : [raw])\ndef ids = []\ndef seen = [] as Set\nlist.each { v ->\n  def s = txt(v)\n  if (!s.isEmpty() && seen.add(s)) ids << s.toString()\n}\ndef over = []\nif (ids.size() > MAX) {\n  ids.drop(MAX).each { k ->\n    over << [artifact_id: k.toString(),\n      reason: ('Not processed: this import handles ' + MAX + ' artifacts per call.').toString()]\n  }\n  ids = ids.take(MAX)\n}\ndef prefix = txt(val('key_prefix'))\nif (prefix.isEmpty()) prefix = 'eb-'\ndef ok = 'yes'\ndef message = 'Inputs accepted.'\nif (ids.isEmpty()) {\n  ok = 'no'\n  message = 'artifact_ids is required and must hold at least one Enterprise Brain artifact id.'\n}\n\nresult = [ok: ok.toString(), message: message.toString(), ids: ids, over: over,\n  key_prefix: prefix.toString(),\n  fetch_ids: (ids + ['e_000000000000000000000000']).collect { it.toString() }, empty_list: []]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          artifact_ids: t.artifact_ids.map((v) => v),
          key_prefix: t.key_prefix,
        },
      });
      // Did the inputs survive the check?
      if (and(
        eq(checkTheInputs.result.ok, "yes"),
      )) {
        // Read the Enterprise Brain artifacts
        const readTheEnterpriseBrainArtifacts = op("storage_by_unifyapps", "storage_by_unifyapps_get_records_by_ids", {
          object_type: "e_artifact_detail",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          ids: checkTheInputs.result.fetch_ids.map((v) => v),
          translationsOption: "DEFAULT",
          readThroughSessionVariables: false,
        });
        // Decide which artifacts carry an importable playbook
        const decideWhichArtifactsCarryAnImportablePlaybook = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              pairs: {
                type: "array",
                title: "Pairs",
                items: {
                  type: "object",
                },
              },
              skipped: {
                type: "array",
                title: "Skipped",
                items: {
                  type: "object",
                },
              },
              fetch_ids: {
                type: "array",
                title: "Fetch ids",
                items: {
                  type: "string",
                },
              },
              any: {
                type: "string",
                title: "Any",
              },
            },
            required: [
              "pairs",
              "skipped",
              "fetch_ids",
              "any",
            ],
          },
          input: {
            type: "object",
            properties: {
              requested: {
                type: "array",
                title: "Requested",
                items: {
                  type: "string",
                },
              },
              artifacts: {
                type: "array",
                title: "Artifacts",
                items: {
                  type: "object",
                },
              },
              over: {
                type: "array",
                title: "Over the cap",
                items: {
                  type: "object",
                },
              },
            },
          },
          code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return null\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : null\n}\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\ndef asList = { v -> (v instanceof List) ? (v as List) : [] }\n\ndef requested = asList(val('requested'))\ndef arts = asList(val('artifacts'))\ndef skipped = []\nasList(val('over')).each { o ->\n  if (o instanceof Map) skipped << [artifact_id: txt(o['artifact_id']).toString(), reason: txt(o['reason']).toString()]\n}\n\ndef byId = [:]\narts.each { a -> if (a instanceof Map) byId[txt(a['id'])] = a }\n\ndef pairs = []\nrequested.each { rid ->\n  def id = txt(rid)\n  if (id.isEmpty()) return\n  def a = byId[id]\n  if (a == null) {\n    skipped << [artifact_id: id.toString(),\n      reason: 'Artifact not found, or not readable by the user running the import.']\n    return\n  }\n  def p = props(a)\n  def type = txt(p['artifactType'])\n  if (!type.equalsIgnoreCase('PLAYBOOK')) {\n    skipped << [artifact_id: id.toString(),\n      reason: ('Artifact type is ' + (type.isEmpty() ? 'unknown' : type) + ', not PLAYBOOK.').toString()]\n    return\n  }\n  def pi = (p['pageInputs'] instanceof Map) ? p['pageInputs'] : [:]\n  def data = (pi['data'] instanceof Map) ? pi['data'] : [:]\n  def eid = txt(data['entityId'])\n  if (eid.isEmpty()) {\n    skipped << [artifact_id: id.toString(),\n      reason: 'Artifact carries no playbook record reference at pageInputs.data.entityId.']\n    return\n  }\n  pairs << [artifact_id: id.toString(), entity_id: eid.toString(),\n    artifact_name: txt(p['artifactName']).toString()]\n}\n\nresult = [pairs: pairs, skipped: skipped, any: (pairs.isEmpty() ? 'no' : 'yes'),\n  fetch_ids: (pairs.collect { it['entity_id'] } + ['e_000000000000000000000000']).collect { it.toString() }]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            requested: checkTheInputs.result.ids.map((v) => v),
            artifacts: readTheEnterpriseBrainArtifacts.objects.map((v) => v),
            over: checkTheInputs.result.over.map((v) => v),
          },
        });
        // Read the Enterprise Brain playbook records
        const readTheEnterpriseBrainPlaybookRecords = op("storage_by_unifyapps", "storage_by_unifyapps_get_records_by_ids", {
          object_type: "e_playbook",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          ids: decideWhichArtifactsCarryAnImportablePlaybook.result.fetch_ids.map((v) => v),
          translationsOption: "DEFAULT",
          readThroughSessionVariables: false,
        });
        // Read the Clavia playbooks
        const readTheClaviaPlaybooks = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          shouldSearchInAnalyticsStore: false,
          object_type: "OBJ_lb_playbook",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 500,
            offset: 0,
          },
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
          includeTotalCount: false,
        });
        // Read the clause rows as they are now
        const readTheClauseRowsAsTheyAreNow = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          shouldSearchInAnalyticsStore: false,
          object_type: "OBJ_lb_playbook_clause",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 500,
            offset: 0,
          },
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
          fields: [
            "properties.clause_key",
            "properties.playbook",
          ],
          includeTotalCount: false,
        });
        // Map the Enterprise Brain playbooks onto Clavia rows
        const mapTheEnterpriseBrainPlaybooksOntoClaviaRows = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            properties: {
              success: {
                type: "boolean",
                title: "Success",
              },
              message: {
                type: "string",
                title: "Message",
              },
              imported: {
                type: "array",
                title: "Imported",
                items: {
                  type: "object",
                },
              },
              skipped: {
                type: "array",
                title: "Skipped",
                items: {
                  type: "object",
                },
              },
              new_playbooks: {
                type: "array",
                title: "New playbooks",
                items: {
                  type: "object",
                },
              },
              updates: {
                type: "array",
                title: "Updates",
                items: {
                  type: "object",
                },
              },
              clause_rows: {
                type: "array",
                title: "Clause rows",
                items: {
                  type: "object",
                },
              },
              version_rows: {
                type: "array",
                title: "Version rows",
                items: {
                  type: "object",
                },
              },
              delete_keys: {
                type: "array",
                title: "Delete keys",
                items: {
                  type: "string",
                },
              },
              has_new: {
                type: "string",
                title: "Has new",
              },
              has_updates: {
                type: "string",
                title: "Has updates",
              },
              has_clauses: {
                type: "string",
                title: "Has clauses",
              },
              has_versions: {
                type: "string",
                title: "Has versions",
              },
            },
            required: [
              "success",
              "message",
              "imported",
              "skipped",
              "new_playbooks",
              "updates",
              "clause_rows",
              "version_rows",
              "delete_keys",
              "has_new",
              "has_updates",
              "has_clauses",
              "has_versions",
            ],
          },
          input: {
            type: "object",
            properties: {
              pairs: {
                type: "array",
                title: "Pairs",
                items: {
                  type: "object",
                },
              },
              early_skipped: {
                type: "array",
                title: "Early skipped",
                items: {
                  type: "object",
                },
              },
              ebs: {
                type: "array",
                title: "EB playbooks",
                items: {
                  type: "object",
                },
              },
              playbooks: {
                type: "array",
                title: "Clavia playbooks",
                items: {
                  type: "object",
                },
              },
              clauses: {
                type: "array",
                title: "Clause rows",
                items: {
                  type: "object",
                },
              },
              user_id: {
                type: "string",
                title: "User id",
              },
              key_prefix: {
                type: "string",
                title: "Key prefix",
              },
              playbooks_has_more: {
                type: "boolean",
                title: "Playbooks has more",
              },
              clauses_has_more: {
                type: "boolean",
                title: "Clauses has more",
              },
            },
          },
          code: "import groovy.json.JsonOutput\ndef val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return null\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : null\n}\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\ndef asList = { v -> (v instanceof List) ? (v as List) : [] }\n\ndef now = System.currentTimeMillis()\ndef prefix = txt(val('key_prefix'))\nif (prefix.isEmpty()) prefix = 'eb-'\ndef pairs = asList(val('pairs'))\ndef ebs = asList(val('ebs'))\ndef pbRows = asList(val('playbooks'))\ndef clauseRows = asList(val('clauses'))\ndef caller = txt(val('user_id'))\ndef pbTruncated = txt(val('playbooks_has_more')).equalsIgnoreCase('true')\ndef clTruncated = txt(val('clauses_has_more')).equalsIgnoreCase('true')\n\n// The clause wording fields, in the order Phase 1 writes them into a snapshot.\ndef WORDING = ['title', 'covers', 'starting_position', 'starting_drafting', 'not_acceptable',\n  'not_acceptable_drafting', 'fallback_1', 'fallback_1_drafting', 'fallback_2',\n  'fallback_2_drafting', 'fallback_3', 'fallback_3_drafting', 'fallback_4', 'fallback_4_drafting']\n\ndef slug = { String s ->\n  def out = s.toLowerCase().replaceAll('[^a-z0-9]+', '-').replaceAll('^-+|-+$', '')\n  if (out.length() > 60) {\n    out = out.substring(0, 60).replaceAll('-+$', '')\n  }\n  return out.isEmpty() ? 'playbook' : out\n}\n\n// Existing Clavia playbooks, by key and by the Enterprise Brain record they came from.\ndef usedKeys = [] as Set\ndef pbBySource = [:]\ndef pbByKey = [:]\ndef ownerBySource = [:]\npbRows.each { r ->\n  def p = props(r)\n  def k = txt(p['playbook_key'])\n  if (k.isEmpty()) return\n  usedKeys << k\n  pbByKey[k] = p\n  def src = txt(p['source_eb_playbook_id'])\n  if (!src.isEmpty()) {\n    pbBySource[src] = p\n    ownerBySource[src] = txt((r instanceof Map) ? r['ownerUserId'] : null)\n  }\n}\n\n// Existing clause keys, grouped by playbook.\ndef clausesByPlaybook = [:]\nclauseRows.each { r ->\n  def p = props(r)\n  def pb = txt(p['playbook'])\n  def ck = txt(p['clause_key'])\n  if (pb.isEmpty() || ck.isEmpty()) return\n  if (!clausesByPlaybook.containsKey(pb)) clausesByPlaybook[pb] = [] as Set\n  clausesByPlaybook[pb] << ck\n}\n\ndef ebById = [:]\nebs.each { r -> if (r instanceof Map) ebById[txt(r['id'])] = r }\n\ndef imported = []\ndef skipped = []\nasList(val('early_skipped')).each { s ->\n  if (s instanceof Map) skipped << [artifact_id: txt(s['artifact_id']).toString(), reason: txt(s['reason']).toString()]\n}\ndef newPlaybooks = []\ndef updates = []\ndef clauseOut = []\ndef versionOut = []\ndef deleteKeys = []\ndef overflowKeys = []\ndef joinedKeys = []\ndef newCount = 0\ndef updatedCount = 0\ndef clauseTotal = 0\ndef snapshotSkipped = []\n\npairs.each { pair ->\n  def artifactId = txt(pair['artifact_id'])\n  def entityId = txt(pair['entity_id'])\n  def eb = ebById[entityId]\n  if (eb == null) {\n    skipped << [artifact_id: artifactId.toString(),\n      reason: 'The Enterprise Brain playbook record was not found, or is not readable by the user running the import.']\n    return\n  }\n  def ebp = props(eb)\n  def ebName = txt(ebp['name'])\n  if (ebName.isEmpty()) ebName = txt(pair['artifact_name'])\n  def ebDescription = txt(ebp['description'])\n\n  // Flatten the Enterprise Brain structure into ordered sections of clauses.\n  // A v2 record carries sections[]; a v1 record carries a flat rules[], which\n  // becomes one section named General.\n  def flat = []\n  def sections = asList(ebp['sections'])\n  def rules = asList(ebp['rules'])\n  if (!sections.isEmpty()) {\n    def sectionIndex = 0\n    sections.each { sec ->\n      if (!(sec instanceof Map)) return\n      def secClauses = asList(sec['clauses'])\n      if (secClauses.isEmpty()) return\n      sectionIndex = sectionIndex + 1\n      def secTitle = txt(sec['title'])\n      if (secTitle.isEmpty()) secTitle = 'General'\n      def order = sectionIndex\n      secClauses.each { c -> if (c instanceof Map) flat << [section: secTitle, section_order: order, clause: c] }\n    }\n  } else if (!rules.isEmpty()) {\n    rules.each { c -> if (c instanceof Map) flat << [section: 'General', section_order: 1, clause: c] }\n  }\n\n  if (flat.isEmpty()) {\n    skipped << [artifact_id: artifactId.toString(),\n      reason: 'The Enterprise Brain playbook holds no clauses, so there is nothing to import.']\n    return\n  }\n\n  // Reuse the key of an earlier import of this same record, else mint a unique one.\n  def existing = pbBySource[entityId]\n  def isUpdate = existing != null\n  // Only the owner of the Clavia playbook an earlier import made may import into it again.\n  // A new import makes a new playbook, which belongs to the user running the import.\n  if (isUpdate && (caller.isEmpty() || ownerBySource[entityId] != caller)) {\n    skipped << [artifact_id: artifactId.toString(),\n      reason: ('Only the owner of playbook ' + txt(existing['playbook_key']) + ' can import into it. Nothing was written for it.').toString()]\n    return\n  }\n  def key = ''\n  if (isUpdate) {\n    key = txt(existing['playbook_key'])\n  } else {\n    def base = prefix + slug(ebName)\n    key = base\n    def n = 2\n    while (usedKeys.contains(key)) {\n      key = base + '-' + n\n      n = n + 1\n    }\n    usedKeys << key\n  }\n\n  // One clause row per Enterprise Brain clause, numbered across the whole playbook.\n  def rowsForThisPlaybook = []\n  def snapClauses = []\n  def keptKeys = [] as Set\n  def clauseOrder = 0\n  flat.each { item ->\n    def c = item['clause']\n    def cid = txt(c['id'])\n    if (cid.isEmpty()) return\n    def ck = key + '-' + cid\n    if (!keptKeys.add(ck)) return\n    clauseOrder = clauseOrder + 1\n\n    def fallbacks = asList(c['fallbacks']).collect { txt(it) }.findAll { !it.isEmpty() }\n    def f1 = fallbacks.size() > 0 ? fallbacks[0] : ''\n    def f2 = fallbacks.size() > 1 ? fallbacks[1] : ''\n    def f3 = fallbacks.size() > 2 ? fallbacks[2] : ''\n    def f4 = fallbacks.size() > 3 ? fallbacks[3] : ''\n    if (fallbacks.size() > 4) {\n      // Clavia holds four fallbacks. Anything beyond the fourth is appended onto\n      // fallback_4 so no Enterprise Brain wording is lost.\n      f4 = fallbacks.drop(3).join('\\n')\n      overflowKeys << ck.toString()\n    }\n\n    def notAcceptable = asList(c['notAcceptable']).collect { txt(it) }.findAll { !it.isEmpty() }\n    if (notAcceptable.size() > 1) joinedKeys << ck.toString()\n\n    def rec = [:]\n    rec['clause_key'] = ck.toString()\n    rec['playbook'] = key.toString()\n    rec['section'] = txt(item['section']).toString()\n    rec['section_order'] = (item['section_order'] as Long)\n    rec['clause_order'] = (clauseOrder as Long)\n    rec['title'] = txt(c['title']).toString()\n    rec['covers'] = ''\n    rec['starting_position'] = txt(c['startingPosition']).toString()\n    rec['starting_drafting'] = ''\n    rec['not_acceptable'] = notAcceptable.join('\\n').toString()\n    rec['not_acceptable_drafting'] = ''\n    rec['fallback_1'] = f1.toString()\n    rec['fallback_1_drafting'] = ''\n    rec['fallback_2'] = f2.toString()\n    rec['fallback_2_drafting'] = ''\n    rec['fallback_3'] = f3.toString()\n    rec['fallback_3_drafting'] = ''\n    rec['fallback_4'] = f4.toString()\n    rec['fallback_4_drafting'] = ''\n    rowsForThisPlaybook << rec\n\n    // The snapshot clause, in the Phase 1 shape: id, section, orders, then the\n    // wording fields that carry a value.\n    def snap = [:]\n    snap['id'] = cid.toString()\n    snap['section'] = rec['section']\n    snap['section_order'] = rec['section_order']\n    snap['clause_order'] = rec['clause_order']\n    WORDING.each { f ->\n      def v = txt(rec[f])\n      if (!v.isEmpty()) snap[f] = v.toString()\n    }\n    snapClauses << snap\n  }\n\n  if (rowsForThisPlaybook.isEmpty()) {\n    skipped << [artifact_id: artifactId.toString(),\n      reason: 'Every clause in the Enterprise Brain playbook is missing an id, so none can be keyed.']\n    return\n  }\n\n  clauseOut.addAll(rowsForThisPlaybook)\n  clauseTotal = clauseTotal + rowsForThisPlaybook.size()\n\n  if (isUpdate) {\n    updatedCount = updatedCount + 1\n    updates << [playbook_key: key.toString(), name: ebName.toString(),\n      description: ebDescription.toString(), source_eb_playbook_id: entityId.toString(),\n      source_eb_artifact_id: artifactId.toString(), updated_at: now]\n  } else {\n    newCount = newCount + 1\n    newPlaybooks << [playbook_key: key.toString(), name: ebName.toString(),\n      description: ebDescription.toString(), status: 'draft',\n      version: 1L, updated_at: now, source_eb_playbook_id: entityId.toString(),\n      source_eb_artifact_id: artifactId.toString()]\n  }\n\n  // Clause rows the Enterprise Brain record no longer holds.\n  def had = clausesByPlaybook[key]\n  if (had != null) {\n    had.each { ck -> if (!keptKeys.contains(ck)) deleteKeys << ck.toString() }\n  }\n\n  // No version snapshot (LB-209). A version is what a publish takes: an imported draft has\n  // no history, as a playbook built by hand has none, so its first publish is v1 and is\n  // credited to the person who published it. Writing a v1 here labelled the draft\n  // \"Imported from Enterprise Brain\" by \"Unknown user\", and made the first publish v2\n  // holding the same clauses as that v1.\n\n  imported << [artifact_id: artifactId.toString(), playbook_key: key.toString(),\n    name: ebName.toString(), clauses: (rowsForThisPlaybook.size() as Long),\n    updated: (isUpdate ? true : false)]\n}\n\n// The message states both counts, then every fact the caller would otherwise not see.\ndef parts = []\nif (imported.isEmpty()) {\n  parts << ('Imported no playbooks. ' + skipped.size() + ' artifact(s) skipped.')\n} else {\n  parts << ('Imported ' + imported.size() + ' playbook(s) (' + newCount + ' new, ' +\n    updatedCount + ' updated) with ' + clauseTotal + ' clause(s). ' + skipped.size() + ' skipped.')\n}\nif (!overflowKeys.isEmpty()) {\n  parts << ('Clavia holds four fallbacks per clause: the fifth and later Enterprise Brain ' +\n    'fallbacks were appended onto fallback_4, separated by line breaks, for ' +\n    overflowKeys.size() + ' clause(s): ' + overflowKeys.unique().take(10).join(', ') + '.')\n}\nif (!joinedKeys.isEmpty()) {\n  parts << ('Enterprise Brain holds a list of unacceptable positions and Clavia one text: the ' +\n    'entries were joined with line breaks for ' + joinedKeys.size() + ' clause(s).')\n}\nif (!deleteKeys.isEmpty()) {\n  parts << (deleteKeys.size() + ' clause row(s) no longer in the Enterprise Brain playbook were removed.')\n}\nif (pbTruncated) parts << 'More than 500 playbooks exist, so a generated key may collide.'\nif (clTruncated) parts << 'More than 500 clause rows exist, so stale clause rows may remain.'\n\nresult = [success: (imported.isEmpty() ? false : true), message: parts.join(' ').toString(),\n  imported: imported, skipped: skipped, new_playbooks: newPlaybooks, updates: updates,\n  clause_rows: clauseOut, version_rows: versionOut, delete_keys: deleteKeys,\n  has_new: (newPlaybooks.isEmpty() ? 'no' : 'yes'), has_updates: (updates.isEmpty() ? 'no' : 'yes'),\n  has_clauses: (clauseOut.isEmpty() ? 'no' : 'yes'), has_versions: (versionOut.isEmpty() ? 'no' : 'yes')]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            pairs: decideWhichArtifactsCarryAnImportablePlaybook.result.pairs.map((v) => v),
            early_skipped: decideWhichArtifactsCarryAnImportablePlaybook.result.skipped.map((v) => v),
            ebs: readTheEnterpriseBrainPlaybookRecords.objects.map((v) => v),
            playbooks: readTheClaviaPlaybooks.objects.map((v) => v),
            clauses: readTheClauseRowsAsTheyAreNow.objects.map((v) => v),
            user_id: RUN.userId,
            key_prefix: checkTheInputs.result.key_prefix,
            playbooks_has_more: readTheClaviaPlaybooks.hasMore,
            clauses_has_more: readTheClauseRowsAsTheyAreNow.hasMore,
          },
        });
        // Any new playbooks to create?
        if (and(
          eq(mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.has_new, "yes"),
        )) {
          // Create the new playbook drafts
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
            useRawPayload: false,
            object_type: "OBJ_lb_playbook",
            skipIfBlank: false,
            records: mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.new_playbooks.map((v) => ({
              playbook_key: v.playbook_key,
              name: v.name,
              description: v.description,
              status: v.status,
              version: v.version,
              updated_at: v.updated_at,
              source_eb_playbook_id: v.source_eb_playbook_id,
              source_eb_artifact_id: v.source_eb_artifact_id,
            })),
            skipUpdate: false,
          });
        }
        // Refresh the playbooks an earlier import already created
        for (const refreshThePlaybooksAnEarlierImportAlreadyCreated of each(mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.updates, {
          captureIterations: true,
        })) {
          // Update one playbook's content fields
          op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
            recordId: refreshThePlaybooksAnEarlierImportAlreadyCreated.playbook_key,
            writeThroughSessionVariables: false,
            object_type: "OBJ_lb_playbook",
            skipIfBlank: false,
            skipPermissionCheck: false,
            updateFields: [
              {
                fieldName: "properties.name",
                actionType: "SET",
                setValue: refreshThePlaybooksAnEarlierImportAlreadyCreated.name,
              },
              {
                fieldName: "properties.description",
                actionType: "SET",
                setValue: refreshThePlaybooksAnEarlierImportAlreadyCreated.description,
              },
              {
                fieldName: "properties.source_eb_playbook_id",
                actionType: "SET",
                setValue: refreshThePlaybooksAnEarlierImportAlreadyCreated.source_eb_playbook_id,
              },
              {
                fieldName: "properties.source_eb_artifact_id",
                actionType: "SET",
                setValue: refreshThePlaybooksAnEarlierImportAlreadyCreated.source_eb_artifact_id,
              },
              {
                fieldName: "properties.updated_at",
                actionType: "SET",
                setValue: refreshThePlaybooksAnEarlierImportAlreadyCreated.updated_at,
              },
            ],
            skipSchemaValidation: true,
            unsetIfNull: false,
          });
        }
        // Any clause rows to write?
        if (and(
          eq(mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.has_clauses, "yes"),
        )) {
          // Write the clause rows
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
            useRawPayload: false,
            object_type: "OBJ_lb_playbook_clause",
            skipIfBlank: false,
            records: mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.clause_rows.map((v) => ({
              clause_key: v.clause_key,
              playbook: v.playbook,
              section: v.section,
              section_order: v.section_order,
              clause_order: v.clause_order,
              title: v.title,
              covers: v.covers,
              starting_position: v.starting_position,
              starting_drafting: v.starting_drafting,
              not_acceptable: v.not_acceptable,
              not_acceptable_drafting: v.not_acceptable_drafting,
              fallback_1: v.fallback_1,
              fallback_1_drafting: v.fallback_1_drafting,
              fallback_2: v.fallback_2,
              fallback_2_drafting: v.fallback_2_drafting,
              fallback_3: v.fallback_3,
              fallback_3_drafting: v.fallback_3_drafting,
              fallback_4: v.fallback_4,
              fallback_4_drafting: v.fallback_4_drafting,
            })),
            skipUpdate: false,
          });
        }
        // Remove the clause rows the Enterprise Brain playbook no longer holds
        for (const removeTheClauseRowsTheEnterpriseBrainPlaybookNoLongerHold of each(mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.delete_keys, {
          captureIterations: true,
        })) {
          // Delete one clause row
          op("storage_by_unifyapps", "storage_by_unifyapps_delete_record_by_id", {
            writeThroughSessionVariables: false,
            object_type: "OBJ_lb_playbook_clause",
            entityId: removeTheClauseRowsTheEnterpriseBrainPlaybookNoLongerHold,
          });
        }
        // Any version snapshots to write?
        if (and(
          eq(mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.has_versions, "yes"),
        )) {
          // Write the version snapshots
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
            useRawPayload: false,
            object_type: "OBJ_lb_playbook_version",
            skipIfBlank: false,
            records: mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.version_rows.map((v) => ({
              version_key: v.version_key,
              playbook: v.playbook,
              number: v.number,
              name: v.name,
              by_label: v.by_label,
              created_at: v.created_at,
              snapshot: v.snapshot,
            })),
            skipUpdate: false,
          });
        }
        // Report what the import did
        return {
          success: mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.success,
          message: mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.message,
          imported: mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.imported.map((v) => ({
            artifact_id: v.artifact_id,
            playbook_key: v.playbook_key,
            name: v.name,
            clauses: v.clauses,
            updated: v.updated,
          })),
          skipped: mapTheEnterpriseBrainPlaybooksOntoClaviaRows.result.skipped.map((v) => ({
            artifact_id: v.artifact_id,
            reason: v.reason,
          })),
        };
      } else {
        // Refuse the blank artifact list
        return {
          success: false,
          message: checkTheInputs.result.message,
          imported: [],
          skipped: [],
        };
      }
    } else {
      // Refuse the missing artifact_ids
      return {
        success: false,
        message: "artifact_ids is required and must hold at least one Enterprise Brain artifact id.",
        imported: [],
        skipped: [],
      };
    }
  },
);
