import { automation, callable, op, RUN, TRIGGER, USER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "Legal Email | What Changed",
    description: "The 'What changed, for them' panel of Email with Outlook: for each ticked document version, what changed since the version this request last sent of it (else the version before), in our voice. Written by the model once, kept on the version (versions[n].whatChanged, by the version it was compared with) and read back after that.",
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
          blocks: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          error: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          status: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          attachments: {
            description: "[{docId, version}]: the ticked documents and their versions",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Ticked",
            type: "array",
          },
          requestId: {
            title: "Request",
            type: "string",
          },
        },
        required: [
          "requestId",
          "attachments",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    let callables;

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
    });
    // Who may read it (a failed read counts as nobody)
    const whoMayReadIt = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.requestId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the caller's roles (a failed read counts as not a legal admin)
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${storage.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storage.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the model Clavia runs on (the published clavia_agent)
    const readTheModelClavia = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", "clavia_agent"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "ai_agent",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "properties.topicExecutionSettings.topicExecutionModel",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fetchDeployedEntity: true,
    }, { onError: "CONTINUE", disableLogging: false });
    // Storage
    const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_requestId", t.requestId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 200,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    });
    // Storage
    const storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_requestId", t.requestId),
        eq("properties_status", "sent"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_email",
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
    // Code
    const code = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          any: {
            type: "boolean",
          },
          items: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          refused: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          documents: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
          sent: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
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
          request: {
            additionalProperties: true,
            type: "object",
          },
          userId: {
            type: "string",
          },
          legalAccess: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// who may read the request (legal-request.r.who-may-read-a-request): the Legal team, an Admin, the person who asked or the\n// deal team; the editor timer and the automations named below pass as before\nMap laR = asMap(binding.hasVariable('legalAccess') ? legalAccess : null)\nString teamR = str(laR.legalTeamId) ?: '6ae6e719bb03e47586493e1c'\nString adminR = str(laR.teamAdminRoleId) ?: '6ae6e7c19bb47a32e2e9219a'\nString meR = str(binding.hasVariable('userId') ? userId : null)\nMap rqR = asMap(asMap(binding.hasVariable('request') ? request : null).properties)\nboolean readsR = meR == '' || meR == '-1' || meR.toLowerCase() == 'null' || [].contains(str(binding.hasVariable('parent') ? parent : null)) ||\n    asList(binding.hasVariable('teams') ? teams : null).collect { str(it) }.contains(teamR) ||\n    asList(binding.hasVariable('roles') ? roles : null).collect { str(it) }.contains(adminR) ||\n    str(asMap(rqR.submitter).userId) == meR || asList(rqR.dealTeam).any { str(asMap(it).userId) == meR }\nif (!readsR) return [any: false, items: [], refused: 'That request was not found.']\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    try { return Double.parseDouble(v.toString().replaceAll(/[^0-9.]/, '')) } catch (Exception e) { return null } }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef tabBlocks = { Object body -> List tabs = asList(asMap(asMap(body).doc).tabs); tabs ? asList(asMap(tabs[0]).blocks) : [] }\n// a version's words, as Legal Document | Compare and Export read them (LB-561): a version with its own editable doc\n// (versions[n].artifactId) is that doc as it stands now, edits included. A version stored before keeps the rule on the doc\n// the versions stored before share: the one the last of them keeps as its own handle, else the row's; the newest with words\n// there is that doc as it is now, an older one its snapshot (its typed words, LB-590, else as it was named).\n// The version asked for is its number (an email's attachment names versions by n), found by n\ndef pickVersion = { Map d, Object nRaw ->\n    List vs = asList(d.versions).collect { asMap(it) }\n    int latest = vs.size()\n    int want = num(nRaw) != null ? (num(nRaw) as int) : latest\n    int n = vs.findIndexOf { ((num(it.n) ?: 0) as int) == want } + 1\n    if (n < 1 && want >= 1 && want <= latest && num(vs[want - 1].n) == null) n = want\n    if (n < 1) return [ok: false]\n    Map v = vs[n - 1]\n    // RQ-1542: the newest version whose naming was refused is the doc as it is now\n    def unnamedAt = { int k -> Map w = asMap(vs[k - 1]); k == latest && num(w.docVersion) == null && !str(w.text) && !asList(w.redline) && w.pdf != true && !str(w.signedCopy) }\n    String ownAid = str(v.artifactId)\n    // a later version's own doc is the shared older doc only when it is the handle Add gave the last version stored before\n    Map laterOwn = ((n..<latest).collect { int k -> asMap(vs[k]) }.find { str(it.artifactId) }) ?: [:]\n    String oldAid = laterOwn ? ((num(laterOwn.docVersion) != null && num(v.docVersion) != null && num(laterOwn.docVersion) > num(v.docVersion)) ? str(laterOwn.artifactId) : '') : str(d.artifactId)\n    boolean text = ownAid ? true : ((num(v.docVersion) != null || unnamedAt(n)) && oldAid as boolean)\n    boolean newestText = ownAid ? true : (text && !(n < latest && ((n..<latest).any { int k -> num(asMap(vs[k]).docVersion) != null || unnamedAt(k + 1) || str(asMap(vs[k]).artifactId) })))\n    Object typedAt = num(asMap(v.edits).docVersion)\n    String path = !text ? '' : ownAid ? ('/api/doc/' + ownAid) : ('/api/doc/' + oldAid + (newestText ? '' : ('/snapshot?entityVersion=' + ((typedAt != null ? typedAt : num(v.docVersion)) as long))))\n    [ok: true, n: n, isText: text, path: path]\n}\n\n// the live doc reads What Changed needs: each ticked version and the version it is compared with, when it keeps no text\nMap p = asMap(binding.hasVariable('params') ? params : null)\nList docs = asList(binding.hasVariable('documents') ? documents : null).collect { row(it) }.findAll { it.removed != true }\nList sent = asList(binding.hasVariable('sent') ? sent : null).collect { row(it) }.findAll { str(it.status) == 'sent' }\nSet paths = [] as LinkedHashSet\nasList(p.attachments).collect { asMap(it) }.findAll { str(it.docId) }.each { Map a ->\n    Map d = docs.find { it.id == str(a.docId) }\n    if (!d) return\n    List vs = asList(d.versions).collect { asMap(it) }\n    int n = (num(a.version) ?: 0) as int\n    Integer got = sent.findAll { asList(it.attachments).any { str(asMap(it).docId) == d.id } }\n                      .sort { -((num(it.sentAt) ?: 0) as long) }\n                      .collect { Map e -> num(asList(e.attachments).collect { asMap(it) }.find { str(it.docId) == d.id }?.version) }.find { it != null } as Integer\n    Integer base = got != null ? got : (n > 1 ? n - 1 : null)\n    if (base == null || base == n) return\n    [n, base].each { int k ->\n        Map vk = vs.find { ((num(it.n) ?: 0) as int) == k }\n        if (vk && !str(vk.text)) { Map pk = pickVersion(d, k); if (pk.ok && pk.isText) paths << pk.path }\n    }\n}\nreturn [any: !paths.isEmpty(), items: paths.collect { [method: 'GET', path: it, body: [:]] }]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        documents: storage2.objects,
        params: t,
        sent: storage3.objects,
        teams: USER.userGroups.map((v) => v),
        roles: readTheCallerS.userRoles.map((v) => v),
        request: whoMayReadIt,
        userId: RUN.userId,
        legalAccess: storage.objects[0].properties.legalAccess,
      },
    });
    // Condition
    if (and(
      eq(code.result.any, "true"),
    )) {
      // Callables
      callables = op("callables", "callables_call_automation_batch", {
        automationId: `=IF(ISBLANK(${storage.objects[0].properties.automationIds.doc_api}), "6adf4d01dc9159704c386e3d", ${storage.objects[0].properties.automationIds.doc_api})`,
        runtimeConnections: {},
        synchronous: true,
        triggerWorkflowWithRuntimeType: "DEFAULT",
        distributeWorkflowLoad: false,
        parametersList: code.result.items.map((v) => ({
          body: v.body,
          method: v.method,
          path: v.path,
        })),
        version: "-1",
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          aiInput: {
            type: "string",
          },
          askAi: {
            type: "boolean",
          },
          blocks: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          error: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          documents: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
          paths: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          reads: {
            additionalProperties: true,
            type: "object",
          },
          sent: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          refused: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\n\ndef tabBlocks = { Object body -> List tabs = asList(asMap(asMap(body).doc).tabs); tabs ? asList(asMap(tabs[0]).blocks) : [] }\n// a version's words, as Legal Document | Compare and Export read them (LB-561): a version with its own editable doc\n// (versions[n].artifactId) is that doc as it stands now, edits included. A version stored before keeps the rule on the doc\n// the versions stored before share: the one the last of them keeps as its own handle, else the row's; the newest with words\n// there is that doc as it is now, an older one its snapshot (its typed words, LB-590, else as it was named).\n// The version asked for is its number (an email's attachment names versions by n), found by n\ndef pickVersion = { Map d, Object nRaw ->\n    List vs = asList(d.versions).collect { asMap(it) }\n    int latest = vs.size()\n    int want = num(nRaw) != null ? (num(nRaw) as int) : latest\n    int n = vs.findIndexOf { ((num(it.n) ?: 0) as int) == want } + 1\n    if (n < 1 && want >= 1 && want <= latest && num(vs[want - 1].n) == null) n = want\n    if (n < 1) return [ok: false]\n    Map v = vs[n - 1]\n    // RQ-1542: the newest version whose naming was refused is the doc as it is now\n    def unnamedAt = { int k -> Map w = asMap(vs[k - 1]); k == latest && num(w.docVersion) == null && !str(w.text) && !asList(w.redline) && w.pdf != true && !str(w.signedCopy) }\n    String ownAid = str(v.artifactId)\n    // a later version's own doc is the shared older doc only when it is the handle Add gave the last version stored before\n    Map laterOwn = ((n..<latest).collect { int k -> asMap(vs[k]) }.find { str(it.artifactId) }) ?: [:]\n    String oldAid = laterOwn ? ((num(laterOwn.docVersion) != null && num(v.docVersion) != null && num(laterOwn.docVersion) > num(v.docVersion)) ? str(laterOwn.artifactId) : '') : str(d.artifactId)\n    boolean text = ownAid ? true : ((num(v.docVersion) != null || unnamedAt(n)) && oldAid as boolean)\n    boolean newestText = ownAid ? true : (text && !(n < latest && ((n..<latest).any { int k -> num(asMap(vs[k]).docVersion) != null || unnamedAt(k + 1) || str(asMap(vs[k]).artifactId) })))\n    Object typedAt = num(asMap(v.edits).docVersion)\n    String path = !text ? '' : ownAid ? ('/api/doc/' + ownAid) : ('/api/doc/' + oldAid + (newestText ? '' : ('/snapshot?entityVersion=' + ((typedAt != null ? typedAt : num(v.docVersion)) as long))))\n    [ok: true, n: n, isText: text, path: path]\n}\n// the live doc's words as paragraphs, as the version reads with its tracked changes made\ndef plainOf = { String md -> (md ?: '').split(/\\n\\s*\\n/).collect { String b ->\n    String s = b.replaceAll(/(?s)<del\\b[^>]*>.*?<\\/del>/, '').replaceAll(/<br\\s*\\/?>/, ' ').replaceAll(/<[^>]+>/, '').replaceAll(/\\\\([\\\\`*_{}\\[\\]()#+\\-.!>|~])/, '$1')\n    s.replaceAll(/\\*\\*|__/, '').replaceAll(/(?m)^#{1,6}\\s+/, '').replaceAll(/(?m)^\\|?\\s*:?-{2,}[-|: ]*$/, '').replaceAll(/[ \\t]+/, ' ').replaceAll(/ ([.,;:!?)])/, '$1').trim()\n}.findAll { it }.join('\\n') }\nList readsOut = asList(asMap(binding.hasVariable('reads') ? reads : null).result).collect { asMap(it) }\nList readPaths = asList(binding.hasVariable('paths') ? paths : null).collect { str(asMap(it).path) }\nMap mdOf = [:]\nreadPaths.eachWithIndex { String pth, int k -> Map r = k < readsOut.size() ? readsOut[k] : [:]\n    if (r.ok == true) mdOf[pth] = tabBlocks(r.body).collect { str(asMap(it).content) }.findAll { it }.join('\\n\\n') }\ndef textOf = { Map d, Map vv, int k -> String t = str(vv.text); if (t) return t\n    Map pk = pickVersion(d, k); pk.ok && pk.isText ? plainOf(str(mdOf[pk.path])) : '' }\n// the words a summary was made from, as a 64-bit FNV-1a\ndef wordsHash = { String s -> long h = -3750763034362895579L; for (int i = 0; i < s.length(); i++) { h ^= (long) s.charAt(i); h *= 1099511628211L }; Long.toHexString(h) }\ndef titleOf = { Map d -> (str(d.title) ?: 'Document').replaceAll(/(?i)\\.docx?$/, '') }\ndef approvedOf = { Map v -> str(asMap(v.approval).state) == 'approved' }\ndef versionsOf = { Map d -> asList(d.versions).collect { asMap(it) } }\n\n// what changed in each ticked version, for the other side: compared with the version this request last sent of that\n// document, else the version before. A summary made once is kept on the version (whatChanged, by the version it was\n// compared with) and read back; only the ones never made go to the model\nMap p = asMap(binding.hasVariable('params') ? params : null)\nif (str(binding.hasVariable('refused') ? refused : null)) return [ok: false, error: str(refused), blocks: [], askAi: false, aiInput: '[]']\nList docs = asList(binding.hasVariable('documents') ? documents : null).collect { row(it) }.findAll { it.removed != true }\nList sent = asList(binding.hasVariable('sent') ? sent : null).collect { row(it) }.findAll { str(it.status) == 'sent' }\nList asked = asList(p.attachments).collect { asMap(it) }.findAll { str(it.docId) }\nif (!asked) return [ok: false, error: 'Tick at least one document.', blocks: [], askAi: false, aiInput: '[]']\ndef paras = { Object t -> str(t).split(/\\n+/).collect { it.trim() }.findAll { it } }\nList blocks = []\nfor (Map a : asked) {\n    Map d = docs.find { it.id == str(a.docId) }\n    int n = (num(a.version) ?: 0) as int\n    if (!d) return [ok: false, error: 'That document is not on this request.', blocks: [], askAi: false, aiInput: '[]']\n    List vs = versionsOf(d)\n    Map v = vs.find { ((num(it.n) ?: 0) as int) == n }\n    if (!v) return [ok: false, error: titleOf(d) + ' has no version ' + n + '.', blocks: [], askAi: false, aiInput: '[]']\n    Integer got = sent.findAll { asList(it.attachments).any { str(asMap(it).docId) == d.id } }\n                      .sort { -((num(it.sentAt) ?: 0) as long) }\n                      .collect { Map e -> num(asList(e.attachments).collect { asMap(it) }.find { str(it.docId) == d.id }?.version) }.find { it != null } as Integer\n    Integer base = got != null ? got : (n > 1 ? n - 1 : null)\n    Map b = [docId: d.id, version: n, heading: titleOf(d) + ' v' + n, since: base, sinceIsSent: got != null, bullets: [], from: 'none', added: [], removed: []]\n    if (base != null && base != n) {\n        Map kept = asMap(asMap(v.whatChanged)[String.valueOf(base)])\n        List now = paras(textOf(d, v, n)), was = paras(textOf(d, asMap(vs.find { ((num(it.n) ?: 0) as int) == base }), base as int))\n        // LB-561: either version can be edited after its summary is made, so a summary is kept for the words it was made from\n        // only; one made before it carried them is made again, unless neither version's words can be read now\n        String hash = (now || was) ? wordsHash(now.join('\\n') + '\\u0000' + was.join('\\n')) : ''\n        if (asList(kept.bullets) && (!hash || str(kept.hash) == hash)) { b.bullets = asList(kept.bullets); b.from = 'stored'; b.at = num(kept.at) }\n        else {\n            b.hash = hash\n            Set ws = was as Set, ns = now as Set\n            b.added = now.findAll { !ws.contains(it) }.take(40).collect { it.take(600) }\n            b.removed = was.findAll { !ns.contains(it) }.take(40).collect { it.take(600) }\n            if (!now && !was) b.from = 'failed'\n            else if (!b.added && !b.removed) { b.bullets = ['no change since v' + base + (got != null ? ', the version they last received' : '')]; b.from = 'same' }\n            else b.from = 'model'\n        }\n    } else if (base == n) { b.bullets = ['no change since v' + base + ', the version they last received']; b.from = 'same' }\n    blocks << b\n}\nList toAsk = blocks.findAll { it.from == 'model' }\nreturn [ok: true, error: '', blocks: blocks, askAi: toAsk.size() > 0,\n        aiInput: groovy.json.JsonOutput.toJson(toAsk.collect { [docId: it.docId, document: it.heading, since: 'v' + it.since, added: it.added, removed: it.removed] })]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        documents: storage2.objects,
        params: t,
        paths: code.result.items.map((v) => v),
        reads: callables,
        sent: storage3.objects,
        refused: code.result.refused,
      },
    });
    // Condition
    if (and(
      eq(groovy.result.ok, "true"),
    )) {
      // Condition
      if (and(
        eq(groovy.result.askAi, "true"),
      )) {
        // Variable by UnifyApps
        const variableByUnifyapps = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
          createList: {
            items: {
              text: groovy.result.aiInput,
              type: "text",
            },
            "ua:type": "mappedArray",
          },
          "ua:title": "content",
          "ua:list_type": "OBJECT",
        });
        // Callable
        const callable = op("callables", "callables_call_automation", {
          automationId: "66ac70650f725f5b425d12d8",
          runtimeConnections: {},
          synchronous: true,
          parameters: {
            logProbs: false,
            maxTokens: 8000,
            message: {
              items: {
                content: variableByUnifyapps.items.map((v) => v),
                role: "user",
              },
              "ua:type": "mappedArray",
            },
            modelId: `=IF(ISBLANK(${storage.objects[0].properties.summaryModelId}), ${readTheModelClavia.objects[0].properties.topicExecutionSettings.topicExecutionModel}, ${storage.objects[0].properties.summaryModelId})`,
            parentExecutionId: RUN.executionId,
            parentType: "Legal Email | What Changed",
            parentWorkflowId: RUN.workflowId,
            responseFormat: {
              type: "text",
            },
            systemPrompt: "You write, from the legal team's side, what changed in each contract since the version the other side last received, for the email that sends it to them. For each document give 2 to 6 bullets, one sentence each, in our voice. Name the clause or section when the text shows it (its number and heading) and say plainly what changed: the old wording or figure and the new one, for example \"Clause 5.1 (Fees): payment is now due within 45 days instead of 30.\", \"We have added clause 9.4, capping each party's liability at the fees paid in the last 12 months.\", \"We accept your change to the confidentiality period (now three years).\" or \"We have kept our wording on governing law.\" Use only the added and removed paragraphs given; never invent terms, numbers, dates or names; no legal advice; no greeting. Answer with JSON only, exactly {\"blocks\":[{\"docId\":\"<docId>\",\"bullets\":[\"...\"]}]}, one block per document, in the order given.",
          },
          version: "-1",
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Groovy
        const groovy2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              blocks: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              saves: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              status: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              llm: {
                additionalProperties: true,
                type: "object",
              },
              model: {
                type: "string",
              },
              plan: {
                additionalProperties: true,
                type: "object",
              },
            },
            required: [],
            type: "object",
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\n// the model's bullets into their blocks, and the ones to keep on their versions\nMap pl = asMap(binding.hasVariable('plan') ? plan : null)\nMap llm = asMap(binding.hasVariable('llm') ? llm : null)\nString model = str(binding.hasVariable('model') ? model : null)\nString raw = str(llm.llmResponse)\nMap parsed = [:]\ntry { int a = raw.indexOf('{'), b = raw.lastIndexOf('}'); if (a >= 0 && b > a) parsed = asMap(new groovy.json.JsonSlurper().parseText(raw.substring(a, b + 1))) } catch (Exception e) { parsed = [:] }\nMap got = asList(parsed.blocks).collect { asMap(it) }.collectEntries { [(str(it.docId)): asList(it.bullets).collect { str(it) }.findAll { it }.take(5)] }\nlong now = nowMs()\nList saves = []\nList blocks = asList(pl.blocks).collect { Map b0 -> Map b = [:] + b0\n    if (b.from == 'model') {\n        List bs = got[str(b.docId)] ?: []\n        if (bs) { b.bullets = bs; b.at = now; saves << [docId: b.docId, version: b.version, since: b.since, bullets: bs, at: now, model: model, hash: str(b.hash)] }\n        else b.from = 'failed'\n    }\n    b.remove('added'); b.remove('removed'); b.remove('hash'); b }\nboolean failed = blocks.any { it.from == 'failed' }\nreturn [blocks: blocks, saves: saves, status: failed ? 'failed' : 'ready']",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            llm: callable,
            model: `=IF(ISBLANK(${storage.objects[0].properties.summaryModelId}), ${readTheModelClavia.objects[0].properties.topicExecutionSettings.topicExecutionModel}, ${storage.objects[0].properties.summaryModelId})`,
            plan: groovy.result,
          },
        });
        // Loop
        for (const loop of each(groovy2.result.saves, {
          repeatMode: "SINGLE",
          captureIterations: false,
        })) {
          // Storage
          const storage4 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
            object_type: "legal_document",
            includeRoleMappings: false,
            includeCurrentUserPermissions: false,
            translationsOption: "DEFAULT",
            id: loop.docId,
            readThroughSessionVariables: false,
          });
          // Groovy
          const groovy3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              additionalProperties: false,
              properties: {
                ok: {
                  type: "boolean",
                },
                updates: {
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
                document: {
                  additionalProperties: true,
                  type: "object",
                },
                save: {
                  additionalProperties: true,
                  type: "object",
                },
              },
              required: [],
              type: "object",
            },
            code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\n\n// kept on the version, by the version it was compared with; the document is read again just before, so nothing written to\n// it meanwhile is lost\nMap d = row(binding.hasVariable('document') ? document : null)\nMap s = asMap(binding.hasVariable('save') ? save : null)\nList vs = asList(d.versions).collect { [:] + asMap(it) }\nint n = (num(s.version) ?: 0) as int\n// the version by its number, as the email names it; with the words it was made from (LB-561)\nint i = vs.findIndexOf { ((num(it.n) ?: 0) as int) == n }\nif (i < 0 && n >= 1 && n <= vs.size() && num(vs[n - 1].n) == null) i = n - 1\nif (!d.id || i < 0) return [ok: false, updates: []]\nMap wc = [:] + asMap(vs[i].whatChanged)\nwc[String.valueOf(num(s.since) as int)] = [bullets: asList(s.bullets), at: num(s.at), model: str(s.model), hash: str(s.hash)]\nvs[i].whatChanged = wc\nreturn [ok: true, updates: [[actionType: 'SET', fieldName: 'properties.versions', setValue: vs]]]",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              document: storage4,
              save: loop,
            },
          });
          // Storage
          op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
            recordId: loop.docId,
            writeThroughSessionVariables: false,
            object_type: "legal_document",
            skipIfBlank: false,
            skipPermissionCheck: false,
            updateFields: groovy3.result.updates,
            skipSchemaValidation: true,
            unsetIfNull: false,
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Callable
        return {
          blocks: groovy2.result.blocks.map((v) => v),
          error: "",
          ok: true,
          status: groovy2.result.status,
        };
      } else {
        // Callable
        return {
          blocks: groovy.result.blocks.map((v) => v),
          error: "",
          ok: true,
          status: "ready",
        };
      }
    } else {
      // Callable
      return {
        error: groovy.result.error,
        ok: false,
        status: "failed",
      };
    }
  },
);
