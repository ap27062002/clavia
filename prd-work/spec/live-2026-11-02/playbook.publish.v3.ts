import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | playbook.publish",
    description: "Publishes a playbook. Only its owner may. Snapshots the clause rows into a new OBJ_lb_playbook_version row, and sets the playbook live at that version number.",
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
          version_number: {
            type: "number",
            title: "Version number",
          },
          version_key: {
            type: "string",
            title: "Version key",
          },
          problems: {
            type: "array",
            title: "Problems",
            items: {
              type: "object",
            },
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
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          change_note: {
            type: "string",
            title: "Change note",
          },
        },
        required: [
          "playbook_key",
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
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          change_note: {
            type: "string",
            title: "Change note",
          },
        },
        required: [
          "ok",
          "message",
          "playbook_key",
          "change_note",
        ],
      },
      input: {
        type: "object",
        properties: {
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          change_note: {
            type: "string",
            title: "Change note",
          },
        },
      },
      code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef key = txt(val('playbook_key'))\ndef ok = 'yes'\ndef message = 'Inputs accepted.'\nif (key.isEmpty()) {\n  ok = 'no'\n  message = 'playbook_key is required.'\n} else if (key.length() > 120) {\n  ok = 'no'\n  message = 'playbook_key must be at most 120 characters.'\n}\nresult = [ok: ok.toString(), message: message.toString(), playbook_key: key.toString(),\n  change_note: txt(val('change_note')).toString()]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        playbook_key: t.playbook_key,
        change_note: t.change_note,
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
        playbook_key: checkTheInputs.result.playbook_key,
        version_number: 0,
        version_key: "",
        problems: [],
      };
    }
    // Read the playbook
    const readThePlaybook = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook_key", checkTheInputs.result.playbook_key),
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
    // Read its clauses
    const readItsClauses = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook", checkTheInputs.result.playbook_key),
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
    // Read its existing versions, to find the highest number
    const readItsExistingVersionsToFindTheHighestNumber = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook", checkTheInputs.result.playbook_key),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_playbook_version",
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
        "properties.version_key",
        "properties.number",
      ],
      includeTotalCount: false,
    });
    // Validate the clauses and build the snapshot
    const validateTheClausesAndBuildTheSnapshot = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          problems: {
            type: "array",
            title: "Problems",
            items: {
              type: "object",
            },
          },
          snapshot: {
            type: "string",
            title: "Snapshot",
          },
          next_number: {
            type: "integer",
            title: "Next number",
          },
          version_key: {
            type: "string",
            title: "Version key",
          },
          version_name: {
            type: "string",
            title: "Version name",
          },
          clause_count: {
            type: "integer",
            title: "Clause count",
          },
          now: {
            type: "integer",
            title: "Now",
          },
        },
        required: [
          "ok",
          "message",
          "snapshot",
          "next_number",
          "version_key",
          "version_name",
          "now",
        ],
      },
      input: {
        type: "object",
        properties: {
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          change_note: {
            type: "string",
            title: "Change note",
          },
          user_id: {
            type: "string",
            title: "User id",
          },
          playbooks: {
            type: "array",
            title: "Playbooks",
            items: {
              type: "object",
            },
          },
          clauses: {
            type: "array",
            title: "Clauses",
            items: {
              type: "object",
            },
          },
          versions: {
            type: "array",
            title: "Versions",
            items: {
              type: "object",
            },
          },
          clauses_truncated: {
            type: "boolean",
            title: "Clauses truncated",
          },
        },
      },
      code: "import groovy.json.JsonOutput\ndef val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return null\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : null\n}\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\n\ndef now = System.currentTimeMillis()\ndef key = txt(val('playbook_key'))\ndef note = txt(val('change_note'))\ndef caller = txt(val('user_id'))\ndef pbs = (val('playbooks') ?: []) as List\ndef rows = (val('clauses') ?: []) as List\ndef vers = (val('versions') ?: []) as List\ndef truncated = txt(val('clauses_truncated')).equalsIgnoreCase('true')\n\ndef WORDING = ['title', 'covers', 'starting_position', 'starting_drafting', 'not_acceptable',\n  'not_acceptable_drafting', 'fallback_1', 'fallback_1_drafting', 'fallback_2',\n  'fallback_2_drafting', 'fallback_3', 'fallback_3_drafting', 'fallback_4', 'fallback_4_drafting']\n\n// Publish checks no clause wording and allows a playbook with no clauses, as the enterprise\n// chat's publish does: an empty clause is published as it reads.\ndef ok = 'yes'\ndef message = ''\ndef problems = []\ndef snapshot = ''\ndef nextNumber = 1L\ndef versionKey = ''\ndef versionName = ''\ndef clauseCount = 0\n\nif (pbs.isEmpty()) {\n  ok = 'no'\n  message = 'No playbook found with key ' + key + '.'\n} else if (caller.isEmpty() || txt((pbs[0] instanceof Map) ? pbs[0]['ownerUserId'] : null) != caller) {\n  // Only the playbook's owner may publish it, as the enterprise chat allows only the owner.\n  ok = 'no'\n  message = 'Only the owner of this playbook can publish it. Nothing was written.'\n} else if (truncated) {\n  ok = 'no'\n  message = 'Playbook ' + key + ' has more than 500 clauses, which this automation does not publish.'\n} else {\n  def pb = props(pbs[0])\n  def pbName = txt(pb['name'])\n  def pbDescription = txt(pb['description'])\n  def sorted = rows.collect { props(it) }.sort { a, b ->\n    def sa = num(a['section_order']) ?: 0L\n    def sb = num(b['section_order']) ?: 0L\n    if (sa != sb) return sa <=> sb\n    def ca = num(a['clause_order']) ?: 0L\n    def cb = num(b['clause_order']) ?: 0L\n    if (ca != cb) return ca <=> cb\n    return txt(a['clause_key']) <=> txt(b['clause_key'])\n  }\n  def snapClauses = []\n  sorted.each { c ->\n    def ck = txt(c['clause_key'])\n    def id = (ck.startsWith(key + '-') && ck.length() > key.length() + 1) ? ck.substring(key.length() + 1) : ck\n    def m = [:]\n    m['id'] = id.toString()\n    m['section'] = txt(c['section']).toString()\n    m['section_order'] = num(c['section_order']) ?: 0L\n    m['clause_order'] = num(c['clause_order']) ?: 0L\n    WORDING.each { f ->\n      def v = txt(c[f])\n      if (!v.isEmpty()) m[f] = v.toString()\n    }\n    snapClauses << m\n  }\n  clauseCount = snapClauses.size()\n  if (!problems.isEmpty()) {\n    ok = 'no'\n    message = 'Publish refused: ' + problems.size() + ' of ' + clauseCount +\n      ' clauses are missing required wording (title, starting_position, not_acceptable, fallback_1). Nothing was written.'\n  } else {\n    snapshot = JsonOutput.toJson([name: pbName.toString(), description: pbDescription.toString(), clauses: snapClauses])\n    def maxN = 0L\n    vers.each { v ->\n      def n = num(props(v)['number'])\n      if (n != null && n > maxN) maxN = n\n    }\n    nextNumber = maxN + 1L\n    versionKey = key + '-v' + nextNumber\n    versionName = note.isEmpty() ? ('Version ' + nextNumber) : note\n    message = 'Published ' + key + ' as version ' + nextNumber + ' with ' + clauseCount + ' clauses.'\n  }\n}\n\nresult = [ok: ok.toString(), message: message.toString(), problems: problems, snapshot: snapshot.toString(),\n  next_number: nextNumber, version_key: versionKey.toString(), version_name: versionName.toString(),\n  clause_count: clauseCount, now: now]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        playbook_key: checkTheInputs.result.playbook_key,
        change_note: checkTheInputs.result.change_note,
        user_id: RUN.userId,
        playbooks: readThePlaybook.objects.map((v) => v),
        clauses: readItsClauses.objects.map((v) => v),
        versions: readItsExistingVersionsToFindTheHighestNumber.objects.map((v) => v),
        clauses_truncated: readItsClauses.hasMore,
      },
    });
    // Validation failed?
    if (and(
      eq(validateTheClausesAndBuildTheSnapshot.result.ok, "no"),
    )) {
      // Report the problems without writing anything
      return {
        success: false,
        message: validateTheClausesAndBuildTheSnapshot.result.message,
        playbook_key: checkTheInputs.result.playbook_key,
        version_number: 0,
        version_key: "",
        problems: validateTheClausesAndBuildTheSnapshot.result.problems.map((v) => v),
      };
    }
    // Hold the version number this run writes
    const holdTheVersionNumberThisRunWrites = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      version_name: "",
      version_number: 0,
      version_key: "",
    });
    // Set the planned version
    op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
      variables: [
        {
          source: holdTheVersionNumberThisRunWrites.version_number,
          value: validateTheClausesAndBuildTheSnapshot.result.next_number,
        },
        {
          source: holdTheVersionNumberThisRunWrites.version_key,
          value: validateTheClausesAndBuildTheSnapshot.result.version_key,
        },
        {
          source: holdTheVersionNumberThisRunWrites.version_name,
          value: validateTheClausesAndBuildTheSnapshot.result.version_name,
        },
      ],
    });
    try {
      // Write the version snapshot
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_playbook_version",
        skipIfBlank: true,
        inlineRefresh: false,
        record: {
          version_key: holdTheVersionNumberThisRunWrites.version_key,
          playbook: checkTheInputs.result.playbook_key,
          number: holdTheVersionNumberThisRunWrites.version_number,
          name: holdTheVersionNumberThisRunWrites.version_name,
          by_label: "Unknown user",
          created_at: validateTheClausesAndBuildTheSnapshot.result.now,
          snapshot: validateTheClausesAndBuildTheSnapshot.result.snapshot,
        },
        useUuid: false,
        batching: false,
      });
    } catch {
      // Read the version numbers again
      const readTheVersionNumbersAgain = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_playbook", checkTheInputs.result.playbook_key),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "OBJ_lb_playbook_version",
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
          "properties.version_key",
          "properties.number",
        ],
        includeTotalCount: false,
      });
      // Pick the next free number
      const pickTheNextFreeNumber = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          properties: {
            next_number: {
              type: "integer",
              title: "Next number",
            },
            version_key: {
              type: "string",
              title: "Version key",
            },
            version_name: {
              type: "string",
              title: "Version name",
            },
          },
          required: [
            "next_number",
            "version_key",
            "version_name",
          ],
        },
        input: {
          type: "object",
          properties: {
            playbook_key: {
              type: "string",
              title: "Playbook key",
            },
            change_note: {
              type: "string",
              title: "Change note",
            },
            versions: {
              type: "array",
              title: "Versions",
              items: {
                type: "object",
              },
            },
          },
        },
        code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return null\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : null\n}\ndef key = txt(val('playbook_key'))\ndef note = txt(val('change_note'))\ndef vers = (val('versions') ?: []) as List\ndef maxN = 0L\nvers.each { v ->\n  def p = (v instanceof Map && v['properties'] instanceof Map) ? v['properties'] : [:]\n  def n = num(p['number'])\n  if (n != null && n > maxN) maxN = n\n}\ndef next = maxN + 1L\nresult = [next_number: next, version_key: (key + '-v' + next).toString(),\n  version_name: (note.isEmpty() ? ('Version ' + next) : note).toString()]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          playbook_key: checkTheInputs.result.playbook_key,
          change_note: checkTheInputs.result.change_note,
          versions: readTheVersionNumbersAgain.objects.map((v) => v),
        },
      });
      // Carry the fresh number forward
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: holdTheVersionNumberThisRunWrites.version_number,
            value: pickTheNextFreeNumber.result.next_number,
          },
          {
            source: holdTheVersionNumberThisRunWrites.version_key,
            value: pickTheNextFreeNumber.result.version_key,
          },
          {
            source: holdTheVersionNumberThisRunWrites.version_name,
            value: pickTheNextFreeNumber.result.version_name,
          },
        ],
      });
      // Write the version snapshot again
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_playbook_version",
        skipIfBlank: true,
        inlineRefresh: false,
        record: {
          version_key: holdTheVersionNumberThisRunWrites.version_key,
          playbook: checkTheInputs.result.playbook_key,
          number: holdTheVersionNumberThisRunWrites.version_number,
          name: holdTheVersionNumberThisRunWrites.version_name,
          by_label: "Unknown user",
          created_at: validateTheClausesAndBuildTheSnapshot.result.now,
          snapshot: validateTheClausesAndBuildTheSnapshot.result.snapshot,
        },
        useUuid: false,
        batching: false,
      });
    }
    // Set the playbook live at the new version
    op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
      recordId: checkTheInputs.result.playbook_key,
      writeThroughSessionVariables: false,
      object_type: "OBJ_lb_playbook",
      skipIfBlank: false,
      skipPermissionCheck: false,
      updateFields: [
        {
          fieldName: "properties.status",
          actionType: "SET",
          setValue: "live",
        },
        {
          fieldName: "properties.version",
          actionType: "SET",
          setValue: holdTheVersionNumberThisRunWrites.version_number,
        },
        {
          fieldName: "properties.published_version",
          actionType: "SET",
          setValue: holdTheVersionNumberThisRunWrites.version_number,
        },
        {
          fieldName: "properties.updated_at",
          actionType: "SET",
          setValue: validateTheClausesAndBuildTheSnapshot.result.now,
        },
      ],
      skipSchemaValidation: true,
      unsetIfNull: false,
    });
    // Report the published version
    return {
      success: true,
      message: validateTheClausesAndBuildTheSnapshot.result.message,
      playbook_key: checkTheInputs.result.playbook_key,
      version_number: holdTheVersionNumberThisRunWrites.version_number,
      version_key: holdTheVersionNumberThisRunWrites.version_key,
      problems: [],
    };
  },
);
