import { automation, callable, op, RUN, TRIGGER, and, each, eq, exists, ne, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Tag Source Search",
    description: "The read behind the chat box's @ menu and Source picker (LB-1434..1439). For each kind asked (playbook, template, review_table, artifact, web) returns up to perKind matches by name and the total, read for the signed-in person only: live playbooks they may see (the Ask Clavia / visiblePlaybooks rule), templates Legal Template | Read lists as Published for them, the chat's artifacts (only if they may open the chat) or their own Clavia artifacts, review tables (none stored yet: total 0), and one fixed Web search row. One kind failing is named in failedKinds; the rest still answer. cursor pages one kind.",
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
        required: [],
        properties: {
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          groups: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cursor: {
            type: "string",
          },
          failedKinds: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          query: {
            type: "string",
            title: "Words in the name, case aside; empty lists the newest",
          },
          kinds: {
            type: "array",
            title: "playbook | template | review_table | artifact | web; left out = all",
            items: {
              type: "string",
            },
          },
          perKind: {
            type: "integer",
            title: "Items per kind, 1 to 50 (default 2)",
          },
          cursor: {
            type: "string",
            title: "The cursor a one-kind answer handed out",
          },
          chatId: {
            type: "string",
            title: "The chat whose artifacts to list; left out = your own",
          },
        },
      },
    }),
  },
  (t) => {
    let listThePublishedTemplates;
    let readTheChatAnd;

    // Read the Legal settings
    const readTheLegalSettings = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      fields: [
        "id",
        "properties.playbookSharing",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Check the request and work out the filters
    const checkTheRequestAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          bad: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          kinds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          perKind: {
            type: "integer",
          },
          offset: {
            type: "integer",
          },
          q: {
            type: "string",
          },
          pbStatus: {
            type: "string",
          },
          pbLive: {
            type: "string",
          },
          pbMe: {
            type: "string",
          },
          wantTemplate: {
            type: "string",
          },
          wantArtifact: {
            type: "string",
          },
          chatId: {
            type: "string",
          },
          chatLookup: {
            type: "string",
          },
          uid: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          params: {
            type: "object",
            additionalProperties: true,
          },
          userId: {
            type: "string",
          },
          anon: {
            type: "string",
          },
          sharing: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// Reads and checks the request, and works out every filter value the reads below use.\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\n// a pill that did not resolve reaches the step as its own text\ndef given = { Object o -> String s = str(o); s && !s.startsWith('{' + '{') ? s : '' }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\nMap p = asMap(v('params'))\nList ALL = ['playbook', 'template', 'review_table', 'artifact', 'web']\n// every answer has the same keys: a refusal fills bad, reason and message and leaves the rest empty\nMap EMPTY = [bad: 'no', reason: '', message: '', kinds: [], perKind: 0, offset: 0, q: '', pbStatus: '__none__', pbLive: 'sharing-off', pbMe: '-1',\n             wantTemplate: 'no', wantArtifact: 'no', chatId: '', chatLookup: '__none__', uid: '']\ndef bad = { String msg -> EMPTY + [bad: 'yes', reason: 'BAD_INPUT', message: msg] }\ndef out = { Map m -> EMPTY + m }\n\nString uid = given(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nif (!signedIn) return EMPTY + [bad: 'yes', reason: 'NOT_ALLOWED', message: 'Sign in to search sources.']\n\n// kinds: a list of known kinds, none twice; left out means every kind\nObject rk = p.kinds\nList kinds\nif (rk == null || (rk instanceof String && !given(rk))) kinds = ALL\nelse if (!(rk instanceof List)) return bad('kinds must be a list of: ' + ALL.join(', ') + '.')\nelse {\n    kinds = ((List) rk).collect { str(it) }\n    if (!kinds) return bad('kinds is empty. Leave it out to search every kind.')\n    List unknown = kinds.findAll { !(it in ALL) }\n    if (unknown) return bad('Unknown kind: ' + unknown.join(', ') + '. Use: ' + ALL.join(', ') + '.')\n    if (kinds.unique(false).size() != kinds.size()) return bad('A kind is named twice in kinds.')\n    // the answer keeps the fixed order, whatever order was asked\n    kinds = ALL.findAll { it in kinds }\n}\n\n// perKind: a whole number from 1 to 50, 2 when left out\nObject rp = p.perKind\nint perKind = 2\nif (rp != null && !(rp instanceof String && !given(rp))) {\n    if (rp instanceof Number && ((Number) rp).doubleValue() == Math.floor(((Number) rp).doubleValue())) perKind = ((Number) rp).intValue()\n    else if (rp instanceof String && str(rp) ==~ /-?\\d+/) perKind = str(rp) as int\n    else return bad('perKind must be a whole number from 1 to 50.')\n    if (perKind < 1 || perKind > 50) return bad('perKind must be from 1 to 50.')\n}\n\n// cursor: only with exactly one kind; it is the base64 of \"<kind>:<offset>\" this automation handed out\nString cursor = given(p.cursor)\nint offset = 0\nif (cursor) {\n    if (kinds.size() != 1) return bad('cursor works only when kinds names exactly one kind.')\n    String dec = ''\n    try { dec = new String(Base64.getUrlDecoder().decode(cursor), 'UTF-8') } catch (Exception e) { return bad('cursor is not one this search handed out.') }\n    def m = (dec =~ /^([a-z_]+):(\\d{1,7})$/)\n    if (!m.find() || m.group(1) != kinds[0]) return bad('cursor is not one this search handed out for ' + kinds[0] + '.')\n    offset = m.group(2) as int\n}\n\n// query: case aside, at most 100 characters; only letters, digits, spaces and . _ - survive, as in the enterprise chat's @ search\nString raw = given(p.query)\nString q = raw.replaceAll(/[^\\p{L}\\p{N}\\s._-]/, ' ').replaceAll(/\\s+/, ' ').trim()\nif (q.length() > 100) q = q.substring(0, 100).trim()\nString chatId = given(p.chatId)\nif (chatId && !(chatId ==~ /[A-Za-z0-9_-]{1,64}/)) return bad('chatId is not a chat id.')\n\n// the app's playbook sharing rule (Ask Clavia | Get playbook by name, visiblePlaybooks): while sharing is off only the\n// person's own playbooks match, so the audience and shared-with filters get values no row holds\nMap sharing = asMap(v('sharing'))\nboolean on = str(sharing.enableArtifactSharing).toLowerCase() != 'false'\nboolean wantPb = 'playbook' in kinds, wantArt = 'artifact' in kinds\nreturn out([kinds: kinds, perKind: perKind, offset: offset, q: q,\n     pbStatus: wantPb ? 'live' : '__none__',\n     pbLive: on ? 'live' : 'sharing-off',\n     pbMe: on ? uid : '-1',\n     wantTemplate: ('template' in kinds) ? 'yes' : 'no',\n     wantArtifact: wantArt ? 'yes' : 'no',\n     chatId: chatId,\n     chatLookup: (wantArt && chatId) ? chatId : '__none__',\n     uid: uid])\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        params: t,
        userId: RUN.userId,
        anon: RUN.isAnonymousUser,
        sharing: readTheLegalSettings.objects[0].properties.playbookSharing,
      },
    }, { disableLogging: true });
    // Is the request bad?
    if (and(
      eq(checkTheRequestAnd.result.bad, "yes"),
    )) {
      // Refuse it
      return {
        success: false,
        reason: checkTheRequestAnd.result.reason,
        message: checkTheRequestAnd.result.message,
        groups: [],
        cursor: "",
        failedKinds: [],
      };
    } else {
      // Count the playbooks that match
      const countThePlaybooksThat = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
        triggerInputCondition: and(
          eq("properties_status", checkTheRequestAnd.result.pbStatus),
          or(
            and(
              ne("properties_audience", "restricted"),
              eq("properties_status", checkTheRequestAnd.result.pbLive),
            ),
            eq("oUId", RUN.userId),
            eq("properties_shared_with", checkTheRequestAnd.result.pbMe),
            eq("properties_shared_with", `=CONCATENATE(${checkTheRequestAnd.result.pbMe},"")`),
          ),
        ),
        object_type: "OBJ_lb_playbook",
      }, { onError: "CONTINUE", disableLogging: false });
      // Templates wanted?
      if (and(
        eq(checkTheRequestAnd.result.wantTemplate, "yes"),
      )) {
        // List the Published templates this person may see, newest change first
        listThePublishedTemplates = op("callables", "callables_call_automation", {
          automationId: "6b0c847ea101da58106e0558",
          runtimeConnections: {},
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            limit: checkTheRequestAnd.result.perKind,
            offset: checkTheRequestAnd.result.offset,
            op: "list",
            search: checkTheRequestAnd.result.q,
            sort: {
              field: "lastUpdated",
              order: "desc",
            },
            view: "published",
          },
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // A chat named for artifacts?
      if (and(
        ne(checkTheRequestAnd.result.chatLookup, "__none__"),
      )) {
        // Read the chat and who it is shared with
        readTheChatAnd = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("id", checkTheRequestAnd.result.chatLookup),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "service_hub_case",
          includeRoleMappings: true,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            limit: 1,
            paginateBy: "OFFSET",
          },
          includeTotalCount: false,
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Whose artifacts may be listed
      const whoseArtifactsMayBe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
          required: [],
          properties: {
            caseId: {
              type: "string",
            },
            ownUid: {
              type: "string",
            },
            ok: {
              type: "string",
            },
            message: {
              type: "string",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: false,
          required: [],
          properties: {
            want: {
              type: "string",
            },
            chatId: {
              type: "string",
            },
            uid: {
              type: "string",
            },
            chats: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
        },
        code: "// Who may list which artifacts: with a chat, only someone who may open that chat (its owner, or a person or group it is\n// shared with, as Legal Template | Read reads a chat's share), and then that chat's artifacts; without one, the person's own\n// Clavia artifacts. Anyone else gets values no row holds, and the kind is reported as failed with the reason.\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\nString want = str(v('want')), chatId = str(v('chatId')), uid = str(v('uid'))\nMap none = [caseId: '__none__', ownUid: '-1', ok: 'no', message: '']\nif (want != 'yes') return none\nif (!chatId) return [caseId: '__none__', ownUid: uid, ok: 'yes', message: '']\nObject res = v('chats')\nif (!(res instanceof List)) return none + [message: 'No chat could be read with this id, so its artifacts are not listed.']\nMap chat = (Map) ((List) res).find { it instanceof Map && str(((Map) it).id) == chatId }\nif (chat == null || isOn(chat.deleted)) return none + [message: 'No chat has this id, or it was deleted.']\nboolean may = str(chat.ownerUserId ?: chat.oUId) == uid\nString suffix = '_service_hub_case_' + chatId\nasList(chat.roleMappings).each { Object mo ->\n    Map m = asMap(mo); String mid = str(m.id); int cut = mid.indexOf('_')\n    if (may || cut <= 0 || !mid.endsWith(suffix)) return\n    String type = mid.substring(0, cut)\n    String who = mid.length() >= cut + 1 + suffix.length() ? mid.substring(cut + 1, mid.length() - suffix.length()) : ''\n    if ((type == 'g' || (type == 'u' && (who == uid || str(m.userId) == uid))) && asList(m.roleIds)) may = true\n}\nreturn may ? [caseId: chatId, ownUid: '-1', ok: 'yes', message: ''] : none + [message: 'You cannot open this chat, so its artifacts are not listed.']\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          want: checkTheRequestAnd.result.wantArtifact,
          chatId: checkTheRequestAnd.result.chatId,
          uid: checkTheRequestAnd.result.uid,
          chats: readTheChatAnd.objects.map((v) => v),
        },
      }, { disableLogging: false });
      // Count the artifacts that match
      const countTheArtifactsThat = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
        triggerInputCondition: and(
          exists("properties_artifactType"),
          ne("properties_artifactType", "INTAKE"),
          ne("properties_artifactType", "PLAYBOOK"),
          or(
            eq("properties_caseId", whoseArtifactsMayBe.result.caseId),
            and(
              eq("oUId", whoseArtifactsMayBe.result.ownUid),
              eq("properties_agentId", "clavia_agent"),
            ),
          ),
        ),
        object_type: "e_artifact_detail",
      }, { onError: "CONTINUE", disableLogging: false });
      // How many pages to read
      const howManyPagesTo = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
          required: [],
          properties: {
            pbOffsets: {
              type: "array",
              items: {
                type: "integer",
              },
            },
            artOffsets: {
              type: "array",
              items: {
                type: "integer",
              },
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: false,
          required: [],
          properties: {
            pbCount: {
              type: "integer",
            },
            artCount: {
              type: "integer",
            },
          },
        },
        code: "// The offsets to read every matching row, 5000 at a time (no cap): one read when nothing matches.\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef num = { Object o -> if (o instanceof Number) return ((Number) o).longValue(); String s = o == null ? '' : o.toString().trim(); s ==~ /\\d+(\\.0+)?/ ? (s.replaceAll(/\\.0+$/, '') as long) : 0L }\ndef offs = { long n -> List l = []; for (long o = 0; o < n; o += 5000) l << o; l ?: [0] }\nreturn [pbOffsets: offs(num(v('pbCount'))), artOffsets: offs(num(v('artCount')))]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          pbCount: countThePlaybooksThat.count,
          artCount: countTheArtifactsThat.count,
        },
      }, { disableLogging: false });
      // Read the playbooks: every page
      const readThePlaybooksEvery = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
        createList: {
          "ua:type": "mappedArray",
        },
        "ua:title": "pbPages",
        "ua:list_type": "OBJECT",
      }, { disableLogging: false });
      // Loop
      for (const loop of each(howManyPagesTo.result.pbOffsets, {
        repeatMode: "SINGLE",
        captureIterations: true,
      })) {
        // Read the playbooks: one page of 5000
        const readThePlaybooksOne = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_status", checkTheRequestAnd.result.pbStatus),
            or(
              and(
                ne("properties_audience", "restricted"),
                eq("properties_status", checkTheRequestAnd.result.pbLive),
              ),
              eq("oUId", RUN.userId),
              eq("properties_shared_with", checkTheRequestAnd.result.pbMe),
              eq("properties_shared_with", `=CONCATENATE(${checkTheRequestAnd.result.pbMe},"")`),
            ),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "OBJ_lb_playbook",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          sortBy: [
            {
              field: "properties_updated_at",
              order: "DESC",
            },
            {
              field: "id",
              order: "ASC",
            },
          ],
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 5000,
            offset: loop,
          },
          fields: [
            "id",
            "properties.playbook_key",
            "properties.name",
            "properties.applies_to",
            "properties.published_version",
            "properties.updated_at",
          ],
          includeTotalCount: false,
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        }, { onError: "CONTINUE", disableLogging: true });
        // Keep the page
        op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
          itemToAdd: {
            rows: readThePlaybooksOne.objects.map((v) => v),
          },
          insertLocation: "END",
          captureAddedItem: false,
          listName: readThePlaybooksEvery.items[0],
        }, { disableLogging: true });
      }
      // Read the artifacts: every page
      const readTheArtifactsEvery = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
        createList: {
          "ua:type": "mappedArray",
        },
        "ua:title": "artPages",
        "ua:list_type": "OBJECT",
      }, { disableLogging: false });
      // Loop
      for (const loop2 of each(howManyPagesTo.result.artOffsets, {
        repeatMode: "SINGLE",
        captureIterations: true,
      })) {
        // Read the artifacts: one page of 5000
        const readTheArtifactsOne = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            exists("properties_artifactType"),
            ne("properties_artifactType", "INTAKE"),
            ne("properties_artifactType", "PLAYBOOK"),
            or(
              eq("properties_caseId", whoseArtifactsMayBe.result.caseId),
              and(
                eq("oUId", whoseArtifactsMayBe.result.ownUid),
                eq("properties_agentId", "clavia_agent"),
              ),
            ),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "e_artifact_detail",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          sortBy: [
            {
              field: "cTm",
              order: "DESC",
            },
            {
              field: "id",
              order: "DESC",
            },
          ],
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 5000,
            offset: loop2,
          },
          fields: [
            "id",
            "createdTime",
            "properties.artifactName",
            "properties.artifactType",
            "properties.pageInputs.title",
          ],
          includeTotalCount: false,
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        }, { onError: "CONTINUE", disableLogging: true });
        // Keep the page
        op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
          itemToAdd: {
            rows: readTheArtifactsOne.objects.map((v) => v),
          },
          insertLocation: "END",
          captureAddedItem: false,
          listName: readTheArtifactsEvery.items[0],
        }, { disableLogging: true });
      }
      // Put the answer together
      const putTheAnswerTogether = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
          required: [],
          properties: {
            groups: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            cursor: {
              type: "string",
            },
            failedKinds: {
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
          additionalProperties: false,
          required: [],
          properties: {
            plan: {
              type: "object",
              additionalProperties: true,
            },
            pbPages: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            pbCount: {
              type: "integer",
            },
            tplOk: {
              type: "boolean",
            },
            tplData: {
              type: "object",
              additionalProperties: true,
            },
            tplError: {
              type: "string",
            },
            artGate: {
              type: "object",
              additionalProperties: true,
            },
            artPages: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            artCount: {
              type: "integer",
            },
          },
        },
        code: "// Puts the answer together: one group per kind asked, in the fixed order; a kind whose read failed is named in failedKinds\n// and the rest still answer.\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef num = { Object o -> if (o instanceof Number) return ((Number) o).longValue(); String s = str(o); s ==~ /-?\\d+(\\.0+)?/ ? (s.replaceAll(/\\.0+$/, '') as long) : null }\nMap plan = asMap(v('plan'))\nList kinds = asList(plan.kinds).collect { str(it) }\nint perKind = (num(plan.perKind) ?: 2) as int, offset = (num(plan.offset) ?: 0) as int\nString q = str(plan.q).toLowerCase()\nList groups = [], failed = []\nMap totals = [:]\n\ndef counted = { Object r -> num(r) }\n// every page read; null when one of them failed\ndef pagesOf = { Object ps -> List out = []; boolean bad = false\n    asList(ps).each { Object p -> Object rs = asMap(p).rows; if (rs instanceof List) out.addAll((List) rs) else bad = true }\n    bad ? null : out }\n\n// playbooks: the live ones this person may see, by name, newest change first\nif ('playbook' in kinds) {\n    List rows = pagesOf(v('pbPages')); Long counted0 = counted(v('pbCount'))\n    if (rows == null || counted0 == null) failed << [kind: 'playbook', message: 'Playbooks could not be read.']\n    else {\n        List all = rows.collect { Object o ->\n            Map r = asMap(o); Map pr = asMap(r.properties)\n            String key = str(pr.playbook_key), name = str(pr.name)\n            if (!key || !name || (q && !name.toLowerCase().contains(q))) return null\n            List at = asList(pr.applies_to).collect { str(it) }.findAll { it }\n            Long pv = num(pr.published_version)\n            List sub = []\n            if (at) sub << at[0]\n            if (pv != null && pv > 0) sub << ('v' + pv)\n            [id: key, kind: 'playbook', name: name, subtitle: sub.join(' · '), icon: 'playbook', _t: num(pr.updated_at) ?: 0L, _r: str(r.id)]\n        }.findAll { it }.unique { it.id }\n        // newest change first, then the record id, so a page never repeats or skips a row\n        all.sort { x, y -> (y._t <=> x._t) ?: (x._r <=> y._r) }\n        long total = all.size()\n        List items = all.drop(offset).take(perKind).collect { it.findAll { k, val -> !k.startsWith('_') } }\n        groups << [kind: 'playbook', total: total, items: items]; totals.playbook = total\n    }\n}\n\n// templates: what Legal Template | Read lists as Published for this person, newest change first (it sorts every row by\n// lastUpdated before it pages, so page 2 never holds a newer one)\nif ('template' in kinds) {\n    Map d = asMap(v('tplData'))\n    String terr = str(v('tplError')); if (terr.startsWith('{' + '{')) terr = ''\n    if (!(v('tplOk') == true || str(v('tplOk')) == 'true') || !d.containsKey('rows')) {\n        failed << [kind: 'template', message: 'Templates could not be read' + (terr ? (': ' + terr) : '.')]\n    } else {\n        List items = asList(d.rows).collect { Object o ->\n            Map r = asMap(o)\n            String id = str(r.id), name = str(r.name)\n            if (!id || !name) return null\n            [id: id, kind: 'template', name: name, subtitle: str(r.typeLabel), icon: 'template']\n        }.findAll { it }\n        Long total = num(d.total) ?: 0L\n        groups << [kind: 'template', total: total, items: items]; totals.template = total\n    }\n}\n\n// review tables: nothing stores them yet (the book's legal-review-table is planned), so there is nothing to list\nif ('review_table' in kinds) { groups << [kind: 'review_table', total: 0, items: []]; totals.review_table = 0L }\n\n// artifacts: the chat's, or the person's own (request cards and playbooks are left out: they are not files, and playbooks have their own kind)\nif ('artifact' in kinds) {\n    Map gate = asMap(v('artGate'))\n    List rows = pagesOf(v('artPages')); Long counted0 = counted(v('artCount'))\n    if (str(gate.ok) != 'yes') failed << [kind: 'artifact', message: str(gate.message) ?: 'Artifacts could not be checked.']\n    else if (rows == null || counted0 == null) failed << [kind: 'artifact', message: 'Artifacts could not be read.']\n    else {\n        Map TYPE = [DOC_EDITOR: ['doc', 'Document'], DOCX: ['doc', 'Document'], DOC: ['doc', 'Document'], MARKDOWN: ['doc', 'Document'], MD: ['doc', 'Document'],\n                    PDF: ['pdf', 'PDF'], PPTX: ['deck', 'Deck'], PPT: ['deck', 'Deck'], XLSX: ['sheet', 'Sheet'], XLS: ['sheet', 'Sheet'], CSV: ['sheet', 'Sheet'],\n                    HTML: ['app', 'App'], APP: ['app', 'App']]\n        List all = rows.collect { Object o ->\n            Map r = asMap(o); Map pr = asMap(r.properties)\n            String id = str(r.id)\n            String file = str(pr.artifactName), title = str(asMap(pr.pageInputs).title)\n            String name = title ?: (file.contains('.') ? file.substring(0, file.lastIndexOf('.')) : file)\n            if (!id || !name || (q && !(name.toLowerCase().contains(q) || file.toLowerCase().contains(q)))) return null\n            List ty = TYPE[str(pr.artifactType).toUpperCase()] ?: ['artifact', 'Artifact']\n            [id: id, kind: 'artifact', name: name, subtitle: ty[1], icon: ty[0], _t: num(r.createdTime) ?: 0L]\n        }.findAll { it }.unique { it.id }\n        // newest first, then the record id\n        all.sort { x, y -> (y._t <=> x._t) ?: (y.id <=> x.id) }\n        long total = all.size()\n        List items = all.drop(offset).take(perKind).collect { it.findAll { k, val -> !k.startsWith('_') } }\n        groups << [kind: 'artifact', total: total, items: items]; totals.artifact = total\n    }\n}\n\n// web: no list, one fixed row when nothing is typed or what is typed is part of \"web search\"\nif ('web' in kinds) {\n    boolean shown = !q || 'web search'.contains(q)\n    groups << [kind: 'web', total: shown ? 1 : 0, items: shown ? [[id: 'web', kind: 'web', name: 'Web search', subtitle: 'Search the open web', icon: 'web']] : []]\n    totals.web = shown ? 1L : 0L\n}\n\n// a next page only for one kind, and only while more are left\nString cursor = ''\nif (kinds.size() == 1 && totals.containsKey(kinds[0])) {\n    long next = offset + perKind\n    if (next < (totals[kinds[0]] as long) && kinds[0] in ['playbook', 'template', 'artifact'])\n        cursor = Base64.getUrlEncoder().withoutPadding().encodeToString((kinds[0] + ':' + next).getBytes('UTF-8'))\n}\nreturn [groups: groups, cursor: cursor, failedKinds: failed]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          plan: checkTheRequestAnd.result,
          pbPages: readThePlaybooksEvery.items.map((v) => v),
          pbCount: countThePlaybooksThat.count,
          tplOk: listThePublishedTemplates.ok,
          tplData: listThePublishedTemplates.data,
          tplError: listThePublishedTemplates.error,
          artGate: whoseArtifactsMayBe.result,
          artPages: readTheArtifactsEvery.items.map((v) => v),
          artCount: countTheArtifactsThat.count,
        },
      }, { disableLogging: false });
      // Answer
      return {
        success: true,
        groups: putTheAnswerTogether.result.groups.map((v) => v),
        cursor: putTheAnswerTogether.result.cursor,
        failedKinds: putTheAnswerTogether.result.failedKinds.map((v) => v),
      };
    }
  },
);
