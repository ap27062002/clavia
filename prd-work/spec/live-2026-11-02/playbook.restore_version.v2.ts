import { automation, callable, op, RUN, TRIGGER, and, each, eq, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | playbook.restore_version",
    description: "Restores an earlier playbook version in place, for the playbook's owner only: upserts the snapshot's clause rows, deletes the clause rows the snapshot does not hold unless a contract review cites them, and leaves version and published_version untouched.",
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
          restored_from_version: {
            type: "number",
            title: "Restored from version",
          },
          clauses_updated: {
            type: "number",
            title: "Clauses updated",
          },
          clauses_created: {
            type: "number",
            title: "Clauses created",
          },
          clauses_deleted: {
            type: "number",
            title: "Clauses deleted",
          },
          kept_cited: {
            type: "array",
            title: "Kept cited",
            items: {
              type: "string",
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
          number: {
            type: "integer",
            title: "Version number",
          },
        },
        required: [
          "playbook_key",
          "number",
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
          number: {
            type: "number",
            title: "Version number",
          },
        },
        required: [
          "ok",
          "message",
          "playbook_key",
          "number",
        ],
      },
      input: {
        type: "object",
        properties: {
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          number: {
            type: "number",
            title: "Version number",
          },
        },
      },
      code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef key = txt(val('playbook_key'))\ndef rawNumber = val('number')\ndef parsed = null\nif (rawNumber instanceof Number) {\n  def d = (rawNumber as Number).doubleValue()\n  if (d == Math.floor(d)) parsed = (rawNumber as Number).longValue()\n} else {\n  def s = txt(rawNumber)\n  if (s.isLong()) parsed = (s as Long)\n}\ndef ok = 'yes'\ndef message = 'Inputs accepted.'\nif (key.isEmpty()) {\n  ok = 'no'\n  message = 'playbook_key is required.'\n} else if (parsed == null) {\n  ok = 'no'\n  message = 'number is required and must be a whole number.'\n} else if (parsed < 1L) {\n  ok = 'no'\n  message = 'number must be 1 or greater.'\n}\nresult = [ok: ok.toString(), message: message.toString(), playbook_key: key.toString(),\n  number: (parsed == null ? 0L : parsed)]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        playbook_key: t.playbook_key,
        number: t.number,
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
        restored_from_version: checkTheInputs.result.number,
        clauses_updated: 0,
        clauses_created: 0,
        clauses_deleted: 0,
        kept_cited: [],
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
    // Read the playbook's versions
    const readThePlaybookSVersions = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
        limit: 200,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    });
    // Read the clause rows as they are now
    const readTheClauseRowsAsTheyAreNow = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_playbook", checkTheInputs.result.playbook_key),
      ),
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
      includeTotalCount: false,
    });
    // Plan the restore from the snapshot
    const planTheRestoreFromTheSnapshot = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          upserts: {
            type: "array",
            title: "Upserts",
            items: {
              type: "object",
            },
          },
          candidates: {
            type: "array",
            title: "Delete candidates",
            items: {
              type: "string",
            },
          },
          clauses_updated: {
            type: "integer",
            title: "Clauses updated",
          },
          clauses_created: {
            type: "integer",
            title: "Clauses created",
          },
          set_draft: {
            type: "string",
            title: "Set draft",
          },
          now: {
            type: "integer",
            title: "Now",
          },
        },
        required: [
          "ok",
          "message",
          "candidates",
          "clauses_updated",
          "clauses_created",
          "set_draft",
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
          number: {
            type: "number",
            title: "Version number",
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
          versions: {
            type: "array",
            title: "Versions",
            items: {
              type: "object",
            },
          },
          current: {
            type: "array",
            title: "Current clauses",
            items: {
              type: "object",
            },
          },
          current_truncated: {
            type: "boolean",
            title: "Current truncated",
          },
        },
      },
      code: "import groovy.json.JsonSlurper\ndef val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return null\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : null\n}\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\n\ndef now = System.currentTimeMillis()\ndef key = txt(val('playbook_key'))\ndef wanted = num(val('number')) ?: 0L\ndef caller = txt(val('user_id'))\ndef pbs = (val('playbooks') ?: []) as List\ndef vers = (val('versions') ?: []) as List\ndef rows = (val('current') ?: []) as List\ndef truncated = txt(val('current_truncated')).equalsIgnoreCase('true')\n\ndef WORDING = ['title', 'covers', 'starting_position', 'starting_drafting', 'not_acceptable',\n  'not_acceptable_drafting', 'fallback_1', 'fallback_1_drafting', 'fallback_2',\n  'fallback_2_drafting', 'fallback_3', 'fallback_3_drafting', 'fallback_4', 'fallback_4_drafting']\n\ndef ok = 'yes'\ndef message = ''\ndef upserts = []\ndef candidates = []\ndef updated = 0\ndef created = 0\ndef setDraft = 'no'\n\ndef version = null\nvers.each { v ->\n  def p = props(v)\n  if (num(p['number']) == wanted) version = p\n}\n\ndef snapClauses = null\nif (version != null) {\n  try {\n    def parsed = new JsonSlurper().parseText(txt(version['snapshot']))\n    if (parsed instanceof Map && parsed['clauses'] instanceof List) snapClauses = parsed['clauses'] as List\n  } catch (Exception e) {\n    snapClauses = null\n  }\n}\n\nif (pbs.isEmpty()) {\n  ok = 'no'\n  message = 'No playbook found with key ' + key + '.'\n} else if (caller.isEmpty() || txt((pbs[0] instanceof Map) ? pbs[0]['ownerUserId'] : null) != caller) {\n  // Only the playbook's owner may restore one of its versions.\n  ok = 'no'\n  message = 'Only the owner of this playbook can restore one of its versions. Nothing was written.'\n} else if (truncated) {\n  ok = 'no'\n  message = 'Playbook ' + key + ' has more than 500 clause rows, which this automation does not restore.'\n} else if (version == null) {\n  ok = 'no'\n  message = 'Playbook ' + key + ' has no version ' + wanted + '.'\n} else if (snapClauses == null) {\n  ok = 'no'\n  message = 'Version ' + wanted + ' of playbook ' + key + ' has a snapshot that could not be read as JSON with a clauses list.'\n} else if (snapClauses.isEmpty()) {\n  ok = 'no'\n  message = 'Version ' + wanted + ' of playbook ' + key + ' holds no clauses, so restoring it would empty the playbook.'\n} else {\n  setDraft = txt(props(pbs[0])['published_version']).isEmpty() ? 'yes' : 'no'\n  def existing = [] as Set\n  rows.each { r -> existing << txt(props(r)['clause_key']) }\n\n  // Older snapshots carry no section_order or clause_order. Order then comes from the array\n  // position, and each section takes the order of its first appearance.\n  def sectionOrders = [:]\n  def nextSectionOrder = 0L\n  def seen = [] as Set\n  snapClauses.eachWithIndex { c, index ->\n    def m = (c instanceof Map) ? c : [:]\n    def id = txt(m['id'])\n    if (id.isEmpty()) return\n    def ck = key + '-' + id\n    if (!seen.add(ck)) return\n    def section = txt(m['section'])\n    if (section.isEmpty()) section = 'General'\n    if (!sectionOrders.containsKey(section)) {\n      nextSectionOrder = nextSectionOrder + 1L\n      sectionOrders[section] = nextSectionOrder\n    }\n    def sectionOrder = num(m['section_order']) ?: (sectionOrders[section] as Long)\n    def clauseOrder = num(m['clause_order']) ?: ((index as Long) + 1L)\n    def rec = [:]\n    rec['clause_key'] = ck.toString()\n    rec['playbook'] = key.toString()\n    rec['section'] = section.toString()\n    rec['section_order'] = sectionOrder\n    rec['clause_order'] = clauseOrder\n    WORDING.each { f -> rec[f] = txt(m[f]).toString() }\n    upserts << rec\n    if (existing.contains(ck)) updated = updated + 1 else created = created + 1\n  }\n\n  if (upserts.isEmpty()) {\n    ok = 'no'\n    message = 'Version ' + wanted + ' of playbook ' + key + ' holds no clause with an id, so there is nothing to restore.'\n  } else {\n    def keep = upserts.collect { it['clause_key'] } as Set\n    existing.each { ck -> if (!ck.isEmpty() && !keep.contains(ck)) candidates << ck.toString() }\n  }\n}\n\ncandidates << '__lb_no_such_clause__'\nresult = [ok: ok.toString(), message: message.toString(), upserts: upserts, candidates: candidates,\n  clauses_updated: updated, clauses_created: created, set_draft: setDraft.toString(), now: now]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        playbook_key: checkTheInputs.result.playbook_key,
        number: checkTheInputs.result.number,
        user_id: RUN.userId,
        playbooks: readThePlaybook.objects.map((v) => v),
        versions: readThePlaybookSVersions.objects.map((v) => v),
        current: readTheClauseRowsAsTheyAreNow.objects.map((v) => v),
        current_truncated: readTheClauseRowsAsTheyAreNow.hasMore,
      },
    });
    // Nothing to restore?
    if (and(
      eq(planTheRestoreFromTheSnapshot.result.ok, "no"),
    )) {
      // Report why, without writing anything
      return {
        success: false,
        message: planTheRestoreFromTheSnapshot.result.message,
        playbook_key: checkTheInputs.result.playbook_key,
        restored_from_version: checkTheInputs.result.number,
        clauses_updated: 0,
        clauses_created: 0,
        clauses_deleted: 0,
        kept_cited: [],
      };
    }
    // Find which of those clauses a contract review cites
    const findWhichOfThoseClausesAContractReviewCites = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("properties_playbook_clause", planTheRestoreFromTheSnapshot.result.candidates),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_contract_review_clause",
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
        "properties.playbook_clause",
      ],
      includeTotalCount: false,
    });
    // Split the candidates into deletes and kept citations
    const splitTheCandidatesIntoDeletesAndKeptCitations = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          message: {
            type: "string",
            title: "Message",
          },
          delete_keys: {
            type: "array",
            title: "Delete keys",
            items: {
              type: "string",
            },
          },
          clauses_deleted: {
            type: "integer",
            title: "Clauses deleted",
          },
          kept_cited: {
            type: "array",
            title: "Kept cited",
            items: {
              type: "string",
            },
          },
        },
        required: [
          "message",
          "delete_keys",
          "clauses_deleted",
          "kept_cited",
        ],
      },
      input: {
        type: "object",
        properties: {
          playbook_key: {
            type: "string",
            title: "Playbook key",
          },
          number: {
            type: "number",
            title: "Version number",
          },
          candidates: {
            type: "array",
            title: "Delete candidates",
            items: {
              type: "string",
            },
          },
          cited: {
            type: "array",
            title: "Cited rows",
            items: {
              type: "object",
            },
          },
          clauses_updated: {
            type: "number",
            title: "Clauses updated",
          },
          clauses_created: {
            type: "number",
            title: "Clauses created",
          },
        },
      },
      code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef num = { v ->\n  if (v == null) return 0L\n  if (v instanceof Number) return (v as Number).longValue()\n  def s = txt(v)\n  return s.isLong() ? (s as Long) : 0L\n}\ndef key = txt(val('playbook_key'))\ndef wanted = num(val('number'))\ndef updated = num(val('clauses_updated'))\ndef created = num(val('clauses_created'))\ndef cands = ((val('candidates') ?: []) as List).collect { txt(it) }.findAll { !it.isEmpty() && it != '__lb_no_such_clause__' }\ndef citedRows = (val('cited') ?: []) as List\n\ndef citedKeys = [] as Set\ncitedRows.each { r ->\n  def p = (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:]\n  def pc = txt(p['playbook_clause'])\n  if (!pc.isEmpty()) citedKeys << pc\n}\n\ndef deletes = []\ndef kept = []\ncands.unique().sort().each { ck ->\n  if (citedKeys.contains(ck)) kept << ck.toString() else deletes << ck.toString()\n}\n\ndef message = 'Restored playbook ' + key + ' from version ' + wanted + ': ' + updated +\n  ' clauses updated, ' + created + ' created, ' + deletes.size() + ' deleted.'\nif (!kept.isEmpty()) {\n  message = message + ' Kept ' + kept.size() + ' clause(s) a contract review still cites: ' + kept.join(', ') + '.'\n}\nmessage = message + ' version and published_version were left unchanged.'\nresult = [message: message.toString(), delete_keys: deletes, clauses_deleted: deletes.size(), kept_cited: kept]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        playbook_key: checkTheInputs.result.playbook_key,
        number: checkTheInputs.result.number,
        candidates: planTheRestoreFromTheSnapshot.result.candidates.map((v) => v),
        cited: findWhichOfThoseClausesAContractReviewCites.objects.map((v) => v),
        clauses_updated: planTheRestoreFromTheSnapshot.result.clauses_updated,
        clauses_created: planTheRestoreFromTheSnapshot.result.clauses_created,
      },
    });
    // Write the snapshot's clauses back
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
      useRawPayload: false,
      object_type: "OBJ_lb_playbook_clause",
      skipIfBlank: false,
      records: planTheRestoreFromTheSnapshot.result.upserts.map((v) => ({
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
    // Delete the clauses the snapshot does not hold
    for (const deleteTheClausesTheSnapshotDoesNotHold of each(splitTheCandidatesIntoDeletesAndKeptCitations.result.delete_keys, {
      captureIterations: true,
    })) {
      // Delete one clause row
      op("storage_by_unifyapps", "storage_by_unifyapps_delete_record_by_id", {
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_playbook_clause",
        entityId: deleteTheClausesTheSnapshotDoesNotHold,
      });
    }
    // Nothing published yet?
    if (and(
      eq(planTheRestoreFromTheSnapshot.result.set_draft, "yes"),
    )) {
      // Stamp the playbook and mark it a draft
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
            setValue: "draft",
          },
          {
            fieldName: "properties.updated_at",
            actionType: "SET",
            setValue: planTheRestoreFromTheSnapshot.result.now,
          },
        ],
        skipSchemaValidation: true,
        unsetIfNull: false,
      });
    } else {
      // Stamp the playbook
      op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
        recordId: checkTheInputs.result.playbook_key,
        writeThroughSessionVariables: false,
        object_type: "OBJ_lb_playbook",
        skipIfBlank: false,
        skipPermissionCheck: false,
        updateFields: [
          {
            fieldName: "properties.updated_at",
            actionType: "SET",
            setValue: planTheRestoreFromTheSnapshot.result.now,
          },
        ],
        skipSchemaValidation: true,
        unsetIfNull: false,
      });
    }
    // Report what the restore changed
    return {
      success: true,
      message: splitTheCandidatesIntoDeletesAndKeptCitations.result.message,
      playbook_key: checkTheInputs.result.playbook_key,
      restored_from_version: checkTheInputs.result.number,
      clauses_updated: planTheRestoreFromTheSnapshot.result.clauses_updated,
      clauses_created: planTheRestoreFromTheSnapshot.result.clauses_created,
      clauses_deleted: splitTheCandidatesIntoDeletesAndKeptCitations.result.clauses_deleted,
      kept_cited: splitTheCandidatesIntoDeletesAndKeptCitations.result.kept_cited.map((v) => v),
    };
  },
);
