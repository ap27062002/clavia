import { automation, callable, op, RUN, TRIGGER, USER, and, eq, exists } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | Show Request",
    description: "The request beside the chat: works out its card (the intake_viewer canvas: status, title, summary, the rows its type shows, what legal still needs, Submit; only the agent changes it) and keeps it on the row, then points the request's canvas artifact at the row's new version. The first change the agent makes posts the card into the chat; every later one sends intake_changed_<artifactId> so the open card re-reads.",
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
          error: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          pageInputs: {
            additionalProperties: true,
            type: "object",
          },
          view: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          byForm: {
            description: "true: re-stamp the canvas's last version, post nothing",
            title: "Typed on the card",
            type: "boolean",
          },
          caseId: {
            description: "Default: the chat the draft was built in",
            title: "Chat",
            type: "string",
          },
          push: {
            description: "true: the agent changed it (or it was submitted): the first time, post the card and open the canvas",
            title: "The agent changed it",
            type: "boolean",
          },
          requestId: {
            title: "Request",
            type: "string",
          },
        },
        required: [
          "requestId",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    let storage5;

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
    // Storage
    const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.requestId,
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Storage
    const storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_live", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_template",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 50,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          artifactId: {
            type: "string",
          },
          chat: {
            type: "string",
          },
          error: {
            type: "string",
          },
          hasArtifact: {
            type: "boolean",
          },
          hasChat: {
            type: "boolean",
          },
          ok: {
            type: "boolean",
          },
          state: {
            type: "string",
          },
          title: {
            type: "string",
          },
          view: {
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
          caseId: {
            type: "string",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
          settings: {
            additionalProperties: true,
            type: "object",
          },
          templates: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          uid: {
            type: "string",
          },
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\n// the request as the canvas draws it (the Clavia template's request card): status line, title, a summary sentence,\n// the Request / Counterparty / Deal sections with the rows each type shows, what legal still needs and the Submit button\ndef entity = { Object o -> Map m = asMap(o); [id: str(m.id), version: num(m.version)] + asMap(m.properties) }\nMap r = entity(binding.hasVariable('request') ? request : null)\nMap st = asMap(binding.hasVariable('settings') ? settings : null)\nString chat = str(binding.hasVariable('caseId') ? caseId : null) ?: str(r.draftCaseId)\nif (!r.id) return [ok: false, error: 'no such request', view: [:], title: '', chat: '', hasChat: false, artifactId: '']\n// only the person who started the request or the Legal team sees its card (legal-request.legal-intake-update-draft.r.who-may)\nString meUid = str(binding.hasVariable('uid') ? uid : null)\nif (meUid ==~ /-?\\d+\\.0+/) meUid = meUid.substring(0, meUid.indexOf('.'))\nString legalTeamId = str(asMap(st.legalAccess).legalTeamId) ?: '6ae6e719bb03e47586493e1c'\nboolean starter = meUid && str(asMap(r.submitter).userId) == meUid\nif (!(starter || asList(binding.hasVariable('teams') ? teams : null).collect { str(it) }.contains(legalTeamId)))\n    return [ok: false, error: 'no such request', view: [:], title: '', chat: '', hasChat: false, artifactId: '']\nZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\ndef day = { Object v -> v instanceof Number ? Instant.ofEpochMilli(v as long).atZone(z).toLocalDate().format(DateTimeFormatter.ofPattern('d MMM yyyy', Locale.ENGLISH)) : null }\ndef iso = { Object v -> v instanceof Number ? Instant.ofEpochMilli(v as long).atZone(z).toLocalDate().toString() : null }\nList TYPES = ['NDA', 'Contract review', 'Drafting', 'Advice', 'Termination', 'Privacy', 'Signature']\nMap WHAT = ['NDA': 'an NDA', 'Contract review': 'a contract reviewed', 'Drafting': 'an agreement drafted', 'Advice': 'an answer to a question',\n            'Termination': 'an agreement ended', 'Privacy': 'privacy terms agreed', 'Signature': 'an agreement signed']\nMap KIND = [mutual: 'Mutual', one_way_ours: 'One-way, we share', one_way_theirs: 'One-way, they share']\nString type = str(r.type)\nboolean draft = str(r.status) in ['', 'draft']\nMap cp = asMap(r.counterparty)\nString cpName = str(cp.legalName) ?: str(cp.name) ?: str(r.counterpartyName)\nMap deal = asMap(r.deal)\nString dealName = str(deal.name) ?: str(r.dealName)\nList files = asList(r.draftFiles).collect { asMap(it) }.findAll { str(it.name) }\nMap src = asMap(r.sources)\ndef mark = { String f -> String s0 = str(asMap(src[f]).source)\n    s0 == 'register' ? [kind: 'register', label: 'From the public register'] : s0 == 'web' ? [kind: 'web', label: 'From the web']\n        : s0 in ['crm', 'salesforce'] ? [kind: 'crm', label: 'From Salesforce'] : null }\n// one row: what it shows (text, or \"Empty\" when blank), the value behind it and where it came from; while it is a draft the\n// rows marked `edit` may be changed on the card by the person who started it (LB-425)\ndef field = { String key, String label, Object value, String text, Map source = null ->\n    Map x = [key: key, label: label, value: value, text: text ?: null, empty: !text]\n    if (source && text) x.source = source\n    x }\nList request = [\n    field('type', 'Type', type ?: null, type),\n    field('neededBy', 'Needed by', iso(r.neededBy), day(r.neededBy)),\n    field('urgent', 'Priority', r.urgent == true, r.urgent == true ? 'Urgent' : 'Normal'),\n]\nif (type == 'NDA') {\n    request << field('ndaKind', 'Kind', str(r.ndaKind) ?: null, KIND[str(r.ndaKind)])\n    request << field('purpose', 'Purpose', str(r.purpose) ?: null, str(r.purpose))\n}\n// the template the first draft is made from, by name, once Update Draft has chosen it\nMap tplTitle = [:]\nasList(binding.hasVariable('templates') ? templates : null).each { Map t = entity(it); if (str(t.key)) tplTitle[str(t.key)] = str(t.title) }\nList tplNames = str(r.paper) == 'theirs' ? [] : asList(r.templateIds).collect { tplTitle[str(it)] ?: '' }.findAll { it }\nif (type in ['NDA', 'Drafting'] || tplNames) {\n    String from = str(r.paper) == 'theirs' ? ((cpName ?: 'Their') + '’s paper') : tplNames ? ('Our template: ' + tplNames.join(', ')) : str(r.paper) == 'ours' ? 'Our template' : ''\n    request << field('paper', 'Starts from', str(r.paper) ?: (tplNames ? 'ours' : null), from)\n}\nif (files) request << (field('files', 'Documents', files.collect { [name: str(it.name), source: str(it.source), sourceType: str(it.sourceType) ?: 'CLOUD_STORAGE', fileType: str(it.fileType)] },\n                             files.collect { str(it.name) }.join(', ')))\nelse if (!(str(r.paper) == 'ours' || type == 'Advice' || (type in ['NDA', 'Drafting', 'Termination'] && str(r.paper) != 'theirs')) && type)\n    request << field('files', 'Documents', [], '')\n// a file the chat holds until the person says whether it is a new version or another document\nList heldNames = asList(r.heldFiles).collect { str(asMap(it).name) }.findAll { it }\nif (heldNames) request << field('heldFiles', 'Received, not added yet', heldNames, heldNames.join(', '))\nList sections = [[id: 'request', title: 'Request', rows: request]]\nif (type && type != 'Advice') {\n    // the name shown is the legal name when a lookup found one, so that is the one an edit changes\n    List rows = [field('counterpartyName', 'Name', cpName ?: null, cpName, mark('counterparty'))]\n    if (str(cp.kind)) rows << field('companyType', 'Company type', cp.kind, str(cp.kind), mark('counterparty'))\n    if (str(cp.number)) rows << field('companyNumber', 'Company no.', cp.number, str(cp.number).replaceAll(/^(?i)(company no\\.|file no\\.|licence no\\.|nipc)\\s*/, ''), mark('counterparty'))\n    if (str(cp.address)) rows << field('registeredOffice', 'Registered office', cp.address, str(cp.address), mark('counterparty'))\n    Map ct = asMap(r.contact)\n    if (str(ct.name)) rows << field('contact', 'Contact', ct, [str(ct.name), str(ct.role)].findAll { it }.join(', '), mark('contact'))\n    sections << [id: 'counterparty', title: 'Counterparty', rows: rows]\n}\nif (dealName || (cpName && type && type != 'Advice' && r.noDeal != true)) {\n    List rows = [field('dealName', 'Deal', dealName ?: null, dealName, mark('deal'))]\n    if (deal.value != null && str(deal.value)) rows << field('dealValue', 'Value', [value: num(deal.value), currency: str(deal.currency)],\n        ((str(deal.currency) ? str(deal.currency) + ' ' : '') + String.format(Locale.ENGLISH, '%,.0f', num(deal.value))), mark('deal'))\n    if (str(deal.stage)) rows << field('dealStage', 'Stage', deal.stage, str(deal.stage), mark('deal'))\n    if (deal.expectedClose != null) rows << field('expectedClose', 'Expected close', iso(deal.expectedClose), day(deal.expectedClose), mark('deal'))\n    if (str(deal.ownerName)) rows << field('dealOwner', 'Owner', deal.ownerName, str(deal.ownerName), mark('deal'))\n    sections << [id: 'deal', title: 'Deal', rows: rows]\n}\n// the chosen template's blanks, so each answer stored for the first draft shows as it is given; a blank the request\n// fills shows that value, and one already on the card (the counterparty, the purpose, a looked-up address) is left out\nif (str(r.paper) != 'theirs') {\n    // one section per template, named after it when there are several; a blank two templates share is shown once\n    List tplKeys = asList(r.templateIds).collect { str(it) }.findAll { it }\n    List allTpls = asList(binding.hasVariable('templates') ? templates : null).collect { entity(it) }\n    Map given = asMap(r.fields)\n    def at = { String path -> Object v = r; path.split(/\\./).each { p -> v = asMap(v)[p] }; str(v) }\n    Set shown = [] as Set\n    tplKeys.each { String tplKey ->\n        Map tpl = allTpls.find { str(it.key) == tplKey } ?: [:]\n        List rows = asList(tpl.fieldList).collect { asMap(it) }.findAll { str(it.key) && !shown.contains(str(it.key)) }.findAll { f ->\n            String from = str(f.from)\n            !(from in ['counterpartyName', 'purpose']) && !(from == 'counterparty.address' && str(cp.address)) }.collect { f ->\n            shown << str(f.key)\n            String v = str(given[str(f.key)]) ?: (str(f.from) ? at(str(f.from)) : '')\n            field('doc_' + str(f.key), str(f.label) ?: str(f.key), v ?: null, v) }\n        if (rows) sections << (tplKeys.size() > 1 ? [id: 'document_' + tplKey, title: str(tpl.title) ?: 'Document', rows: rows]\n                                                  : [id: 'document', title: 'Document', rows: rows])\n    }\n}\n// who asked: the first word of their name, or of their email's user part\nString sub = str(asMap(r.submitter).name)\nString first = sub.contains('@') ? sub.split('@')[0].split(/[._-]/)[0].capitalize() : (sub.split(/\\s+/)[0] ?: 'Someone')\nString due = day(r.neededBy)\nString purpose = str(r.purpose)\nString summary = type ? (first + ' needs ' + (WHAT[type] ?: 'help') + (cpName ? ' with ' + cpName : '') + (purpose ? ', for ' + purpose.substring(0, 1).toLowerCase() + purpose.substring(1) : '')\n                        + (dealName ? ', as part of the ' + dealName + (dealName.toLowerCase() ==~ /(.*\\s)?deal/ ? '' : ' deal') : '') + (due ? ', by ' + due : '') + '.') : ''\nboolean needDoc = draft && (type in ['Contract review', 'Privacy'] || str(r.paper) == 'theirs') && !files\nString number = str(r.number)\nString handling = str(r.handling)\nMap status = draft ? [kind: 'draft', text: 'Draft · not sent to legal yet']\n    : str(r.status) == 'done' ? [kind: 'done', text: number + ' · done']\n    : handling == 'ai' ? [kind: 'clavia', text: 'Submitted as ' + number + ' · Clavia is finishing it']\n    : [kind: 'submitted', text: 'Submitted as ' + number + ' · with legal']\n// the rows the person who started it may change on the card while it is a draft (LB-425): how each one is edited and the\n// Update Draft field it is sent as. Rows found in the register, on the web or in Salesforce are not edited by hand: a new\n// counterparty name replaces them\nMap EDIT = [type: [field: 'type', input: 'choice', options: TYPES.collect { [value: it, label: it] }],\n            neededBy: [field: 'neededBy', input: 'date'],\n            urgent: [field: 'urgent', input: 'choice', options: [[value: false, label: 'Normal'], [value: true, label: 'Urgent']]],\n            ndaKind: [field: 'ndaKind', input: 'choice', options: KIND.collect { k, v -> [value: k, label: v] }],\n            purpose: [field: 'purpose', input: 'text'],\n            paper: [field: 'paper', input: 'choice', options: [[value: 'ours', label: 'Our template'], [value: 'theirs', label: (cpName ?: 'Their') + '’s paper']]],\n            counterpartyName: [field: 'counterparty.name', input: 'text']]\nif (draft) sections.each { Map s -> asList(s.rows).each { Map row -> Map e = EDIT[str(row.key)]; if (e) row.edit = e } }\nMap view = [schemaVersion: 1, requestId: r.id, state: !type ? 'empty' : draft ? 'draft' : 'submitted', status: status,\n            title: str(r.title) ?: 'New request', summary: summary, sections: type ? sections : [],\n            need: needDoc ? [kind: 'attach', title: 'Attach ' + (cpName ? cpName + '’s' : 'their') + ' draft',\n                             text: 'Attach it in the chat. It is the one thing legal needs before you can submit; everything else is optional.'] : null,\n            missing: asList(r.missing).collect { str(it) }, ready: r.ready == true,\n            submit: draft ? [label: 'Submit Request', enabled: r.ready == true && !needDoc, platformAutomation: 'LEGAL_INTAKE_CREATE_REQUEST', params: [requestId: r.id]]\n                          : [label: 'Open ' + number, enabled: true, open: [requestId: r.id, number: number]],\n            empty: !type ? [title: 'Your request takes shape here', text: 'As you talk, the details fill in: who it is with, the deal, the dates, and what legal still needs.'] : null]\nreturn [ok: true, error: '', view: view, title: view.title, chat: chat ?: 'none', hasChat: chat != '', artifactId: str(r.artifactId),\n        hasArtifact: str(r.artifactId) != '', state: view.state]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        caseId: t.caseId,
        request: storage2,
        settings: storage.objects[0].properties,
        templates: storage3.objects.map((v) => v),
        uid: RUN.userId,
        teams: USER.userGroups.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(groovy.result.ok, "true"),
    )) {
      // Storage
      op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
        recordId: t.requestId,
        writeThroughSessionVariables: false,
        object_type: "legal_request",
        skipIfBlank: false,
        skipPermissionCheck: false,
        updateFields: [
          {
            actionType: "SET",
            fieldName: "properties.view",
            setValue: groovy.result.view,
          },
        ],
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(groovy.result.hasChat, "true"),
      )) {
        // Storage
        const storage4 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("id", groovy.result.chat),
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
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(groovy.result.hasArtifact, "true"),
        )) {
        } else {
          // Groovy
          const groovy2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              additionalProperties: false,
              properties: {
                artifact: {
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
                agent: {
                  type: "string",
                },
                chat: {
                  type: "string",
                },
                title: {
                  type: "string",
                },
              },
              required: [],
              type: "object",
            },
            code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nString t = str(binding.hasVariable('title') ? title : null) ?: 'New request'\nreturn [artifact: [artifactType: 'INTAKE', artifactName: t, artifactLcName: t.toLowerCase(), caseId: str(binding.hasVariable('chat') ? chat : null),\n                   agentId: str(binding.hasVariable('agent') ? agent : null), pageInputs: [:], versionDetails: [], routineId: '']]",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              agent: storage4.objects[0].properties.currentAIAgentId,
              chat: groovy.result.chat,
              title: groovy.result.title,
            },
          }, { disableLogging: false });
          // Storage
          storage5 = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
            useRawPayload: true,
            rawPayload: groovy2.result.artifact,
            writeThroughSessionVariables: false,
            inlineRefresh: false,
            object_type: "e_artifact_detail",
            skipIfBlank: false,
            useUuid: false,
            batching: false,
          }, { disableLogging: false });
          // Storage
          op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
            recordId: t.requestId,
            writeThroughSessionVariables: false,
            object_type: "legal_request",
            skipIfBlank: false,
            skipPermissionCheck: false,
            updateFields: [
              {
                actionType: "SET",
                fieldName: "properties.artifactId",
                setValue: storage5.id,
              },
            ],
            skipSchemaValidation: true,
            unsetIfNull: false,
          }, { disableLogging: false });
        }
        // Groovy
        const groovy3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              artifactId: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              had: {
                type: "string",
              },
              made: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nString a = str(binding.hasVariable('had') ? had : null)\nString b = str(binding.hasVariable('made') ? made : null)\nreturn [artifactId: a ?: b]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            had: groovy.result.artifactId,
            made: storage5.id,
          },
        }, { disableLogging: false });
        // Storage
        const storage6 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
          object_type: "legal_request",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          id: t.requestId,
          readThroughSessionVariables: false,
        }, { disableLogging: false });
        // Storage
        const storage7 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
          object_type: "e_artifact_detail",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          id: groovy3.result.artifactId,
          readThroughSessionVariables: false,
        }, { disableLogging: false });
        // Groovy
        const groovy4 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              pageInputs: {
                additionalProperties: true,
                type: "object",
              },
              post: {
                type: "boolean",
              },
              previewDetails: {
                additionalProperties: true,
                type: "object",
              },
              title: {
                type: "string",
              },
              updates: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              versionDetails: {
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
              artifact: {
                additionalProperties: true,
                type: "object",
              },
              byForm: {
                type: "boolean",
              },
              push: {
                type: "boolean",
              },
              request: {
                additionalProperties: true,
                type: "object",
              },
            },
            required: [],
            type: "object",
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\n// the canvas artifact points at the request row by id and version, as a playbook's points at its e_playbook row; an agent\n// change adds a version to the canvas history, a change typed on the card re-stamps the last one (Playbook | Save does\n// the same)\ndef entity = { Object o -> Map m = asMap(o); [id: str(m.id), version: num(m.version)] + asMap(m.properties) }\nMap req = entity(binding.hasVariable('request') ? request : null)\nMap art = entity(binding.hasVariable('artifact') ? artifact : null)\nboolean byForm = str(binding.hasVariable('byForm') ? byForm : null) == 'true'\nboolean push = str(binding.hasVariable('push') ? push : null) == 'true'\nString title = str(req.title) ?: 'New request'\nint artNext = ((art.version ?: 0) as int) + 1\nList hist = asList(art.versionDetails).collect { asMap(it) }\nif (byForm && hist) hist[-1] = [entityVersion: artNext] else hist << [entityVersion: artNext]\nMap pi = [type: 'ENTITY', canvasType: 'intake_viewer', fileType: 'INTAKE', title: title, artifactId: art.id, currentVersion: artNext,\n          status: str(asMap(req.view).state), data: [entityType: 'legal_request', entityId: req.id, entityVersion: (req.version ?: 0) as int]]\nMap card = [type: 'e_interface', display: 'inline', props: [interfaceId: 'ppt-interface', interfacePageId: 'e_6a3e9024d5b5470382997e5b', interfacePageSlug: 'homepage'] + [pageInputs: pi]]\n// one card per request: the first change the agent makes posts it; every later one only tells the open card to re-read\nreturn [pageInputs: pi, versionDetails: hist, title: title, post: push && !str(art.messageId),\n        updates: [[actionType: 'SET', fieldName: 'properties.pageInputs', setValue: pi], [actionType: 'SET', fieldName: 'properties.versionDetails', setValue: hist],\n                  [actionType: 'SET', fieldName: 'properties.artifactName', setValue: title], [actionType: 'SET', fieldName: 'properties.artifactLcName', setValue: title.toLowerCase()]],\n        previewDetails: [canvas: [type: 'intake_viewer', props: [fileName: title, pageInputs: pi]], thumbnail: card]]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            artifact: storage7,
            byForm: t.byForm,
            push: t.push,
            request: storage6,
          },
        }, { disableLogging: false });
        // Storage
        op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
          recordId: groovy3.result.artifactId,
          writeThroughSessionVariables: false,
          object_type: "e_artifact_detail",
          skipIfBlank: false,
          skipPermissionCheck: false,
          updateFields: groovy4.result.updates.map((v) => ({
            actionType: v.actionType,
            fieldName: v.fieldName,
            setValue: v.setValue,
          })),
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(groovy4.result.post, "true"),
        )) {
          // Condition
          if (and(
            exists(storage4.objects[0].properties.currentAIAgentId),
          )) {
            // Callable
            const callable = op("callables", "callables_call_automation", {
              automationId: "689aed17aebbc06353598193",
              runtimeConnections: {},
              synchronous: true,
              parameters: {
                caseId: groovy.result.chat,
                previewDetails: groovy4.result.previewDetails,
              },
              version: "-1",
              executeOnSameVM: false,
            }, { onError: "CONTINUE", disableLogging: false });
            // Storage
            op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
              recordId: groovy3.result.artifactId,
              writeThroughSessionVariables: false,
              object_type: "e_artifact_detail",
              skipIfBlank: false,
              skipPermissionCheck: false,
              updateFields: [
                {
                  actionType: "SET",
                  fieldName: "properties.messageId",
                  setValue: callable.messageId,
                },
              ],
              skipSchemaValidation: true,
              unsetIfNull: false,
            }, { disableLogging: false });
          }
        }
        // Utility
        op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
          input: {
            additionalProperties: false,
            properties: {
              artifactId: {
                type: "string",
              },
              currentVersion: {
                type: "integer",
              },
              entityVersion: {
                type: "integer",
              },
              requestId: {
                type: "string",
              },
              state: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          topicName: `intake_changed_${groovy3.result.artifactId}`,
          parameters: {
            artifactId: groovy3.result.artifactId,
            currentVersion: groovy4.result.pageInputs.currentVersion,
            entityVersion: groovy4.result.pageInputs.data.entityVersion,
            requestId: t.requestId,
            state: groovy.result.state,
          },
        }, { onError: "CONTINUE", disableLogging: false });
        // with its own application id, so the card beside its Submit with AI chat re-reads too
        op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
          input: {
            additionalProperties: false,
            properties: {
              artifactId: {
                type: "string",
              },
              currentVersion: {
                type: "integer",
              },
              entityVersion: {
                type: "integer",
              },
              requestId: {
                type: "string",
              },
              state: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          topicName: `intake_changed_${groovy3.result.artifactId}`,
          applicationId: `=IF(ISBLANK(${storage.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storage.objects[0].properties.legalAccess.applicationId})`,
          parameters: {
            artifactId: groovy3.result.artifactId,
            currentVersion: groovy4.result.pageInputs.currentVersion,
            entityVersion: groovy4.result.pageInputs.data.entityVersion,
            requestId: t.requestId,
            state: groovy.result.state,
          },
        }, { onError: "CONTINUE", disableLogging: false });
        // Callable
        return {
          artifactId: groovy3.result.artifactId,
          error: "",
          ok: true,
          pageInputs: groovy4.result.pageInputs,
          view: groovy.result.view,
        };
      } else {
        // Callable
        return {
          artifactId: "",
          error: "",
          ok: true,
          pageInputs: {},
          view: groovy.result.view,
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
