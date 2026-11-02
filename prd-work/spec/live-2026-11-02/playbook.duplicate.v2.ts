import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | playbook.duplicate",
    description: "Duplicates a playbook (anyone may; someone who does not own it copies only its published version), or starts a new one from one of its versions: writes a draft playbook, copies the clauses under new keys, and records a version 1 snapshot.",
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
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          name: {
            type: "string",
            title: "Name",
          },
          clauses_copied: {
            type: "number",
            title: "Clauses copied",
          },
        },
        required: [
          "success",
          "message",
        ],
      },
      setup: {
        type: "object",
        properties: {
          source_playbook_key: {
            type: "string",
            title: "Source playbook key",
          },
          name: {
            type: "string",
            title: "Name",
          },
          new_playbook_key: {
            type: "string",
            title: "New playbook key",
          },
          from_version: {
            type: "integer",
            title: "From version",
          },
        },
        required: [
          "source_playbook_key",
        ],
      },
    }),
  },
  (t) => {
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
          source_playbook_key: {
            type: "string",
            title: "Source playbook key",
          },
          name: {
            type: "string",
            title: "Name",
          },
          new_playbook_key: {
            type: "string",
            title: "New playbook key",
          },
          from_version: {
            type: "number",
            title: "From version",
          },
        },
        required: [
          "ok",
          "message",
          "source_playbook_key",
          "name",
          "new_playbook_key",
          "from_version",
        ],
      },
      input: {
        type: "object",
        properties: {
          source_playbook_key: {
            type: "string",
            title: "Source playbook key",
          },
          name: {
            type: "string",
            title: "Name",
          },
          new_playbook_key: {
            type: "string",
            title: "New playbook key",
          },
          from_version: {
            type: "number",
            title: "From version",
          },
        },
      },
      code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef source = txt(val('source_playbook_key'))\ndef wantedVersion = 0L\ndef badVersion = false\ndef raw = val('from_version')\nif (raw != null && !txt(raw).isEmpty()) {\n  if (raw instanceof Number) {\n    def d = (raw as Number).doubleValue()\n    if (d == Math.floor(d)) wantedVersion = (raw as Number).longValue() else badVersion = true\n  } else {\n    def s = txt(raw)\n    if (s.isLong()) wantedVersion = (s as Long) else badVersion = true\n  }\n  if (!badVersion && wantedVersion < 1L) badVersion = true\n}\ndef ok = 'yes'\ndef message = 'Inputs accepted.'\nif (source.isEmpty()) {\n  ok = 'no'\n  message = 'source_playbook_key is required.'\n} else if (badVersion) {\n  ok = 'no'\n  message = 'from_version must be a whole number of 1 or greater when it is given.'\n} else if (txt(val('new_playbook_key')).length() > 120) {\n  ok = 'no'\n  message = 'new_playbook_key must be at most 120 characters.'\n}\nresult = [ok: ok.toString(), message: message.toString(), source_playbook_key: source.toString(),\n  name: txt(val('name')).toString(), new_playbook_key: txt(val('new_playbook_key')).toString(),\n  from_version: wantedVersion]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        source_playbook_key: t.source_playbook_key,
        name: t.name,
        new_playbook_key: t.new_playbook_key,
        from_version: t.from_version,
      },
    });
    // Inputs refused?
    if (and(
      eq(checkTheInputs.result.ok, "no"),
    )) {
      // Report the bad input
      return {
        success: false,
        message: checkTheInputs.result.message,
        playbook_key: "",
        name: "",
        clauses_copied: 0,
      };
    }
    // Read the source playbook
    const readTheSourcePlaybook = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook_key", checkTheInputs.result.source_playbook_key),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_playbook",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    });
    // Read the source's clause rows
    const readTheSourceSClauseRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook", checkTheInputs.result.source_playbook_key),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_playbook_clause",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_section_order",
          order: "ASC",
        },
        {
          field: "properties_clause_order",
          order: "ASC",
        },
      ],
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
    // Read the source's versions, for a copy taken from one of them
    const readTheSourceSVersionsForACopyTakenFromOneOfThem = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook", checkTheInputs.result.source_playbook_key),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_playbook_version",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    });
    // Read the keys already in use, so the new one is free
    const readTheKeysAlreadyInUseSoTheNewOneIsFree = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      fields: [
        "properties.playbook_key",
      ],
      includeTotalCount: false,
    });
    // Plan the duplicate
    const planTheDuplicate = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          playbook_key: {
            type: "string",
            title: "New playbook key",
          },
          name: {
            type: "string",
            title: "New name",
          },
          description: {
            type: "string",
            title: "Description",
          },
          applies_to: {
            type: "array",
            title: "Applies to",
            items: {
              type: "string",
            },
          },
          records: {
            type: "array",
            title: "Clause records",
            items: {
              type: "object",
            },
          },
          has_clauses: {
            type: "string",
            title: "Has clauses",
          },
          clauses_copied: {
            type: "integer",
            title: "Clauses copied",
          },
          snapshot: {
            type: "string",
            title: "Snapshot",
          },
          version_key: {
            type: "string",
            title: "Version key",
          },
          version_name: {
            type: "string",
            title: "Version name",
          },
          now: {
            type: "integer",
            title: "Now",
          },
        },
        required: [
          "ok",
          "message",
          "playbook_key",
          "name",
          "description",
          "clauses_copied",
          "snapshot",
          "version_key",
          "version_name",
          "now",
        ],
      },
      input: {
        type: "object",
        properties: {
          source_playbook_key: {
            type: "string",
            title: "Source playbook key",
          },
          name: {
            type: "string",
            title: "Name",
          },
          new_playbook_key: {
            type: "string",
            title: "New playbook key",
          },
          from_version: {
            type: "number",
            title: "From version",
          },
          user_id: {
            type: "string",
            title: "User id",
          },
          playbooks: {
            type: "array",
            title: "Source playbook",
            items: {
              type: "object",
            },
          },
          clauses: {
            type: "array",
            title: "Source clauses",
            items: {
              type: "object",
            },
          },
          versions: {
            type: "array",
            title: "Source versions",
            items: {
              type: "object",
            },
          },
          taken: {
            type: "array",
            title: "Existing playbooks",
            items: {
              type: "object",
            },
          },
          taken_truncated: {
            type: "boolean",
            title: "Existing truncated",
          },
          clauses_truncated: {
            type: "boolean",
            title: "Clauses truncated",
          },
        },
      },
      code: "import groovy.json.JsonOutput\nimport groovy.json.JsonSlurper\ndef val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return null\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : null\n}\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\n\ndef now = System.currentTimeMillis()\ndef srcKey = txt(val('source_playbook_key'))\ndef askedName = txt(val('name'))\ndef askedKey = txt(val('new_playbook_key'))\ndef caller = txt(val('user_id'))\ndef fromVersion = num(val('from_version')) ?: 0L\ndef pbs = (val('playbooks') ?: []) as List\ndef rows = (val('clauses') ?: []) as List\ndef vers = (val('versions') ?: []) as List\ndef existing = (val('taken') ?: []) as List\ndef takenTruncated = txt(val('taken_truncated')).equalsIgnoreCase('true')\ndef clausesTruncated = txt(val('clauses_truncated')).equalsIgnoreCase('true')\n\ndef WORDING = ['title', 'covers', 'starting_position', 'starting_drafting', 'not_acceptable',\n  'not_acceptable_drafting', 'fallback_1', 'fallback_1_drafting', 'fallback_2',\n  'fallback_2_drafting', 'fallback_3', 'fallback_3_drafting', 'fallback_4', 'fallback_4_drafting']\n\ndef ok = 'yes'\ndef message = ''\ndef newKey = ''\ndef newName = ''\ndef description = ''\ndef appliesTo = []\ndef records = []\ndef snapshot = ''\ndef versionKey = ''\ndef versionName = ''\n\ndef version = null\nif (fromVersion > 0L) {\n  vers.each { v ->\n    def p = props(v)\n    if (num(p['number']) == fromVersion) version = p\n  }\n}\ndef snapClauses = null\nif (version != null) {\n  try {\n    def parsed = new JsonSlurper().parseText(txt(version['snapshot']))\n    if (parsed instanceof Map && parsed['clauses'] instanceof List) snapClauses = parsed['clauses'] as List\n  } catch (Exception e) {\n    snapClauses = null\n  }\n}\n\nif (pbs.isEmpty()) {\n  ok = 'no'\n  message = 'No playbook found with key ' + srcKey + '.'\n} else if (takenTruncated) {\n  ok = 'no'\n  message = 'There are more than 500 playbooks, so a free key cannot be chosen safely here.'\n} else if (clausesTruncated) {\n  ok = 'no'\n  message = 'Playbook ' + srcKey + ' has more than 500 clauses, which this automation does not copy.'\n} else if (txt((pbs[0] instanceof Map) ? pbs[0]['ownerUserId'] : null) != caller &&\n    (num(props(pbs[0])['published_version']) ?: 0L) < 1L) {\n  // Anyone may copy a playbook, but someone who does not own it may copy only its published version.\n  ok = 'no'\n  message = 'Playbook ' + srcKey + ' has not been published, and only its owner can copy an unpublished playbook. Nothing was written.'\n} else if (txt((pbs[0] instanceof Map) ? pbs[0]['ownerUserId'] : null) != caller &&\n    fromVersion != num(props(pbs[0])['published_version'])) {\n  ok = 'no'\n  message = 'Only the owner of playbook ' + srcKey + ' can copy its draft or an older version. Copy its published version (version ' +\n    num(props(pbs[0])['published_version']) + ') instead. Nothing was written.'\n} else if (fromVersion > 0L && version == null) {\n  ok = 'no'\n  message = 'Playbook ' + srcKey + ' has no version ' + fromVersion + '.'\n} else if (fromVersion > 0L && snapClauses == null) {\n  ok = 'no'\n  message = 'Version ' + fromVersion + ' of playbook ' + srcKey + ' has a snapshot that could not be read as JSON with a clauses list.'\n} else {\n  def src = props(pbs[0])\n  def srcName = txt(src['name'])\n  description = txt(src['description'])\n  def srcApplies = src['applies_to']\n  if (srcApplies instanceof List) {\n    (srcApplies as List).each { a -> def s = txt(a); if (!s.isEmpty()) appliesTo << s.toString() }\n  } else if (!txt(srcApplies).isEmpty()) {\n    appliesTo << txt(srcApplies).toString()\n  }\n\n  newName = askedName.isEmpty() ? ((srcName.isEmpty() ? srcKey : srcName) + ' (Cloned)') : askedName\n\n  // A key the caller gave is taken as it is; only a key derived from the name is slugged.\n  def base = askedKey\n  if (base.isEmpty()) {\n    def slug = askedName.toLowerCase().replaceAll(/[^a-z0-9]+/, '-').replaceAll(/^-+/, '').replaceAll(/-+$/, '')\n    base = slug.isEmpty() ? (srcKey + '-copy') : slug\n  }\n  if (base.length() > 110) base = base.substring(0, 110)\n  def usedKeys = [] as Set\n  existing.each { p -> def k = txt(props(p)['playbook_key']); if (!k.isEmpty()) usedKeys << k }\n  newKey = base\n  def suffix = 1\n  while (usedKeys.contains(newKey) && suffix < 200) {\n    suffix = suffix + 1\n    newKey = base + '-' + suffix\n  }\n  if (usedKeys.contains(newKey)) {\n    ok = 'no'\n    message = 'Could not find a free playbook key based on ' + base + '.'\n  } else {\n    // Either the live clause rows or the chosen version's snapshot, normalised to one shape.\n    def picked = []\n    if (snapClauses != null) {\n      def sectionOrders = [:]\n      def nextSectionOrder = 0L\n      def seen = [] as Set\n      snapClauses.eachWithIndex { c, index ->\n        def m = (c instanceof Map) ? c : [:]\n        def id = txt(m['id'])\n        if (id.isEmpty()) return\n        if (!seen.add(id)) return\n        def section = txt(m['section'])\n        if (section.isEmpty()) section = 'General'\n        if (!sectionOrders.containsKey(section)) {\n          nextSectionOrder = nextSectionOrder + 1L\n          sectionOrders[section] = nextSectionOrder\n        }\n        def one = [:]\n        one['id'] = id.toString()\n        one['section'] = section.toString()\n        one['section_order'] = num(m['section_order']) ?: (sectionOrders[section] as Long)\n        one['clause_order'] = num(m['clause_order']) ?: ((index as Long) + 1L)\n        WORDING.each { f -> one[f] = txt(m[f]).toString() }\n        picked << one\n      }\n    } else {\n      def seen = [] as Set\n      rows.collect { props(it) }.sort { a, b ->\n        def sa = num(a['section_order']) ?: 0L\n        def sb = num(b['section_order']) ?: 0L\n        if (sa != sb) return sa <=> sb\n        def ca = num(a['clause_order']) ?: 0L\n        def cb = num(b['clause_order']) ?: 0L\n        if (ca != cb) return ca <=> cb\n        return txt(a['clause_key']) <=> txt(b['clause_key'])\n      }.each { c ->\n        def ck = txt(c['clause_key'])\n        if (ck.isEmpty()) return\n        def id = (ck.startsWith(srcKey + '-') && ck.length() > srcKey.length() + 1) ? ck.substring(srcKey.length() + 1) : ck\n        if (!seen.add(id)) return\n        def one = [:]\n        one['id'] = id.toString()\n        one['section'] = txt(c['section']).isEmpty() ? 'General' : txt(c['section']).toString()\n        one['section_order'] = num(c['section_order']) ?: 0L\n        one['clause_order'] = num(c['clause_order']) ?: 0L\n        WORDING.each { f -> one[f] = txt(c[f]).toString() }\n        picked << one\n      }\n    }\n\n    // A source with no clauses is copied too, as an empty draft.\n    if (true) {\n      def snapOut = []\n      picked.each { one ->\n        def rec = [:]\n        rec['clause_key'] = (newKey + '-' + one['id']).toString()\n        rec['playbook'] = newKey.toString()\n        rec['section'] = one['section']\n        rec['section_order'] = one['section_order']\n        rec['clause_order'] = one['clause_order']\n        WORDING.each { f -> rec[f] = one[f] }\n        records << rec\n\n        def snapOne = [:]\n        snapOne['id'] = one['id']\n        snapOne['section'] = one['section']\n        snapOne['section_order'] = one['section_order']\n        snapOne['clause_order'] = one['clause_order']\n        WORDING.each { f -> if (!txt(one[f]).isEmpty()) snapOne[f] = one[f] }\n        snapOut << snapOne\n      }\n      snapshot = JsonOutput.toJson([name: newName.toString(), description: description.toString(), clauses: snapOut])\n      versionKey = newKey + '-v1'\n      versionName = 'Copied from ' + (srcName.isEmpty() ? srcKey : srcName) + (fromVersion > 0L ? (' version ' + fromVersion) : '')\n      message = 'Duplicated ' + srcKey + (fromVersion > 0L ? (' version ' + fromVersion) : '') + ' into ' + newKey +\n        ' with ' + records.size() + ' clauses, as a draft at version 1.'\n    }\n  }\n}\n\nresult = [ok: ok.toString(), message: message.toString(), playbook_key: newKey.toString(),\n  name: newName.toString(), description: description.toString(), applies_to: appliesTo,\n  records: records, clauses_copied: records.size(), has_clauses: (records.isEmpty() ? 'no' : 'yes'),\n  snapshot: snapshot.toString(), version_key: versionKey.toString(), version_name: versionName.toString(), now: now]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        source_playbook_key: checkTheInputs.result.source_playbook_key,
        name: checkTheInputs.result.name,
        new_playbook_key: checkTheInputs.result.new_playbook_key,
        user_id: RUN.userId,
        from_version: checkTheInputs.result.from_version,
        playbooks: readTheSourcePlaybook.objects.map((v) => v),
        clauses: readTheSourceSClauseRows.objects.map((v) => v),
        versions: readTheSourceSVersionsForACopyTakenFromOneOfThem.objects.map((v) => v),
        taken: readTheKeysAlreadyInUseSoTheNewOneIsFree.objects.map((v) => v),
        taken_truncated: readTheKeysAlreadyInUseSoTheNewOneIsFree.hasMore,
        clauses_truncated: readTheSourceSClauseRows.hasMore,
      },
    });
    // Nothing to duplicate?
    if (and(
      eq(planTheDuplicate.result.ok, "no"),
    )) {
      // Report why, without writing anything
      return {
        success: false,
        message: planTheDuplicate.result.message,
        playbook_key: "",
        name: "",
        clauses_copied: 0,
      };
    }
    // Create the new playbook as a draft
    op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
      useRawPayload: false,
      writeThroughSessionVariables: false,
      object_type: "OBJ_lb_playbook",
      skipIfBlank: true,
      inlineRefresh: false,
      record: {
        playbook_key: planTheDuplicate.result.playbook_key,
        name: planTheDuplicate.result.name,
        description: planTheDuplicate.result.description,
        status: "draft",
        version: 1,
        updated_at: planTheDuplicate.result.now,
        applies_to: planTheDuplicate.result.applies_to.map((v) => v),
      },
      useUuid: false,
      batching: false,
    });
    // Any clauses to copy?
    if (and(
      eq(planTheDuplicate.result.has_clauses, "yes"),
    )) {
      // Copy the clauses under the new keys
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: false,
        object_type: "OBJ_lb_playbook_clause",
        skipIfBlank: false,
        records: planTheDuplicate.result.records.map((v) => ({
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
    // Record the starting version
    op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
      useRawPayload: false,
      writeThroughSessionVariables: false,
      object_type: "OBJ_lb_playbook_version",
      skipIfBlank: true,
      inlineRefresh: false,
      record: {
        version_key: planTheDuplicate.result.version_key,
        playbook: planTheDuplicate.result.playbook_key,
        number: 1,
        name: planTheDuplicate.result.version_name,
        by_label: "Unknown user",
        created_at: planTheDuplicate.result.now,
        snapshot: planTheDuplicate.result.snapshot,
      },
      useUuid: false,
      batching: false,
    });
    // Report the new playbook
    return {
      success: true,
      message: planTheDuplicate.result.message,
      playbook_key: planTheDuplicate.result.playbook_key,
      name: planTheDuplicate.result.name,
      clauses_copied: planTheDuplicate.result.clauses_copied,
    };
  },
);
