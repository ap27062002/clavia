import { automation, callable, op, ENV, RUN, TRIGGER, and, eq, gte, ne, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Read Mentioned Item",
    description: "Clavia's tool for an item the person tagged in a message: reads one playbook, template, artifact or Repository document by its type and id, as the person who sent it (the same access rules as the screens that list them), and answers its name and plain text (capped at 40,000 characters). NOT_ALLOWED when they may not see it, NOT_FOUND when it is gone, BAD_INPUT for an unknown type or a review table (Legal Brain keeps none yet).",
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
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
            description: "NOT_ALLOWED | NOT_FOUND | BAD_INPUT | FAILED",
          },
          message: {
            type: "string",
          },
          item: {
            additionalProperties: true,
            type: "object",
            properties: {
              type: {
                type: "string",
              },
              id: {
                type: "string",
              },
              name: {
                type: "string",
              },
              text: {
                type: "string",
              },
              url: {
                type: "string",
              },
            },
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          type: {
            title: "Type",
            description: "PLAYBOOK | TEMPLATE | ARTIFACT | REPOSITORY_DOC | REVIEW_TABLE: the kind of item the message tagged",
            type: "string",
          },
          id: {
            title: "Id",
            description: "The tagged item's id, as the message's mentions carry it",
            type: "string",
          },
        },
        required: [
          "type",
          "id",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    let nothingPublishedYetThe;
    let utilityByUnifyapps;
    let customHttpEndpoint;
    let itsEditableDocWhen;
    let utilityByUnifyapps2;

    // App settings: who counts as Legal (legalAccess) and the playbook sharing switch
    const appSettingsWhoCounts = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
        "properties.legalAccess",
        "properties.playbookSharing",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // The sender's app roles (a failed read counts as no role)
    const theSenderSApp = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${appSettingsWhoCounts.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${appSettingsWhoCounts.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Which read to run, and who is asking
    const whichReadToRun = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          branch: {
            type: "string",
          },
          type: {
            type: "string",
          },
          id: {
            type: "string",
          },
          message: {
            type: "string",
          },
          uid: {
            type: "string",
          },
          repoDeny: {
            type: "string",
          },
          repoAdmin: {
            type: "string",
          },
          repoError: {
            type: "string",
          },
          pbOn: {
            type: "string",
          },
          pbAdmin: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          type: {
            type: "string",
          },
          id: {
            type: "string",
          },
          legalAccess: {
            additionalProperties: true,
            type: "object",
          },
          sharing: {
            additionalProperties: true,
            type: "object",
          },
          roles: {
            additionalProperties: true,
            type: "object",
          },
          userId: {
            type: "string",
          },
          anon: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "// LB | Read Mentioned Item: which read to run, and who is asking. Identity is the run's own user (never a parameter).\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef idsIn = { Object o ->\n    if (o instanceof String && str(o).startsWith('[')) {\n        try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n    }\n    (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\nString type = str(v('type')).toUpperCase().replace('-', '_').replace(' ', '_')\nString id = str(v('id'))\nList TYPES = ['PLAYBOOK', 'TEMPLATE', 'ARTIFACT', 'REPOSITORY_DOC', 'REVIEW_TABLE']\nString branch = 'BAD', message = ''\nif (!type || !(type in TYPES)) message = 'Unknown type \"' + str(v('type')) + '\". Use one of PLAYBOOK, TEMPLATE, ARTIFACT, REPOSITORY_DOC, REVIEW_TABLE.'\nelse if (type == 'REVIEW_TABLE') message = 'Review tables cannot be read yet: Legal Brain keeps no review table records.'\nelse if (!id) message = 'Give the id of the tagged item.'\nelse if (id.length() > 200 || !(id ==~ /[A-Za-z0-9_.:-]+/)) message = 'That id is not one Legal Brain uses.'\nelse branch = type\n\n// Repository gate, word for word from Legal Repository | Get / List: a Legal user holds the Legal access side role, a Legal Admin also the\n// Admin level role, from legal_intake_settings.legalAccess, with no id in code and no fallback; an empty setting refuses\nMap acc = asMap(v('legalAccess'))\nList mine = idsIn(asMap(v('roles')).userRoles)\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList legalSide = idsIn(acc.legalSideRoleIds), nonLegalSide = idsIn(acc.nonLegalSideRoleIds), adminLevel = idsIn(acc.adminRoleIds)\nList seniorLevel = idsIn(acc.seniorRoleIds), juniorLevel = idsIn(acc.juniorRoleIds)\nboolean accessSet = legalSide && nonLegalSide && adminLevel && seniorLevel && juniorLevel\nboolean legal = signedIn && accessSet && mine.any { it in legalSide }\nboolean admin = legal && mine.any { it in adminLevel }\n\n// Playbook gate, word for word from Clavia | Read playbooks: sharing on unless the setting says false; a Legal Admin (Legal side + Admin\n// level, ids matched as 24-hex) reads every live playbook\nMap s = asMap(v('sharing'))\nboolean on = str(s.enableArtifactSharing).toLowerCase() != 'false'\ndef ACC = { Object y -> y == null ? ([] as Set) : ((String.valueOf(y) =~ /\\b[0-9a-fA-F]{24}\\b/).collect { it.toString().toLowerCase() } as Set) }\nSet pbSide = ACC(acc.get('legalSideRoleIds')), pbAdm = ACC(acc.get('adminRoleIds'))\nObject rin = v('roles')\nSet pbMine = ACC((rin instanceof Map && ((Map) rin).containsKey('userRoles')) ? ((Map) rin).get('userRoles') : rin)\nboolean pbAdmin = !pbSide.isEmpty() && pbMine.any { it in pbSide } && !pbAdm.isEmpty() && pbMine.any { it in pbAdm }\n\nreturn [branch: branch, type: type, id: branch == 'BAD' ? 'none' : id, message: message, uid: signedIn ? uid : '',\n        repoDeny: legal ? 'no' : 'yes', repoAdmin: admin ? 'yes' : 'no',\n        repoError: !signedIn ? 'Sign in to use the Repository.' : (!accessSet ? 'Who counts as Legal is not set up on this tenant, so the Repository cannot be read.' : (legal ? '' : 'Only the legal team can read Repository documents.')),\n        pbOn: on ? 'yes' : 'no', pbAdmin: pbAdmin ? 'yes' : 'no']\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        type: t.type,
        id: t.id,
        legalAccess: appSettingsWhoCounts.objects[0].properties.legalAccess,
        sharing: appSettingsWhoCounts.objects[0].properties.playbookSharing,
        roles: {
          userRoles: theSenderSApp.userRoles,
        },
        userId: RUN.userId,
        anon: RUN.isAnonymousUser,
      },
    }, { disableLogging: true });
    // Condition
    if (and(
      eq(whichReadToRun.result.branch, "BAD"),
    )) {
      // Callable
      return {
        success: false,
        reason: "BAD_INPUT",
        message: whichReadToRun.result.message,
        item: {
          type: whichReadToRun.result.type,
          id: t.id,
        },
      };
    }
    // Condition
    if (and(
      eq(whichReadToRun.result.branch, "PLAYBOOK"),
    )) {
      // The playbook, found by its key (the id the app speaks) or its record id
      const thePlaybookFoundBy = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: or(
          eq("id", whichReadToRun.result.id),
          eq("properties_playbook_key", whichReadToRun.result.id),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "OBJ_lb_playbook",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1,
          paginateBy: "OFFSET",
        },
        fields: [
          "id",
          "ownerUserId",
          "properties.playbook_key",
          "properties.name",
          "properties.description",
          "properties.applies_to",
          "properties.status",
          "properties.audience",
          "properties.shared_with",
          "properties.published_version",
        ],
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // May this person read it?
      const mayThisPersonRead = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            reason: {
              type: "string",
            },
            message: {
              type: "string",
            },
            key: {
              type: "string",
            },
            version: {
              type: "string",
            },
            name: {
              type: "string",
            },
            description: {
              type: "string",
            },
            appliesTo: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            gate: {
              additionalProperties: true,
              type: "object",
            },
            rows: {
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
        code: "// A tagged playbook, as Clavia | Read playbooks lets this person read it: live only; the owner, a Legal Admin, or (sharing on) anyone when the\n// audience is not restricted, else the people it is shared with. The words are its last published version.\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nMap g = asMap(v('gate'))\nMap raw = asMap(asList(v('rows'))[0])\nif (!raw) return [reason: 'NOT_FOUND', message: 'No playbook has that id.', key: 'none', version: '0', name: '']\nMap r = [id: str(raw.id), creator: str(raw.ownerUserId)] + asMap(raw.properties)\nString me = str(g.uid)\nboolean on = str(g.pbOn) == 'yes', admin = str(g.pbAdmin) == 'yes'\nboolean mine = me && me == r.creator\nboolean shared = on && asList(r.shared_with).collect { str(it) }.contains(me)\nboolean open = on && str(r.audience) != 'restricted'\nString name = str(r.name) ?: 'Untitled playbook'\nif (!me) return [reason: 'NOT_ALLOWED', message: 'Sign in to read playbooks.', key: 'none', version: '0', name: '']\nif (str(r.status) != 'live') return [reason: 'NOT_ALLOWED', message: 'That playbook is not published, or you cannot see it.', key: 'none', version: '0', name: '']\nif (!(mine || admin || open || shared)) return [reason: 'NOT_ALLOWED', message: 'That playbook is not published, or you cannot see it.', key: 'none', version: '0', name: '']\nreturn [reason: '', message: '', key: str(r.playbook_key) ?: r.id, version: str(r.published_version) ?: '0', name: name, description: str(r.description), appliesTo: str(r.applies_to)]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          gate: whichReadToRun.result,
          rows: thePlaybookFoundBy.objects.map((v) => v),
        },
      }, { disableLogging: false });
      // Condition
      if (and(
        ne(mayThisPersonRead.result.reason, ""),
      )) {
        // Callable
        return {
          success: false,
          reason: mayThisPersonRead.result.reason,
          message: mayThisPersonRead.result.message,
          item: {
            type: "PLAYBOOK",
            id: t.id,
          },
        };
      }
      // Its last published version
      const itsLastPublishedVersion = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_playbook", mayThisPersonRead.result.key),
          eq("properties_number", mayThisPersonRead.result.version),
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
        fields: [
          "id",
          "properties.number",
          "properties.snapshot",
        ],
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Its words as plain text
      const itsWordsAsPlain = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            ok: {
              type: "string",
            },
            name: {
              type: "string",
            },
            text: {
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
        code: "// The playbook's last published version as plain text, as Clavia | Read playbooks writes its file\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef vv = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nint CAP = 40000\nMap one = asMap(vv('one'))\nMap ver = asMap(asMap(asList(vv('versions'))[0]).properties)\nObject raw = ver.snapshot\nMap snap = (raw instanceof Map) ? (Map) raw : [:]\nif (raw instanceof String && str(raw)) { try { snap = asMap(new groovy.json.JsonSlurper().parseText((String) raw)) } catch (Exception e) { snap = [:] } }\nif (!ver) return [ok: 'no', text: '', name: str(one.name)]\ndef num = { Object x -> x instanceof Number ? ((Number) x).intValue() : (str(x).isInteger() ? str(x).toInteger() : 9999) }\nList cls = asList(snap.clauses).collect { asMap(it) }\nList ordered = cls.withIndex().sort { a, b -> num(a[0].section_order) <=> num(b[0].section_order) ?: num(a[0].clause_order) <=> num(b[0].clause_order) ?: a[1] <=> b[1] }.collect { it[0] }\nMap sections = [:]\nordered.each { Map c -> String s = str(c.section) ?: 'General'; if (!sections.containsKey(s)) sections[s] = []; sections[s] << c }\nString name = str(one.name) ?: str(snap.name)\nList lines = [name + ' · version ' + str(one.version)]\nString d = str(one.description) ?: str(snap.description)\nif (d) lines << d\nString applies = str(one.appliesTo)\nif (applies.startsWith('[')) { try { applies = new groovy.json.JsonSlurper().parseText(applies).collect { str(it) }.findAll { it }.join(', ') } catch (Exception e) {} }\nif (applies) lines << 'Applies to: ' + applies\nint si = 0\nsections.each { String title, List cs ->\n    si++\n    lines << ''; lines << 'Section ' + si + ': ' + title + '.'\n    cs.eachWithIndex { Map c, int ci ->\n        lines << ''; lines << 'Clause ' + si + '.' + (ci + 1) + ': ' + (str(c.title) ?: 'Untitled clause') + '.'\n        if (str(c.covers)) lines << 'Covers: ' + str(c.covers)\n        if (str(c.starting_position)) lines << 'Starting position: ' + str(c.starting_position)\n        List na = str(c.not_acceptable).split('\\n').collect { it.trim() }.findAll { it }\n        if (na) lines << 'Not acceptable: ' + na.join('; ')\n        (1..4).collect { str(c['fallback_' + it]) }.findAll { it }.eachWithIndex { String f, int fi -> lines << 'Fallback ' + (fi + 1) + ': ' + f }\n    }\n}\nString text = lines.join('\\n')\nreturn [ok: 'yes', name: name, text: text.length() > CAP ? text.take(CAP) + '\\n[cut at ' + CAP + ' characters]' : text]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          one: mayThisPersonRead.result,
          versions: itsLastPublishedVersion.objects.map((v) => v),
        },
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(itsWordsAsPlain.result.ok, "no"),
      )) {
        // Callable
        return {
          success: false,
          reason: "NOT_FOUND",
          message: "That playbook's published version could not be found.",
          item: {
            type: "PLAYBOOK",
            id: t.id,
            name: mayThisPersonRead.result.name,
          },
        };
      }
      // Callable
      return {
        success: true,
        item: {
          type: "PLAYBOOK",
          id: mayThisPersonRead.result.key,
          name: itsWordsAsPlain.result.name,
          text: itsWordsAsPlain.result.text,
          url: `=CONCATENATE("/playbooks/", ${mayThisPersonRead.result.key})`,
        },
      };
    }
    // Condition
    if (and(
      eq(whichReadToRun.result.branch, "TEMPLATE"),
    )) {
      // Legal Template | Read checks the template's own rules as the person running it: its published version first
      const legalTemplateReadChecks = op("callables", "callables_call_automation", {
        automationId: "6b0c847ea101da58106e0558",
        runtimeConnections: {},
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          key: whichReadToRun.result.id,
          op: "words",
          templateId: whichReadToRun.result.id,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Condition
      if (and(
        ne(legalTemplateReadChecks.ok, true),
        eq(legalTemplateReadChecks.code, "not_found"),
        ne(legalTemplateReadChecks.error, "This template has been deleted."),
      )) {
        // Nothing published yet: the draft, for whoever may see it
        nothingPublishedYetThe = op("callables", "callables_call_automation", {
          automationId: "6b0c847ea101da58106e0558",
          runtimeConnections: {},
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            draft: true,
            key: whichReadToRun.result.id,
            op: "words",
            templateId: whichReadToRun.result.id,
          },
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
      }
      // Code by UnifyApps
      const codeByUnifyapps = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            reason: {
              type: "string",
            },
            message: {
              type: "string",
            },
            name: {
              type: "string",
            },
            text: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            pub: {
              additionalProperties: true,
              type: "object",
            },
            draft: {
              additionalProperties: true,
              type: "object",
            },
          },
          required: [],
          type: "object",
        },
        code: "// What Legal Template | Read (op words) answered, as this tool's result. It checks the template's own rules for the person running it:\n// a published version for everyone, the draft for the owner, a Legal Admin and the people its chat is shared with.\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef vv = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nint CAP = 40000\nMap pub = asMap(vv('pub')), dr = asMap(vv('draft'))\n// the published read first; the draft only when nothing is published and the person may see the draft\nMap res = (pub.ok == true || str(pub.ok) == 'true') ? pub : ((dr.ok == true || str(dr.ok) == 'true') ? dr : pub)\nif (!(res.ok == true || str(res.ok) == 'true')) {\n    String code = str(res.code)\n    String reason = code == 'forbidden' ? 'NOT_ALLOWED' : (code in ['not_found', 'deleted'] ? 'NOT_FOUND' : (code == 'invalid' ? 'BAD_INPUT' : 'FAILED'))\n    if (!code && !res) reason = 'FAILED'\n    return [reason: reason, message: str(res.error) ?: 'The template could not be read.', name: '', text: '']\n}\nMap d = asMap(res.data)\nString name = str(d.name) ?: str(asMap(d.details).name) ?: 'Untitled template'\nList lines = [name + (d.draft == true ? ' · draft' : (d.version ? ' · version ' + str(d.version) : ''))]\nMap det = asMap(d.details)\n['type', 'language', 'jurisdiction'].each { if (str(det[it])) lines << it.capitalize() + ': ' + str(det[it]) }\nList fs = asList(d.fields).collect { asMap(it) }.findAll { str(it.key) }\nif (fs) lines << 'Fields: ' + fs.collect { str(it.name) ?: str(it.key) }.join(', ')\nlines << ''\nasList(d.blocks).each { lines << str(asMap(it).markdown) }\nString text = lines.join('\\n')\nreturn [reason: '', message: '', name: name, text: text.length() > CAP ? text.take(CAP) + '\\n[cut at ' + CAP + ' characters]' : text]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          pub: {
            ok: legalTemplateReadChecks.ok,
            code: legalTemplateReadChecks.code,
            error: legalTemplateReadChecks.error,
            data: legalTemplateReadChecks.data,
          },
          draft: {
            ok: nothingPublishedYetThe.ok,
            code: nothingPublishedYetThe.code,
            error: nothingPublishedYetThe.error,
            data: nothingPublishedYetThe.data,
          },
        },
      }, { disableLogging: false });
      // Condition
      if (and(
        ne(codeByUnifyapps.result.reason, ""),
      )) {
        // Callable
        return {
          success: false,
          reason: codeByUnifyapps.result.reason,
          message: codeByUnifyapps.result.message,
          item: {
            type: "TEMPLATE",
            id: t.id,
          },
        };
      }
      // Callable
      return {
        success: true,
        item: {
          type: "TEMPLATE",
          id: whichReadToRun.result.id,
          name: codeByUnifyapps.result.name,
          text: codeByUnifyapps.result.text,
          url: `=CONCATENATE("/templates/", ${whichReadToRun.result.id})`,
        },
      };
    }
    // Condition
    if (and(
      eq(whichReadToRun.result.branch, "REPOSITORY_DOC"),
    )) {
      // Storage by UnifyApps
      const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_repository_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        id: whichReadToRun.result.id,
        readThroughSessionVariables: false,
      }, { onError: "CONTINUE", disableLogging: true });
      // May this person open it?
      const mayThisPersonOpen = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            reason: {
              type: "string",
            },
            message: {
              type: "string",
            },
            name: {
              type: "string",
            },
            fileType: {
              type: "string",
            },
            file: {
              additionalProperties: true,
              type: "object",
            },
            head: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            gate: {
              additionalProperties: true,
              type: "object",
            },
            doc: {
              additionalProperties: true,
              type: "object",
            },
          },
          required: [],
          type: "object",
        },
        code: "// A tagged Repository document, as Clavia | Read signed contracts and Legal Repository | Get let this person open it: Legal users only; then a\n// Legal Admin, its owner, its Viewers, or any Legal user while General access is Everyone. One still uploading or Deleted is not found.\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef vv = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nMap g = asMap(vv('gate'))\nMap raw = asMap(vv('doc'))\nMap d = str(raw.id) ? ([id: str(raw.id)] + asMap(raw.properties)) : [:]\ndef stop = { String r, String m -> [reason: r, message: m, name: '', fileType: 'NONE', file: [:], head: ''] }\nif (str(g.repoDeny) != 'no') return stop('NOT_ALLOWED', str(g.repoError) ?: 'Only the legal team can read Repository documents.')\nif (!d.id || isOn(d.waiting) || str(d.deleteHeldAt)) return stop('NOT_FOUND', 'No Repository document has that id, or it was deleted.')\nString uid = str(g.uid)\nboolean may = str(g.repoAdmin) == 'yes' || (uid && str(d.owner) == uid) || asList(d.sharedWith).collect { str(it) }.contains(uid) || str(d.generalAccess) == 'everyone'\nif (!may) return stop('NOT_ALLOWED', 'You do not have access to this document.')\nMap TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form', notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']\nList cps = asList(d.counterpartyNames).collect { str(it) }.findAll { it } ?: (str(d.counterpartyName) ? [str(d.counterpartyName)] : [])\nMap f = asMap(d.file)\nString ext = (str(d.fileFormat) ?: (str(f.name).contains('.') ? str(f.name).substring(str(f.name).lastIndexOf('.') + 1) : '')).toUpperCase()\nMap OK = [PDF: 'PDF', DOCX: 'DOCX', DOC: 'DOC', RTF: 'RTF', ODT: 'ODT', HTML: 'HTML', HTM: 'HTML']\nList head = [str(d.name) ?: 'Untitled document']\nif (cps) head << 'Counterparties: ' + cps.join(', ')\nhead << 'Type: ' + (TYPES[str(d.documentType)] ?: 'Other')\nif (str(d.signedDate)) head << 'Signed: ' + str(d.signedDate)\nif (str(d.endDate)) head << 'Ends: ' + str(d.endDate)\nif (str(d.terminatedOn)) head << 'Terminated: ' + str(d.terminatedOn)\nasList(d.customFields).collect { asMap(it) }.findAll { str(it.key) && str(it.value) }.each { head << str(it.key) + ': ' + str(it.value) }\nreturn [reason: '', message: '', name: str(d.name) ?: 'Untitled document', fileType: (f && OK[ext]) ? OK[ext] : 'NONE', file: f, head: head.join('\\n')]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          gate: whichReadToRun.result,
          doc: {
            id: storageByUnifyapps.id,
            properties: storageByUnifyapps.properties,
          },
        },
      }, { disableLogging: true });
      // Condition
      if (and(
        ne(mayThisPersonOpen.result.reason, ""),
      )) {
        // Callable
        return {
          success: false,
          reason: mayThisPersonOpen.result.reason,
          message: mayThisPersonOpen.result.message,
          item: {
            type: "REPOSITORY_DOC",
            id: t.id,
          },
        };
      }
      // Condition
      if (and(
        ne(mayThisPersonOpen.result.fileType, "NONE"),
      )) {
        // The signed file as markdown
        const theSignedFileAs = op("utility_by_unifyapps", "utility_by_unifyapps_convert_to_markdown", {
          file: mayThisPersonOpen.result.file,
          fileType: mayThisPersonOpen.result.fileType,
        }, { onError: "CONTINUE", disableLogging: true });
        // Utility by UnifyApps
        utilityByUnifyapps = op("utility_by_unifyapps", "utility_by_unifyapps_download_file_as_string", {
          file: theSignedFileAs.file,
          encoding: "utf8",
        }, { onError: "CONTINUE", disableLogging: true });
      }
      // Code by UnifyApps
      const codeByUnifyapps2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            read: {
              type: "string",
            },
            text: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            head: {
              type: "string",
            },
            fileText: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        code: "// The document's fields, then its signed file as markdown (when it could be read), capped\ndef str = { Object v -> v == null ? '' : v.toString() }\ndef vv = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nint CAP = 40000\nString head = str(vv('head')).trim(), body = str(vv('fileText')).trim()\nString text = head + '\\n\\n' + (body ?: '(The signed file\\'s words could not be read.)')\nreturn [read: body ? 'yes' : 'no', text: text.length() > CAP ? text.take(CAP) + '\\n[cut at ' + CAP + ' characters]' : text]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          head: mayThisPersonOpen.result.head,
          fileText: utilityByUnifyapps.fileContent,
        },
      }, { disableLogging: true });
      // Callable
      return {
        success: true,
        item: {
          type: "REPOSITORY_DOC",
          id: whichReadToRun.result.id,
          name: mayThisPersonOpen.result.name,
          text: codeByUnifyapps2.result.text,
          url: `=CONCATENATE("/repository/", ${whichReadToRun.result.id})`,
        },
      };
    }
    // ARTIFACT: read in the sender's own session, so the platform's own sharing decides
    const artifactReadInThe = op("auth_by_unifyapps", "auth_by_unifyapps_create_user_session", {
      sessionDuration: 300000,
    }, { disableLogging: false });
    try {
      // Custom HTTP Endpoint
      customHttpEndpoint = op("custom_http_endpoint", "custom_http_endpoint_execute", {
        isAsync: false,
        enableProxy: false,
        requestTimeoutInSecs: 30,
        httpMethod: "GET",
        connectionType: "DIRECT",
        sslVerify: false,
        responseSchema: {
          additionalProperties: true,
          type: "object",
        },
        path: `=CONCATENATE("/api/entity/e_artifact_detail/", ${whichReadToRun.result.id})`,
        baseUrl: ENV.base_URL,
        httpVersion: "HTTP_2",
        responseContentType: "application/json",
        followRedirects: "NORMAL",
        headersList: [
          {
            key: "Cookie",
            value: `_at=${artifactReadInThe.sessionId}`,
          },
          {
            key: "accept",
            value: "application/json",
          },
        ],
        authType: "CUSTOM",
        ignoreTrailingSlashes: false,
        requestContentType: "application/json",
        certificateType: "CERT_STRING",
      }, { retryConfig: {
        captureRetries: false,
        count: 1,
        enabled: true,
        filter: and(
          gte("{{status_code}}", "500"),
        ),
        initialDelay: 500,
      }, timeoutConfig: {
        duration: "30",
        enabled: true,
        unit: "SECONDS",
      }, disableLogging: true });
    } catch {
      // The platform refused or has no such artifact
      const thePlatformRefusedOr = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            reason: {
              type: "string",
            },
            message: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            err: {
              additionalProperties: true,
              type: "object",
            },
          },
          required: [],
          type: "object",
        },
        code: "// The platform's answer to a read made in the person's own session: 401/403 not theirs, 400/404 gone\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> v instanceof Number ? ((Number) v).intValue() : (str(v).isInteger() ? str(v).toInteger() : 0) }\nMap e = asMap(binding.hasVariable('err') ? binding.getVariable('err') : null)\nint st = num(e.status_code ?: e.status ?: e.statusCode)\nString reason = st in [401, 403] ? 'NOT_ALLOWED' : (st in [400, 404] ? 'NOT_FOUND' : 'FAILED')\nreturn [reason: reason, message: reason == 'NOT_ALLOWED' ? 'You do not have access to this artifact.' : (reason == 'NOT_FOUND' ? 'No artifact has that id, or it was deleted.' : 'The artifact could not be read' + (st ? ' (HTTP ' + st + ').' : '.'))]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          err: customHttpEndpoint,
        },
      }, { disableLogging: true });
      // Callable
      return {
        success: false,
        reason: thePlatformRefusedOr.result.reason,
        message: thePlatformRefusedOr.result.message,
        item: {
          type: "ARTIFACT",
          id: t.id,
        },
      };
    }
    // Code by UnifyApps
    const codeByUnifyapps3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          name: {
            type: "string",
          },
          kind: {
            type: "string",
          },
          fileType: {
            type: "string",
          },
          file: {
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
          ok: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "// The artifact as the person sees it: the platform answered a read made in their own session (403 not theirs, 404 gone)\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> v instanceof Number ? ((Number) v).intValue() : (str(v).isInteger() ? str(v).toInteger() : 0) }\ndef vv = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nMap ok = asMap(vv('ok'))\nMap body = asMap(ok.result)\nMap rec = body.id ? body : (asMap(body.response).id ? asMap(body.response) : (asMap(body.entity).id ? asMap(body.entity) : (asMap(body.data).id ? asMap(body.data) : [:])))\nif (!rec) return [reason: 'NOT_FOUND', message: 'No artifact has that id, or it was deleted.', name: '', kind: '', fileType: 'NONE', file: [:]]\nif (rec.deleted == true || str(rec.deleted) == 'true') return [reason: 'NOT_FOUND', message: 'That artifact was deleted.', name: '', kind: '', fileType: 'NONE', file: [:]]\nMap p = asMap(rec.properties)\nMap pi = asMap(p.pageInputs)\nMap f = asMap(pi.description)\nString fname = str(f.name)\nString ext = fname.contains('.') ? fname.substring(fname.lastIndexOf('.') + 1).toUpperCase() : str(p.artifactType).toUpperCase()\nMap OK = [PDF: 'PDF', DOCX: 'DOCX', DOC: 'DOC', PPTX: 'PPTX', XLSX: 'XLSX', RTF: 'RTF', ODT: 'ODT', HTML: 'HTML', HTM: 'HTML']\nreturn [reason: '', message: '', name: str(p.artifactName) ?: str(pi.title) ?: fname ?: 'Untitled artifact', kind: str(p.artifactType),\n        fileType: (str(f.source) && OK[ext]) ? OK[ext] : 'NONE', file: str(f.source) ? f : [:]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        ok: {
          result: customHttpEndpoint.result,
        },
      },
    }, { disableLogging: true });
    // Condition
    if (and(
      ne(codeByUnifyapps3.result.reason, ""),
    )) {
      // Callable
      return {
        success: false,
        reason: codeByUnifyapps3.result.reason,
        message: codeByUnifyapps3.result.message,
        item: {
          type: "ARTIFACT",
          id: t.id,
        },
      };
    }
    // Condition
    if (and(
      eq(codeByUnifyapps3.result.fileType, "NONE"),
    )) {
      // Its editable doc, when it has no file (the same session)
      itsEditableDocWhen = op("custom_http_endpoint", "custom_http_endpoint_execute", {
        isAsync: false,
        enableProxy: false,
        requestTimeoutInSecs: 30,
        httpMethod: "GET",
        connectionType: "DIRECT",
        sslVerify: false,
        responseSchema: {
          additionalProperties: true,
          type: "object",
        },
        path: `=CONCATENATE("/api/doc/", ${whichReadToRun.result.id})`,
        baseUrl: ENV.base_URL,
        httpVersion: "HTTP_2",
        responseContentType: "application/json",
        followRedirects: "NORMAL",
        headersList: [
          {
            key: "Cookie",
            value: `_at=${artifactReadInThe.sessionId}`,
          },
          {
            key: "accept",
            value: "application/json",
          },
        ],
        authType: "CUSTOM",
        ignoreTrailingSlashes: false,
        requestContentType: "application/json",
        certificateType: "CERT_STRING",
      }, { onError: "CONTINUE", timeoutConfig: {
        duration: "30",
        enabled: true,
        unit: "SECONDS",
      }, disableLogging: true });
    } else {
      // Else its file as markdown
      const elseItsFileAs = op("utility_by_unifyapps", "utility_by_unifyapps_convert_to_markdown", {
        file: codeByUnifyapps3.result.file,
        fileType: codeByUnifyapps3.result.fileType,
      }, { onError: "CONTINUE", disableLogging: true });
      // Utility by UnifyApps
      utilityByUnifyapps2 = op("utility_by_unifyapps", "utility_by_unifyapps_download_file_as_string", {
        file: elseItsFileAs.file,
        encoding: "utf8",
      }, { onError: "CONTINUE", disableLogging: true });
    }
    // Code by UnifyApps
    const codeByUnifyapps4 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          from: {
            type: "string",
          },
          text: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          doc: {
            additionalProperties: true,
            type: "object",
          },
          fileText: {
            type: "string",
          },
          name: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "// The artifact's words: its editable doc (read in the person's session) when it has one, else its file as markdown\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> v instanceof Number ? ((Number) v).intValue() : (str(v).isInteger() ? str(v).toInteger() : 1) }\ndef vv = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nint CAP = 40000\ndef textOfNode\ntextOfNode = { Object n -> Map m = asMap(n); if (m.text != null) return m.text.toString(); asList(m.content).collect { textOfNode(it) }.join(str(m.type) in ['paragraph', 'heading'] ? '' : '\\n') }\ndef mdOfBlock = { Map b ->\n    if (str(b.type) == 'markdown') return b.content == null ? '' : b.content.toString()\n    String tx = textOfNode(b)\n    str(b.type) == 'heading' ? ('#' * num(asMap(b.attrs).level)) + ' ' + tx : tx\n}\nMap doc = asMap(asMap(vv('doc')).result)\nList blocks = []\nasList(asMap(doc.doc).tabs).each { Object tb -> asList(asMap(tb).blocks).each { blocks << asMap(it) } }\nString words = blocks.collect { mdOfBlock(it) }.findAll { it != null }.join('\\n\\n').trim()\nString from = 'doc'\nif (!words) { words = str(vv('fileText')); from = words ? 'file' : 'none' }\nString name = str(vv('name'))\nString text = (name ? name + '\\n\\n' : '') + (words ?: '(This artifact has no readable text.)')\nreturn [from: from, text: text.length() > CAP ? text.take(CAP) + '\\n[cut at ' + CAP + ' characters]' : text]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        doc: {
          result: itsEditableDocWhen.result,
        },
        fileText: utilityByUnifyapps2.fileContent,
        name: codeByUnifyapps3.result.name,
      },
    }, { disableLogging: true });
    // Callable
    return {
      success: true,
      item: {
        type: "ARTIFACT",
        id: whichReadToRun.result.id,
        name: codeByUnifyapps3.result.name,
        text: codeByUnifyapps4.result.text,
      },
    };
  },
);
