import { automation, callable, op, RUN, TRIGGER, and, each, eq, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Share",
    description: "Review Tables: Done in Share (legal-review-table.share): owner, Edit and Legal Admins; saves people, roles (edit/review/view, null removes) and General access in one save, the later save wins; the owner stays; every newly added person must be on the Legal side (legalAccess.legalSideRoleIds), else BAD_INPUT and nothing saved; a Review person removed or made View has their rows unassigned, and so does any assignee whose role no longer lets them work rows (not the owner, a Legal Admin, Edit or Review) or who is not on the Legal side, who is also taken off the table (legal-review-row.assign.r.an-assignee-who-loses-the-table; History removed-the-assignment on each answer, why left-review | lost-the-table | left-legal); a removed person's own view is erased and Assigned to rules naming them leave every other view. After the save it starts LB | Review Table Tell New People in the background with the people newly added (tell-new-people; it sends nothing until there is a channel). Live event.",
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
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          people: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              properties: {
                personId: {
                  type: "string",
                },
                role: {
                  type: "string",
                },
              },
            },
          },
          generalAccess: {
            type: "string",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Who the caller is on this table (LB | Review Table Access)
    const whoTheCallerIs = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the table
    const readTheTable = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Read who counts as Legal (legalAccess)
    const readWhoCountsAs = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_key", "default"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_intake_settings",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.legalAccess",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the share
    const checkTheShare = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          changed: {
            type: "boolean",
          },
          newPeople: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          generalAccess: {
            type: "string",
          },
          added: {
            type: "array",
            items: {
              type: "string",
            },
          },
          removed: {
            type: "array",
            items: {
              type: "string",
            },
          },
          checkIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          hasCheck: {
            type: "boolean",
          },
          checkList: {
            type: "array",
            items: {
              type: "string",
            },
          },
          unassignFrom: {
            type: "array",
            items: {
              type: "string",
            },
          },
          hasUnassign: {
            type: "boolean",
          },
          removedList: {
            type: "array",
            items: {
              type: "string",
            },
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
          callerId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          people: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          generalAccess: {
            type: "string",
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Share (legal-review-table.share): what Done saves ----\nif (who) return who\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins share this table.')\nList asked = asList(v('people')).collect { asMap(it) }\nString ga = str(v('generalAccess'))\nif (ga && !(ga in ['restricted', 'everyone-in-legal'])) return fail('BAD_INPUT', 'General access is Restricted or Everyone in Legal.')\nif (!asked && !ga) return fail('BAD_INPUT', 'Say who to share with.')\nif (asked.size() > 500) return fail('TOO_MANY', 'Share with at most 500 people at once.')\nList people = asList(table.people).collect { asMap(it) }\nMap before = people.collectEntries { [(str(it.personId)): str(it.role)] }\nMap after = [:] + before\nSet seen = [] as Set\nfor (Map a in asked) {\n  String pid = str(a.personId)\n  if (!pid) return fail('BAD_INPUT', 'Each person needs an id.')\n  if (seen.contains(pid)) return fail('BAD_INPUT', 'A person is named twice.')\n  seen << pid\n  // the owner stays as they were\n  if (pid == str(table.ownerId)) return fail('BAD_INPUT', 'The owner stays as they were.')\n  def r = a.role\n  if (r == null || str(r) == '' || str(r) == 'remove') after.remove(pid)\n  else if (str(r) in ['edit', 'review', 'view']) after[pid] = str(r)\n  else return fail('BAD_INPUT', 'A role is Edit, Review or View.')\n}\n// r.only-legal-people-can-be-added: every person newly added is checked\nList added = after.keySet().findAll { !before.containsKey(it) } as List\nList removed = before.keySet().findAll { !after.containsKey(it) } as List\nList checkIds = added\n// r.removing-a-review-person-unassigns-their-rows: removed, or Review changed to View (Review -> Edit keeps them)\nList unassignFrom = before.findAll { k, r -> r == 'review' && (!after.containsKey(k) || after[k] == 'view') }.keySet() as List\nboolean changed = after != before || (ga && ga != (str(table.generalAccess) ?: 'restricted'))\nString msg = added ? ('Shared with ' + added.size() + ' more') : 'Sharing updated'\nreturn [ok: true, changed: changed, newPeople: after.collect { k, r -> [personId: k, role: r] }, generalAccess: ga ?: (str(table.generalAccess) ?: 'restricted'),\n        added: added, removed: removed, checkIds: checkIds ?: [], hasCheck: !checkIds.isEmpty(), checkList: checkIds ?: ['-'],\n        unassignFrom: unassignFrom ?: ['-'], hasUnassign: !unassignFrom.isEmpty(), removedList: removed ?: ['-'], message: msg,\n        hasAdded: !added.isEmpty()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        people: t.people.map((v) => v),
        generalAccess: t.generalAccess,
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheShare.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheShare.result.reason,
        message: checkTheShare.result.message,
      };
    }
    // Every newly added person must be on the Legal side
    const everyNewlyAddedPerson = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      who: "",
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(checkTheShare.result.hasCheck, true),
    )) {
      // Loop
      for (const loop of each(checkTheShare.result.checkIds, {
        captureIterations: true,
      })) {
        // Their roles in the Clavia app
        const theirRolesInThe = op("standard_entities", "standard_entities_fetch_users_roles", {
          applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
          user: loop,
        }, { onError: "CONTINUE", disableLogging: false });
        // On the Legal side?
        const onTheLegalSide = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            additionalProperties: true,
            properties: {
              legal: {
                type: "boolean",
              },
            },
          },
          input: {
            type: "object",
            additionalProperties: true,
            properties: {
              v_roles: {
                type: "object",
                additionalProperties: true,
              },
              v_legalAccess: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
          code: "// is this one person on the Legal side? (legalAccess.legalSideRoleIds)\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\nList mine = l(m(v_roles).userRoles).collect { it.toString() }\nList side = l(m(v_legalAccess).legalSideRoleIds).collect { it.toString() }\nresult = [legal: mine.any { it in side }]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            v_roles: theirRolesInThe,
            v_legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(onTheLegalSide.result.legal, false),
        )) {
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: everyNewlyAddedPerson.who,
                value: loop,
              },
            ],
          }, { disableLogging: false });
        }
      }
    }
    // Condition
    if (and(
      eq(everyNewlyAddedPerson.who, ""),
    )) {
    } else {
      // Callable
      return {
        success: false,
        reason: "BAD_INPUT",
        message: `${everyNewlyAddedPerson.who} isn’t on the Legal team, so they can’t be added.`,
      };
    }
    // Every assigned row of the table (legal-review-row.assign.r.an-assignee-who-loses-the-table)
    const everyAssignedRowOf = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.assigneeId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Who holds rows
    const whoHoldsRows = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          holders: {
            type: "array",
            items: {
              type: "string",
            },
          },
          toRead: {
            type: "array",
            items: {
              type: "string",
            },
          },
          hasToRead: {
            type: "boolean",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// every distinct assignee of the table; their roles are read next\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\nList rows = (v_rows instanceof Collection) ? (v_rows as List) : []\nList holders = rows.collect { Object o -> Map m = (o instanceof Map) ? (Map) o : [:]; s(((m.properties instanceof Map) ? m.properties : [:]).assigneeId) }.findAll { it && !(it in ['null', 'undefined', '-']) }.unique()\nList toRead = holders.take(200)\nresult = [holders: holders ?: ['-'], toRead: toRead ?: ['-'], hasToRead: !toRead.isEmpty()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_rows: everyAssignedRowOf.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Their roles in the app
    const theirRolesInThe2 = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "roles",
      "ua:list_type": "OBJECT",
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whoHoldsRows.result.hasToRead, true),
    )) {
      // Loop
      for (const loop2 of each(whoHoldsRows.result.toRead, {
        captureIterations: true,
      })) {
        // Their roles in the Clavia app
        const theirRolesInThe3 = op("standard_entities", "standard_entities_fetch_users_roles", {
          applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
          user: loop2,
        }, { onError: "CONTINUE", disableLogging: false });
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
          itemToAdd: {
            id: loop2,
            roles: theirRolesInThe3.userRoles,
          },
          insertLocation: "END",
          captureAddedItem: false,
          listName: theirRolesInThe2.items[0],
        }, { disableLogging: false });
      }
    }
    // Who loses their rows
    const whoLosesTheirRows = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          unassignFrom: {
            type: "array",
            items: {
              type: "string",
            },
          },
          whyOf: {
            type: "object",
            additionalProperties: true,
          },
          removed: {
            type: "array",
            items: {
              type: "string",
            },
          },
          newPeople: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_holders: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_roles: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_legalAccess: {
            type: "object",
            additionalProperties: true,
          },
          v_tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_leftReview: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_removed: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_newPeople: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// legal-review-row.assign.r.an-assignee-who-loses-the-table: after this save, an assignee keeps their rows only while\n// their role still lets them work rows: the owner, a Legal Admin, or Edit / Review on the table, and only on the Legal\n// side. A Review person removed or made View always loses them (share.r.removing-a-review-person-unassigns-their-rows).\n// A non-Legal person is also taken off the table. A person whose roles could not be read keeps their rows.\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef s = { Object x -> x == null ? '' : x.toString().trim() }\nMap acc = m(v_legalAccess)\nList side = l(acc.legalSideRoleIds).collect { s(it) }, admins = l(acc.adminRoleIds).collect { s(it) }\nMap table = m(l(v_tables).find { true })\nString tableOwnerId = s(m(table.properties).ownerId)\nList newPeople = l(v_newPeople).collect { m(it) }\nMap after = newPeople.collectEntries { [(s(it.personId)): s(it.role)] }\nList leftReview = l(v_leftReview).collect { s(it) }.findAll { it && it != '-' }\nList removed = l(v_removed).collect { s(it) }.findAll { it && it != '-' }\nMap rolesOf = [:]\nl(v_roles).each { Object r -> Map x = m(r); if (x.roles instanceof Collection) rolesOf[s(x.id)] = l(x.roles).collect { s(it) } }\nList lose = [], drop = []\nMap why = [:]\nfor (String h in l(v_holders).collect { s(it) }.findAll { it && it != '-' }) {\n  if (h in leftReview) { lose << h; why[h] = 'left-review'; continue }\n  if (!rolesOf.containsKey(h)) continue\n  List rs = rolesOf[h] ?: []\n  boolean legal = rs.any { it in side }\n  boolean admin = legal && rs.any { it in admins }\n  if (!legal) { lose << h; why[h] = 'left-legal'; if (after.containsKey(h)) drop << h; continue }\n  if (h == tableOwnerId || admin || after[h] in ['edit', 'review']) continue\n  lose << h; why[h] = 'lost-the-table'\n}\nList kept = newPeople.findAll { !(s(it.personId) in drop) }\nresult = [unassignFrom: lose ?: ['-'], whyOf: why, removed: (removed + drop).unique() ?: ['-'], newPeople: kept, dropped: drop]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_holders: whoHoldsRows.result.holders.map((v) => v),
        v_roles: theirRolesInThe2.items.map((v) => v),
        v_legalAccess: readWhoCountsAs.objects[0].properties.legalAccess,
        v_tables: readTheTable.objects.map((v) => v),
        v_leftReview: checkTheShare.result.unassignFrom.map((v) => v),
        v_removed: checkTheShare.result.removed.map((v) => v),
        v_newPeople: checkTheShare.result.newPeople.map((v) => v),
      },
    }, { disableLogging: false });
    // Rows assigned to a Review person who leaves Review
    const rowsAssignedToA = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        isIn("properties_assigneeId", whoLosesTheirRows.result.unassignFrom),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.tableId",
        "properties.assigneeId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Their ids
    const theirIds = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          n: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_objs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// the ids of a page of records (never empty: a filter needs one value)\ndef ids = ((v_objs instanceof Collection) ? v_objs : []).collect { Object o -> (o instanceof Map) ? o.id?.toString() : null }.findAll { it }\nresult = [ids: ids ?: ['-'], n: ids.size()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_objs: rowsAssignedToA.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Answers of those rows (one History line each)
    const answersOfThoseRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        isIn("properties_rowId", theirIds.result.ids),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.answer_key",
        "properties.rowId",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Every view of the table
    const everyViewOfThe = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_view",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.personId",
        "properties.filters",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Work out the ripples
    const workOutTheRipples = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          tableUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          events: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          viewUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          viewDeletes: {
            type: "array",
            items: {
              type: "string",
            },
          },
          hasViewDeletes: {
            type: "boolean",
          },
          rows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
            type: "array",
            items: {
              type: "string",
            },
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
          callerId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          unassignFrom: {
            type: "array",
            items: {
              type: "string",
            },
          },
          removed: {
            type: "array",
            items: {
              type: "string",
            },
          },
          newPeople: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          generalAccess: {
            type: "string",
          },
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          answers: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          views: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          whyOf: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Share: the ripples (unassign rows, History, erase views, drop Assigned to rules) ----\nif (who) return who\nList unassignFrom = idsIn(v('unassignFrom')).findAll { it != '-' }\nList removed = idsIn(v('removed')).findAll { it != '-' }\nMap keysByRow = [:]\nrecsOf(v('answers')).each { a -> String r = str(a.rowId); if (!keysByRow[r]) keysByRow[r] = []; keysByRow[r] << (str(a.answer_key) ?: a.id) }\nList rowUp = [], events = []\nfor (Map r in recsOf(v('rows')).findAll { str(it.tableId) == str(table.id) && str(it.assigneeId) in unassignFrom }) {\n  rowUp << [id: r.id, updateFields: [unsetF('assigneeId'), setF('updatedAt', now)]]\n  for (String k in (keysByRow[r.id] ?: [])) events << ev(k, 'removed-the-assignment', [from: str(r.assigneeId), why: (str(asMap(v('whyOf'))[str(r.assigneeId)]) ?: 'left-review')])\n}\n// legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them\nList viewDel = [], viewUp = []\ndef names = { Object r -> Map m = asMap(r); str(asMap(m.field).kind) == 'assigned-to' && (removed.contains(str(m.value)) || asList(m.value).any { removed.contains(str(it)) }) }\nfor (Map vw in recsOf(v('views'))) {\n  if (str(vw.personId) in removed) { viewDel << vw.id; continue }\n  Map fs = asMap(vw.filters); List items = asList(fs.items)\n  List kept = items.collect { Object it -> Map gr = asMap(it); gr.containsKey('rules') ? (gr + [rules: asList(gr.rules).findAll { !names(it) }]) : gr }\n    .findAll { Object it -> Map gr = asMap(it); gr.containsKey('rules') ? !asList(gr.rules).isEmpty() : !names(gr) }\n    .collect { Object it -> Map gr = asMap(it); (gr.containsKey('rules') && asList(gr.rules).size() == 1) ? asList(gr.rules)[0] : gr }\n  if (kept != items) viewUp << [id: vw.id, updateFields: [setF('filters', [join: str(fs.join) ?: 'and', items: kept]), setF('updatedAt', now)]]\n}\nList tableUp = [[id: str(table.id), updateFields: [setF('people', asList(v('newPeople'))), setF('generalAccess', str(v('generalAccess'))), setF('lastUpdated', now)]]]\nreturn [ok: true, tableUpserts: tableUp, rowUpserts: rowUp, events: events, viewUpserts: viewUp, viewDeletes: viewDel ?: ['-'], hasViewDeletes: !viewDel.isEmpty(), rows: rowUp.collect { it.id }, cols: []]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        unassignFrom: whoLosesTheirRows.result.unassignFrom.map((v) => v),
        removed: whoLosesTheirRows.result.removed.map((v) => v),
        newPeople: whoLosesTheirRows.result.newPeople.map((v) => v),
        whyOf: whoLosesTheirRows.result.whyOf,
        generalAccess: checkTheShare.result.generalAccess,
        rows: rowsAssignedToA.objects.map((v) => v),
        answers: answersOfThoseRows.objects.map((v) => v),
        views: everyViewOfThe.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Save people, roles and General access (one save)
    for (const savePeopleRolesAnd of each(workOutTheRipples.result.tableUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_table",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: savePeopleRolesAnd.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // Unassign their rows
    for (const unassignTheirRow of each(workOutTheRipples.result.rowUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: unassignTheirRow.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // History: removed the assignment
    for (const historyRemovedTheAssignment of each(workOutTheRipples.result.events, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 500,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: historyRemovedTheAssignment,
        object_type: "legal_review_answer_event",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
    // Drop Assigned to rules naming them
    for (const dropAssignedToRule of each(workOutTheRipples.result.viewUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_view",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: dropAssignedToRule.map((v) => ({
          id: v.id,
          updateFields: {
            "ua:type": "mappedArray",
            source: v.updateFields,
            items: {
              fieldName: v.updateFields[0].fieldName,
              actionType: v.updateFields[0].actionType,
              setValue: v.updateFields[0].setValue,
            },
          },
        })),
        unsetIfNull: false,
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        initialDelay: 300,
      }, disableLogging: false });
    }
    // Condition
    if (and(
      eq(workOutTheRipples.result.hasViewDeletes, true),
    )) {
      // Erase a removed person's own view
      op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          isIn("id", workOutTheRipples.result.viewDeletes),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_view",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 1000,
          offset: 0,
        },
      }, { disableLogging: false });
    }
    // Tell open tables (live event)
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          rows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
            type: "array",
            items: {
              type: "string",
            },
          },
          kind: {
            type: "string",
          },
        },
        required: [],
      },
      topicName: `legal_review_table_${t.tableId}`,
      applicationId: "app-7d0745e1e831",
      parameters: {
        tableId: t.tableId,
        rows: workOutTheRipples.result.rows.map((v) => v),
        cols: [],
        kind: "sharing",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Condition
    if (and(
      eq(checkTheShare.result.hasAdded, true),
    )) {
      // Tell the people newly added (LB | Review Table Tell New People, legal-review-table.tell-new-people), in the background
      op("callables", "callables_call_automation", {
        automationId: "6b11a02b52d0f03f29888925",
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          by: RUN.userId,
          added: checkTheShare.result.added.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      success: true,
      message: checkTheShare.result.message,
    };
  },
);
