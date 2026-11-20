import { automation, callable, op, RUN, TRIGGER, USER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | Signing",
    description: "Send for signature, sign or record a signature, record a decline, void, remind, resend, change a signer: each send an envelope of documents at the version sent and its signers level by level; keeps the documents' locks, the request's signed count and status, the Activity lines and the signed copies.",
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
          envelopeId: {
            type: "string",
          },
          error: {
            type: "string",
          },
          maskError: {
            type: "string",
          },
          masked: {
            additionalProperties: true,
            type: "object",
          },
          ok: {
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
      setup: {
        additionalProperties: false,
        properties: {
          documents: {
            description: "send: [{documentId, v}], v the version sent (default the latest)",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Documents",
            type: "array",
          },
          dsEnvelope: {
            additionalProperties: true,
            description: "Set only by Legal Intake | DocuSign: the envelope its sync has just read, or DocuSign's answer to its void",
            title: "DocuSign's envelope",
            type: "object",
          },
          dsRecipients: {
            additionalProperties: true,
            description: "Set only by Legal Intake | DocuSign: the signers its sync has just read, or the one its signer change set",
            title: "DocuSign's signers",
            type: "object",
          },
          envelopeId: {
            description: "every op but send",
            title: "Signature request",
            type: "string",
          },
          levels: {
            description: "send: [{side, rule: all | any}], one per level",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Levels",
            type: "array",
          },
          op: {
            description: "send | handoff | sent | sign | decline | void | remind | resend | change_signer | expire",
            title: "Op",
            type: "string",
          },
          order: {
            description: "send: sequential (default) | parallel",
            title: "Order",
            type: "string",
          },
          provider: {
            description: "send: clavia | docusign | adobe",
            title: "Service",
            type: "string",
          },
          reason: {
            description: "decline: what they said; void: why (required from a person, the signers see it)",
            title: "Reason",
            type: "string",
          },
          requestId: {
            title: "Request",
            type: "string",
          },
          self: {
            description: "sign: true when the person signing is the one making the call",
            title: "Signed by you",
            type: "boolean",
          },
          signer: {
            description: "sign | decline | change_signer | remind one: their place in the signers list, from 0",
            title: "Signer",
            type: "integer",
          },
          signers: {
            description: "send: [{name, title, email, side: them | us, level}], level 0 signs first in order",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Signers",
            type: "array",
          },
          to: {
            additionalProperties: true,
            description: "change_signer: {name, title, email}",
            title: "New signer",
            type: "object",
          },
          via: {
            description: "void / expire: docusign when a person voided it through Legal Intake | DocuSign, docusign-sync when DocuSign itself reported it",
            title: "Via",
            type: "string",
          },
        },
        required: [
          "requestId",
          "op",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    let theEnvelopeAndIts;
    let utility;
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
    // Read the caller's roles (a failed read counts as not a legal admin)
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${storage.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storage.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // What each editor sync answered before a send
    const whatEachEditorSync = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "syncChecks",
      "ua:list_type": "OBJECT",
    }, { disableLogging: false });
    // Send: pull pending Word edits first
    if (and(
      eq(t.op, "send"),
    )) {
      // Documents before the editor sync
      const documentsBeforeTheEditor = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
        fields: [
          "id",
          "properties.title",
          "properties.removed",
          "properties.locked",
          "properties.signing",
          "properties.versions",
          "properties.editorFile",
        ],
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Which documents have a Word file to sync
      const whichDocumentsHaveA = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            docs: {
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
          },
          required: [],
          type: "object",
        },
        code: "// send only: the documents whose Word file must be synced before the send is decided.\n// A document is synced only when the send would otherwise go ahead for it: it is on the request, not removed,\n// not already out for signature or signed (LB-561: the version sent), and has a live-looking editor file (uniqueId set, not gone);\n// LB-561: each version's own Word session (editorFile.versions[\"<n>\"]) is synced, with its version.\n// When the send will be refused anyway (no documents, no signers, a signer with no name or email, a document not on\n// the request, already locked, no such version), nothing is synced and the plan refuses it as before.\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    try { return Double.parseDouble(v.toString().trim()) } catch (Exception e) { return null } }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\n// LB-561 (PM ruling 5 of 9 Nov, dec.2026-11-09.the-signing-lock-covers-the-version-sent): the signing lock covers ONLY the\n// version sent. A version is out or signed when its own versions[n].signing.state is out or signed (or versions[n].locked), or\n// when a document-level lock names it (signing.versions or signing.v). A document-level lock that names no version (rows\n// written before the version-scoped lock) still locks every version, as the readers do\ndef lbStOf = { Object sg -> str(sg instanceof Map ? ((Map) sg).state : sg).toLowerCase() }\ndef lbVerOut = { Map d, int k -> List vs = asList(d.versions).collect { asMap(it) }\n    Map cur = (k >= 1 && k <= vs.size()) ? vs[k - 1] : [:]\n    String own = lbStOf(cur.signing)\n    if (own in ['out', 'signed']) return own\n    Map dsg = asMap(d.signing)\n    String ds = lbStOf(d.signing)\n    List named = (asList(dsg.versions) + (dsg.v != null ? [dsg.v] : [])).collect { str(it) }.findAll { it ==~ /\\d+/ }.collect { it as int }\n    boolean docLock = (d.locked == true || str(d.locked) == 'true') && ds in ['out', 'signed']\n    (docLock && (named ? named.contains(k) : true)) ? ds : '' }\n// LB-561: one Word session per version, at editorFile.versions[\"<n>\"]; a session opened before LB-561 stays at the top of\n// editorFile, as the session of its version (editorFile.version). Every session of the document, each with its version\ndef lbN = { Object lbx -> lbx instanceof Number ? ((Number) lbx).intValue() : (lbx != null && lbx.toString().trim() ==~ /\\d+/ ? (lbx.toString().trim() as int) : 0) }\ndef lbM = { Object lbx -> (lbx instanceof Map) ? (Map) lbx : [:] }\ndef lbHas = { Map lbe -> lbe.uniqueId != null && lbe.uniqueId.toString().trim() != '' }\ndef lbTop = { Map lbe -> lbe.findAll { lbk, lbv -> !(lbk in ['versions', 'syncLease', 'syncToken', 'syncDoneAt']) } }\ndef lbAll = { Map lbe -> List lbOut = []\n    lbM(lbe.versions).each { lbk, lbv -> if (lbv instanceof Map && lbHas((Map) lbv)) lbOut << [n: lbN(lbk) ?: lbN(((Map) lbv).version), ef: (Map) lbv] }\n    if (lbHas(lbe) && !lbOut.any { it.n == lbN(lbe.version) }) lbOut << [n: lbN(lbe.version), ef: lbTop(lbe)]\n    lbOut.sort { it.n } }\ndef none = [docs: []]\nMap p = asMap(binding.hasVariable('params') ? params : null)\nif (str(p.op) != 'send') return none\nList rows = asList(binding.hasVariable('documents') ? documents : null).collect { row(it) }.findAll { it.removed != true }\nMap byId = rows.collectEntries { [(it.id): it] }\nList items = asList(p.documents).collect { asMap(it) }\nList people = asList(p.signers).collect { asMap(it) }\nif (!items || !people) return none\nif (people.any { !str(it.name) || !str(it.email) }) return none\nList out = []\nSet seen = [] as Set\nfor (Map it : items) {\n    Map d = byId[str(it.documentId)]\n    if (!d) return none\n    int n = asList(d.versions).size(), v = num(it.v) != null ? (num(it.v) as int) : n\n    if (v < 1 || v > n) return none\n    // LB-561: only the version sent must not be out or signed already\n    if (lbVerOut(d, v)) return none\n    // every live-looking Word session of the document (each version's own) is synced: any of them still open refuses the send\n    for (Map ss : lbAll(asMap(d.editorFile))) {\n        Map ef = asMap(ss.ef)\n        if (ef.gone == true || str(ef.gone).toLowerCase() == 'true') continue\n        if (seen.add(d.id + '#' + ss.n)) out << [documentId: d.id, version: ss.n, title: (str(d.title) ?: 'the document').replaceAll(/\\.\\w+$/, '')]\n    }\n}\nreturn [docs: out]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          documents: documentsBeforeTheEditor.objects.map((v) => v),
          params: {
            documents: t.documents.map((v) => v),
            op: t.op,
            signers: t.signers.map((v) => v),
          },
        },
      }, { disableLogging: false });
      // Each document with a Word file
      for (const eachDocumentWithA of each(whichDocumentsHaveA.result.docs, {
        repeatMode: "SINGLE",
        captureIterations: true,
      })) {
        // Legal Document | SharePoint: sync now
        const legalDocumentSharepointSync = op("callables", "callables_call_automation", {
          automationId: "6ae5fdc8bd879d1920878b09",
          runtimeConnections: {},
          synchronous: true,
          parameters: {
            documentId: eachDocumentWithA.documentId,
            op: "sync",
            version: eachDocumentWithA.version,
          },
          version: "-1",
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Note what the sync answered
        op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
          itemToAdd: {
            documentId: eachDocumentWithA.documentId,
            error: legalDocumentSharepointSync.error,
            ok: legalDocumentSharepointSync.ok,
            title: eachDocumentWithA.title,
          },
          insertLocation: "END",
          captureAddedItem: false,
          listName: whatEachEditorSync.items[0],
        }, { disableLogging: false });
      }
    }
    // Storage
    const storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    }, { disableLogging: false });
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          dsId: {
            type: "string",
          },
          need: {
            type: "string",
          },
          parent: {
            type: "string",
          },
          trusted: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          docusignId: {
            type: "string",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
          parent: {
            type: "string",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// a change to a DocuSign envelope's state is read back from DocuSign before it is recorded (S-43)\nMap p = asMap(binding.hasVariable('params') ? binding.getVariable('params') : null)\nMap rq = asMap(binding.hasVariable('request') ? binding.getVariable('request') : null)\nMap e = asList(asMap(rq.properties).envelopes).collect { asMap(it) }.find { str(it.id) == str(p.envelopeId) } ?: [:]\nString dsId = str(asMap(e.docusign).envelopeId)\nboolean need = str(p.op) in ['sign', 'decline', 'void', 'expire', 'change_signer', 'sent'] && str(e.provider) == 'docusign' && dsId\n// Legal Intake | DocuSign passes what DocuSign has just told it: the envelope and signers its sync read, or DocuSign's\n// answer to its own void or signer change. DocuSign flags a second read of an envelope within 15 minutes, so that copy is\n// used instead of reading again. Only that caller counts (the runtime names it), and only for this envelope\nString parent = str(binding.hasVariable('parent') ? binding.getVariable('parent') : null)\nString dsAuto = str(binding.hasVariable('docusignId') ? binding.getVariable('docusignId') : null)\nboolean trusted = need && parent && parent == dsAuto && str(p.via) in ['docusign-sync', 'docusign'] && str(asMap(p.dsEnvelope).status) &&\n    str(asMap(p.dsEnvelope).envelopeId) == dsId\nreturn [need: (need && !trusted) ? 'true' : 'false', dsId: dsId, trusted: trusted ? 'true' : 'false', parent: parent]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        docusignId: "6af2bb475a29e6a9be4f9408",
        params: t,
        parent: RUN.parentWorkflowId,
        request: storage2,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(groovy.result.need, "true"),
    )) {
      // The envelope and its signers, read through Legal Intake | DocuSign on its connection
      theEnvelopeAndIts = op("callables", "callables_call_automation", {
        automationId: "6ae5ad4f6db84f2d75f8c4c9",
        runtimeConnections: {},
        synchronous: true,
        parameters: {
          docusignEnvelopeId: groovy.result.dsId,
          op: "read",
          requestId: t.requestId,
        },
        version: "-1",
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Groovy
    const groovy2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          activities: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          becameDone: {
            type: "boolean",
          },
          copies: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          docUpdates: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          envelopeId: {
            type: "string",
          },
          error: {
            type: "string",
          },
          hasCopies: {
            type: "boolean",
          },
          ok: {
            type: "boolean",
          },
          requestUpdates: {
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
          documents: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          dsEnvelope: {
            additionalProperties: true,
            type: "object",
          },
          dsEnvelopeIn: {
            additionalProperties: true,
            type: "object",
          },
          dsRecipients: {
            additionalProperties: true,
            type: "object",
          },
          dsRecipientsIn: {
            additionalProperties: true,
            type: "object",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
          syncChecks: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          trusted: {
            type: "string",
          },
          userEmail: {
            type: "string",
          },
          userId: {
            type: "string",
          },
          userName: {
            type: "string",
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
          parent: {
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
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\n// LB-561 (PM ruling 5 of 9 Nov, dec.2026-11-09.the-signing-lock-covers-the-version-sent): the signing lock covers ONLY the\n// version sent. A version is out or signed when its own versions[n].signing.state is out or signed (or versions[n].locked), or\n// when a document-level lock names it (signing.versions or signing.v). A document-level lock that names no version (rows\n// written before the version-scoped lock) still locks every version, as the readers do\ndef lbStOf = { Object sg -> str(sg instanceof Map ? ((Map) sg).state : sg).toLowerCase() }\ndef lbVerOut = { Map d, int k -> List vs = asList(d.versions).collect { asMap(it) }\n    Map cur = (k >= 1 && k <= vs.size()) ? vs[k - 1] : [:]\n    String own = lbStOf(cur.signing)\n    if (own in ['out', 'signed']) return own\n    Map dsg = asMap(d.signing)\n    String ds = lbStOf(d.signing)\n    List named = (asList(dsg.versions) + (dsg.v != null ? [dsg.v] : [])).collect { str(it) }.findAll { it ==~ /\\d+/ }.collect { it as int }\n    boolean docLock = (d.locked == true || str(d.locked) == 'true') && ds in ['out', 'signed']\n    (docLock && (named ? named.contains(k) : true)) ? ds : '' }\n// LB-561: one Word session per version, at editorFile.versions[\"<n>\"]; a session opened before LB-561 stays at the top of\n// editorFile, as the session of its version (editorFile.version). Every session of the document, each with its version\ndef lbN = { Object lbx -> lbx instanceof Number ? ((Number) lbx).intValue() : (lbx != null && lbx.toString().trim() ==~ /\\d+/ ? (lbx.toString().trim() as int) : 0) }\ndef lbM = { Object lbx -> (lbx instanceof Map) ? (Map) lbx : [:] }\ndef lbHas = { Map lbe -> lbe.uniqueId != null && lbe.uniqueId.toString().trim() != '' }\ndef lbTop = { Map lbe -> lbe.findAll { lbk, lbv -> !(lbk in ['versions', 'syncLease', 'syncToken', 'syncDoneAt']) } }\ndef lbAll = { Map lbe -> List lbOut = []\n    lbM(lbe.versions).each { lbk, lbv -> if (lbv instanceof Map && lbHas((Map) lbv)) lbOut << [n: lbN(lbk) ?: lbN(((Map) lbv).version), ef: (Map) lbv] }\n    if (lbHas(lbe) && !lbOut.any { it.n == lbN(lbe.version) }) lbOut << [n: lbN(lbe.version), ef: lbTop(lbe)]\n    lbOut.sort { it.n } }\nString meId = str(binding.hasVariable('userId') ? userId : null)\nString meName = str(binding.hasVariable('userName') ? userName : null)\nString meEmail = str(binding.hasVariable('userEmail') ? userEmail : null)\nMap me = [userId: meId, name: meName, email: meEmail]\n\nMap r = row(binding.hasVariable('request') ? request : null)\n\nString pipe0 = str(r.pipe) ?: 'draft'\nMap PIPES = [draft: ['Intake','Drafting','Negotiation','Signing','Signed'], review: ['Intake','Review','Negotiation','Signing','Signed'],\n             advice: ['Intake','Research','Answered'], notice: ['Intake','Drafting','Notice Sent'], sign: ['Intake','Signing','Signed']]\nList stages = PIPES[pipe0] ?: PIPES.draft\nMap LABEL = [new: 'New', drafting: 'Drafting', negotiation: 'Negotiation', waiting: 'Waiting', signature: 'Out for signature',\n             done: pipe0 == 'advice' ? 'Answered' : pipe0 == 'notice' ? 'Sent' : 'Signed', cancelled: 'Cancelled']\ndef docName = { Map named -> (str(named.title) ?: 'the document').replaceAll(/\\.\\w+$/, '') }\ndef CLAVIA = [name: 'Clavia']\n\nList docRows = asList(binding.hasVariable('documents') ? documents : null).collect { row(it) }.findAll { it.removed != true }\nMap p = asMap(binding.hasVariable('params') ? params : null)\nlong now = nowMs()\ndef fail = { String e -> [ok: false, error: e, requestUpdates: [], docUpdates: [], activities: [], copies: [], hasCopies: false, envelopeId: ''] }\nif (!r.id) return fail('no such request')\nString op = str(p.op)\n// who may act on a signature request: the request's assignee or a legal admin; a signer records their own signature or\n// decline. Another automation calling (DocuSign's sync and actions, Update Field) passes as before.\nString parentS = str(binding.hasVariable('parent') ? parent : null)\nMap laS = asMap(binding.hasVariable('legalAccess') ? legalAccess : null)\nboolean adminS = asList(binding.hasVariable('teams') ? teams : null).collect { str(it) }.contains(str(laS.legalTeamId) ?: '6ae6e719bb03e47586493e1c') &&\n    asList(binding.hasVariable('roles') ? roles : null).collect { str(it) }.contains(str(laS.teamAdminRoleId) ?: '6ae6e7c19bb47a32e2e9219a')\nboolean mayS = ['6af2bb475a29e6a9be4f9408', '6adca4097922217b4163b717'].contains(parentS) || adminS || (meId && str(r.assignee) == meId)\nif (!mayS && !(op in ['sign', 'decline'])) return fail('Only the person this request is assigned to, or a legal admin, can send it for signature or change a signature request.')\n// a copy of every envelope, its signers copied too, so the plan changes them and writes the list back whole\nList envs = asList(r.envelopes).collect { Object o -> Map e = [:] + asMap(o); e.signers = asList(e.signers).collect { [:] + asMap(it) }; e }\nMap byId = docRows.collectEntries { [(it.id): it] }\nList acts = []\n// a millisecond apart, so the lines of one change read in the order they were written\ndef act = { Map who, String ev, String what, Map ref = null -> Map a = [requestId: r.id, who: who, ev: ev, what: what, at: now + acts.size()]; if (ref) a.ref = ref; if (ev == 'status') a.internal = false; acts << a }\ndef lvl = { Map x -> (num(x.level) ?: 0) as int }\ndef levelsOf = { Map e -> asList(e.levels) ?: [[rule: 'all']] }\ndef levelDone = { Map e, int i -> List xs = asList(e.signers).findAll { lvl(it) == i }\n    // S-17: every signer must sign; an \"any one of them\" level waits for a later phase, so a saved 'any' counts as 'all'\n    xs && xs.every { str(it.state) == 'signed' } }\n// the level being asked now: in order, the first not complete (-1 once all are); at the same time, all of them (-1)\ndef envNow = { Map e -> if (str(e.order) != 'sequential') return -1\n    List open = (0..<levelsOf(e).size()).findAll { !levelDone(e, it) }; open ? open[0] : -1 }\ndef canSign = { Map e, Map x -> int at = envNow(e); str(x.state) != 'signed' && !levelDone(e, lvl(x)) && (at < 0 || at == lvl(x)) }\ndef complete = { Map e -> (0..<levelsOf(e).size()).every { levelDone(e, it) } }\ndef names = { List xs -> xs.collect { str(it.who) }.findAll { it }.join(' and ') }\ndef envOf = { String id -> envs.find { str(it.id) == id } }\ndef signerOf = { Map e -> int i = num(p.signer) != null ? (num(p.signer) as int) : -1; (i >= 0 && i < asList(e.signers).size()) ? e.signers[i] : null }\nMap docSet = [:]   // documentId -> [signing, locked]\n// LB-561: documentId -> [version n: [state, envelopeId]], the versions this call changes the signing state of\nMap verSet = [:]\ndef markV = { String did, Object vRaw, String state, String eid -> Map d = byId[did]; if (!d) return\n    int k = num(vRaw) != null ? (num(vRaw) as int) : asList(d.versions).size()\n    if (k < 1) return\n    if (!verSet[did]) verSet[did] = [:]\n    verSet[did][k] = [state: state, envelopeId: eid] }\nList copies = []\nString envId = str(p.envelopeId)\n\nif (op == 'send' || op == 'handoff') {\n    // S-14: only an open request goes out for signature; Done and Cancelled are final\n    if (str(r.status) in ['done', 'cancelled']) return fail('this request is ' + LABEL[str(r.status)] + ': nothing more goes out for signature')\n    List items = asList(p.documents).collect { asMap(it) }\n    List people = asList(p.signers).collect { asMap(it) }\n    if (!items) return fail('which documents? give documents [{documentId, v}]')\n    if (!people && op == 'send') return fail('who signs? give signers [{name, email, side, level}]')\n    for (Map it : items) {\n        Map d = byId[str(it.documentId)]\n        if (!d) return fail('document ' + str(it.documentId) + ' is not on this request')\n        List vs = asList(d.versions)\n        int n = vs.size()\n        // S-40 (LB-595): legal picks any version, comparisons too; no v means the latest that is not a comparison, else the latest\n        if (!n) return fail(docName(d) + ' has no version that can be sent')\n        int latest = n\n        for (int i = n; i >= 1; i--) { if (!asMap(vs[i - 1]).cmp) { latest = i; break } }\n        int v = num(it.v) != null ? (num(it.v) as int) : latest\n        if (v < 1 || v > n) return fail(docName(d) + ' has no version ' + v)\n        // LB-561 (PM ruling 5): only the version sent is locked, so another version of the same document can go out while\n        // one is out; the same version cannot go out twice, nor a signed one again\n        String st = lbVerOut(d, v)\n        if (st) return fail('v' + v + ' of ' + docName(d) + ' is ' + (st == 'signed' ? 'signed' : 'out for signature') + ' already')\n        it.v = v\n    }\n    for (Map x : people) if (!str(x.name) || !str(x.email)) return fail('every signer needs a name and an email')\n    // S-03/S-06: in Part 1 someone signs for us on every send\n    if (op == 'send' && !people.any { str(it.side) != 'them' }) return fail('Nobody is set to sign for us. Set a signer in Settings › Signing before sending.')\n    // the editor sync ran just before this plan for every document with a Word file (uniqueId set, not gone), so any\n    // pending Word edits are already in the versions read here. A sync that failed or did not answer refuses the send.\n    List failed = asList(binding.hasVariable('syncChecks') ? syncChecks : null).collect { asMap(it) }\n        .findAll { str(it.documentId) && !(it.ok == true || str(it.ok).toLowerCase() == 'true') }\n    if (failed) return fail(failed.collect { Map f -> Map d = byId[str(f.documentId)]\n        'Could not check ' + (d ? docName(d) : (str(f.title) ?: 'the document')) + ' for unsaved Word edits before sending (' +\n            (str(f.error) ?: 'the editor sync did not answer') + ')' }.join('; ') + '. Nothing was sent; try again shortly.')\n    // nobody may have a document open for editing. Live means: its file is up (uniqueId), not gone, and it was opened\n    // after Word's text last came back (reclaimedAt empty, or openedAt later than reclaimedAt). Nothing else counts.\n    // An idle sync stamps reclaimedAt, so a session nobody touched closes on its own and never locks a document out of signing.\n    List busy = []\n    for (Map it : items) {\n        Map d = byId[str(it.documentId)]\n        // LB-561: each version's own Word session (editorFile.versions[\"<n>\"]). Any live session on the document refuses the\n        // send, whichever version it is on (today's rule; whether a session on another version should block is a PM question)\n        for (Map ss : lbAll(asMap(d.editorFile))) {\n        Map ef = asMap(ss.ef)\n        if (ef.gone == true || str(ef.gone).toLowerCase() == 'true') continue\n        Double rec = num(ef.reclaimedAt), opened = num(ef.openedAt)\n        boolean live = rec == null || (opened != null && opened > rec)\n        if (!live) continue\n        // name the people in the current session: each openedBy entry whose at is later than reclaimedAt (every entry when\n        // reclaimedAt is empty), newest at first, each name once. None qualifies: the first name on file, else 'Someone'.\n        List openers = asList(ef.openedBy).collect { asMap(it) }\n        def atOfOpener = { Map o -> Double x = num(o.at); x == null ? -1d : x }\n        List liveNames = openers.findAll { Map o -> str(o.name) && (rec == null || (num(o.at) != null && num(o.at) > rec)) }\n            .sort { Map a, Map b -> atOfOpener(b) <=> atOfOpener(a) }.collect { Map o -> str(o.name) }.unique()\n        if (!liveNames) liveNames = [openers.collect { Map o -> str(o.name) }.find { it } ?: 'Someone']\n        String who = liveNames.size() == 1 ? liveNames[0] : liveNames[0..-2].join(', ') + ' and ' + liveNames[-1]\n        String hasVerb = liveNames.size() == 1 ? ' has ' : ' have '\n        String app = str(ef.provider) == 'google' ? 'Google Docs' : 'Word'\n        busy << [text: who + hasVerb + docName(d) + (ss.n ? ' v' + ss.n : '') + ' open in ' + app, app: app]\n        }\n    }\n    if (busy) {\n        String app = busy[0].app\n        return fail(busy.collect { it.text }.join('; ') + '. ' + (busy.size() > 1\n            ? 'Sending waits until those editing sessions close: each closes once ' + app + ' has had no change for 10 minutes and the next editor sync runs.'\n            : 'Sending waits until that editing session closes: it closes once ' + app + ' has had no change for 10 minutes and the next editor sync runs.'))\n    }\n    envId = 'env_' + Long.toString(now, 36) + Integer.toString((int) (Math.random() * 46656), 36)\n    if (op == 'handoff') {\n    // LB-616: the documents went to DocuSign as a draft the person prepares and sends there. Nothing is out until DocuSign\n    // says it was sent (op sent): nothing locks, no line is written here, and the status stays where it is\n    envs << [id: envId, state: 'draft', by: me, provider: 'docusign', order: 'parallel', levels: [], docs: [], signers: [],\n             handoff: [docs: items.collect { [documentId: str(it.documentId), v: it.v] }, at: now]]\n    } else {\n    Map e = [id: envId, state: 'out', sent: now, by: me, provider: str(p.provider) ?: 'clavia', order: str(p.order) ?: 'sequential',\n             levels: asList(p.levels).collect { Map l = asMap(it); [side: str(l.side), rule: 'all'] } ?: [[rule: 'all']],\n             docs: items.collect { [documentId: str(it.documentId), v: it.v] },\n             signers: people.collect { [who: str(it.name), title: str(it.title), email: str(it.email), side: str(it.side) == 'them' ? 'them' : 'us',\n                                        level: (num(it.level) ?: 0) as int, state: 'sent', at: null] }]\n    envs << e\n    items.each { Map it -> Map d = byId[str(it.documentId)]\n        act(me, 'email', 'sent v' + it.v + ' of ' + docName(d) + ' for signature to ' + names(e.signers), [docId: d.id, v: it.v])\n        markV(d.id, it.v, 'out', envId) }\n    }\n} else if (op == 'sent') {\n    // LB-616: DocuSign says the person sent a handed-off draft. From here it is an envelope like any other, signed by the\n    // people the person named in DocuSign. S-43: only DocuSign says so (the sync's copy when it is the caller, else a read)\n    Map e = envOf(envId)\n    if (!e) return fail('no signature request ' + envId + ' on this request')\n    if (str(e.state) != 'draft') return fail('that signature request is ' + str(e.state) + ', not a draft waiting in DocuSign')\n    boolean fromSync = str(binding.hasVariable('trusted') ? binding.getVariable('trusted') : null) == 'true'\n    String envKey = fromSync ? 'dsEnvelopeIn' : 'dsEnvelope', rcpKey = fromSync ? 'dsRecipientsIn' : 'dsRecipients'\n    Map dsEnv = asMap(binding.hasVariable(envKey) ? binding.getVariable(envKey) : null)\n    Map dsRc = asMap(binding.hasVariable(rcpKey) ? binding.getVariable(rcpKey) : null)\n    String dsSt = str(dsEnv.status)\n    if (!dsSt) return fail('could not confirm this with DocuSign, so nothing was changed; try again shortly')\n    if (dsSt in ['created', 'deleted']) return fail('DocuSign has not sent it: it is still a draft there')\n    List rcp = asList(dsRc.signers).collect { asMap(it) }.findAll { str(it.email) || str(it.name) }\n    if (!rcp) return fail('DocuSign names nobody to sign it')\n    def domainOf = { Object v -> String m = str(v).toLowerCase(); m.contains('@') ? m.substring(m.lastIndexOf('@') + 1) : '' }\n    def orderOf = { Map x -> (num(x.routingOrder) ?: 1) as int }\n    List orders = rcp.collect { orderOf(it) }.unique().sort()\n    // who signs, in what order, is the person's choice in DocuSign; a signer at the preparer's own email domain shows as ours\n    String home = domainOf(asMap(e.by).email)\n    e.signers = rcp.collect { Map x -> [who: str(x.name), title: '', email: str(x.email), side: (home && domainOf(x.email) == home) ? 'us' : 'them',\n                                         level: orders.indexOf(orderOf(x)), state: 'sent', at: null,\n                                         recipientId: str(x.recipientId), recipientIdGuid: str(x.recipientIdGuid)] }\n    e.order = orders.size() > 1 ? 'sequential' : 'parallel'\n    e.levels = orders.collect { [rule: 'all'] }\n    e.docs = asList(asMap(e.handoff).docs).collect { Map d = asMap(it); [documentId: str(d.documentId), v: d.v] }\n    long sentAt = now\n    for (String k : ['sentDateTime', 'statusChangedDateTime']) {\n        try { if (str(dsEnv[k])) { sentAt = Instant.parse(str(dsEnv[k])).toEpochMilli(); break } } catch (Exception ignored) {}\n    }\n    e.state = 'out'; e.sent = sentAt\n    e.docusign = asMap(e.docusign) + [status: dsSt, sentAt: sentAt]\n    Map sender = str(asMap(e.by).name) ? asMap(e.by) : CLAVIA\n    e.docs.each { Map it -> Map d = byId[str(it.documentId)]\n        acts << [requestId: r.id, who: sender, ev: 'email', at: sentAt + acts.size(), ref: [docId: str(it.documentId), v: it.v],\n                 what: 'sent v' + it.v + ' of ' + (d ? docName(d) : 'a document') + ' for signature in DocuSign to ' + names(e.signers)]\n        if (d) markV(d.id, it.v, 'out', envId) }\n    // two drafts that share a document can both be sent from DocuSign: the document is then out twice, and legal voids one.\n    // LB-561: a different version of the same document out at the same time is allowed; the same version out twice is not\n    for (Map dd : e.docs) {\n        String did = str(dd.documentId)\n        String dv = str(dd.v)\n        List others = envs.findAll { Map o -> str(o.id) != str(e.id) && str(o.state) == 'out' && asList(o.docs).any { Object x -> str(asMap(x).documentId) == did && str(asMap(x).v) == dv } }\n        if (others) {\n            Map d = byId[did]\n            String ids = (others.collect { Map o -> str(asMap(o.docusign).envelopeId) ?: str(o.id) } + [str(asMap(e.docusign).envelopeId)]).join(' and ')\n            act(CLAVIA, 'email', 'v' + dv + ' of ' + (d ? docName(d) : 'a document') + ' is now out for signature in two DocuSign envelopes (' + ids + '): void one of them')\n        }\n    }\n    // Done and Cancelled are final: an envelope sent from DocuSign afterwards is recorded, and legal is told\n    if (str(r.status) in ['done', 'cancelled'])\n        act(CLAVIA, 'email', 'DocuSign envelope ' + str(asMap(e.docusign).envelopeId) + ' was sent from DocuSign after this request was marked ' +\n            LABEL[str(r.status)] + ': void it if it should not be out')\n} else {\n    Map e = envOf(envId)\n    if (!e) return fail('no signature request ' + envId + ' on this request')\n    if (!(op in ['sign', 'decline', 'void', 'remind', 'resend', 'change_signer', 'expire'])) return fail('op must be send, handoff, sent, sign, decline, void, remind, resend, change_signer or expire')\n    // an expired request can still be voided, to unlock its documents\n    if (str(e.state) != 'out' && !(op == 'void' && str(e.state) == 'expired')) return fail('that signature request is ' + str(e.state) + ', not out')\n    Map x = signerOf(e)\n    if (op in ['sign', 'decline', 'change_signer'] && !x) return fail('which signer? give signer, their place in the list from 0')\n    if (!mayS && !(str(x.userId) == meId || (meEmail && str(x.email).equalsIgnoreCase(meEmail))))\n        return fail('Only the signer, the person this request is assigned to, or a legal admin, can record this.')\n    // S-43: only DocuSign marks a DocuSign envelope signed, declined, voided or expired; what the caller says is checked against DocuSign\n    if (str(e.provider) == 'docusign' && op in ['sign', 'decline', 'void', 'expire', 'change_signer']) {\n        boolean fromSync = str(binding.hasVariable('trusted') ? binding.getVariable('trusted') : null) == 'true'\n        String envKey = fromSync ? 'dsEnvelopeIn' : 'dsEnvelope', rcpKey = fromSync ? 'dsRecipientsIn' : 'dsRecipients'\n        Map dsEnv = asMap(binding.hasVariable(envKey) ? binding.getVariable(envKey) : null)\n        List dsRcp = asList(asMap(binding.hasVariable(rcpKey) ? binding.getVariable(rcpKey) : null).signers).collect { asMap(it) }\n        String dsSt = str(dsEnv.status)\n        if (!dsSt) return fail('could not confirm this with DocuSign, so nothing was changed; try again shortly')\n        Map dsX = !x ? [:] : (dsRcp.find { str(it.email).equalsIgnoreCase(str(x.email)) && str(it.name) == str(x.who) } ?: dsRcp.find { str(it.email).equalsIgnoreCase(str(x.email)) } ?: [:])\n        if (op == 'sign' && !(str(dsX.status) in ['completed', 'signed'])) return fail('DocuSign has no signature from ' + str(x.who) + ' yet: only DocuSign marks anyone as signed')\n        if (op == 'decline' && str(dsX.status) != 'declined') return fail('DocuSign has no decline from ' + str(x.who) + ': only DocuSign records a decline')\n        if (op in ['void', 'expire'] && dsSt != 'voided') return fail('DocuSign still has this envelope ' + dsSt + ': void it in DocuSign first')\n        // S-21: a DocuSign signer is changed in DocuSign first (Legal Intake | DocuSign, op change_signer), then recorded here\n        Map dsTo = asMap(p.to)\n        if (op == 'change_signer' && !dsRcp.any { str(it.email).equalsIgnoreCase(str(dsTo.email)) && str(it.name) == str(dsTo.name) })\n            return fail('DocuSign does not have ' + (str(dsTo.name) ?: 'the new signer') + ' on this envelope: change the signer through Legal Intake | DocuSign (op change_signer), which changes it in DocuSign first')\n    }\n    if (op == 'sign') {\n        if (str(x.state) == 'signed') return fail(str(x.who) + ' has signed already')\n        if (!canSign(e, x)) return fail(str(x.who) + ' is not being asked to sign yet')\n        x.state = 'signed'; x.at = now\n        act(me, 'status', (p.self == true || str(p.self) == 'true') ? 'signed for us' : ('recorded ' + str(x.who) + '’s signature'))\n        // a level of \"any one\" is done with this signature: the others there are no longer asked\n        if (levelDone(e, lvl(x))) e.signers.each { Map y -> if (lvl(y) == lvl(x) && str(y.state) != 'signed') y.state = 'skipped' }\n        if (complete(e)) {\n            e.state = 'signed'; e.ended = now\n            String meta = e.signers.findAll { str(it.state) == 'signed' }.collect { Map y ->\n                'SIGNED BY ' + str(y.who).toUpperCase() + (str(y.title) ? ', ' + str(y.title).toUpperCase() : '') + ' ON ' +\n                java.time.Instant.ofEpochMilli((num(y.at) ?: now) as long).atZone(java.time.ZoneId.of('Asia/Kolkata')).toLocalDate()\n                    .format(java.time.format.DateTimeFormatter.ofPattern('d MMMM yyyy', Locale.ENGLISH)).toUpperCase() }.join(' · ') +\n                ' · ENVELOPE ' + str(e.id).toUpperCase()\n            // a DocuSign envelope's signed copy is DocuSign's own PDF (Legal Intake | DocuSign keeps it); Clavia stamps one only for its own e-sign\n            boolean dsEnv = str(e.provider) == 'docusign'\n            asList(e.docs).each { Object it -> Map y = asMap(it); Map d = byId[str(y.documentId)]; if (!d) return\n                if (!dsEnv) copies << [documentId: d.id, artifactId: str(d.artifactId), requestId: r.id, v: (num(y.v) ?: asList(d.versions).size()) as int, title: str(d.title), meta: meta, envelopeId: e.id]\n                markV(d.id, y.v, 'signed', e.id) }\n            act(CLAVIA, 'version', dsEnv ? 'everyone has signed in DocuSign' : ('everyone has signed: saved ' + (asList(e.docs).size() > 1 ? 'the signed copies' : 'the signed copy')))\n        }\n    } else if (op == 'decline') {\n        x.state = 'declined'; x.at = now; e.state = 'declined'; e.ended = now; e.reason = str(p.reason)\n        act(me, 'status', 'recorded that ' + str(x.who) + ' declined to sign' + (str(p.reason) ? (': “' + str(p.reason) + '”') : ''))\n        asList(e.docs).each { Object it -> String id = str(asMap(it).documentId); if (byId[id]) markV(id, asMap(it).v, 'declined', e.id) }\n    } else if (op == 'void') {\n        String via = str(p.via)\n        boolean fromDs = via in ['docusign', 'docusign-sync']\n        // S-22: a person gives a reason and the signers see it; DocuSign's own void carries DocuSign's reason\n        if (via != 'docusign-sync' && !str(p.reason)) return fail('give a reason for voiding: the signers see it')\n        // a DocuSign envelope is voided in DocuSign first (Legal Intake | DocuSign, op void), so nobody can sign it afterwards\n        if (str(e.provider) == 'docusign' && !fromDs && str(e.state) == 'out') return fail('this signature request went out through DocuSign: void it through Legal Intake | DocuSign (op void), which voids it in DocuSign first')\n        e.state = 'voided'; e.ended = now; e.reason = str(p.reason)\n        String why = str(p.reason) ? (': “' + str(p.reason) + '”') : ''\n        if (via == 'docusign-sync') act([name: 'DocuSign', via: 'docusign'], 'status', 'voided in DocuSign' + why)\n        else act(me, 'status', 'voided the signature request' + (fromDs ? ' in DocuSign' : '') + why + '. Told ' + names(e.signers))\n        asList(e.docs).each { Object it -> String id = str(asMap(it).documentId); if (byId[id]) markV(id, asMap(it).v, 'voided', e.id) }\n    } else if (op == 'expire') {\n        if (str(p.via) != 'docusign-sync') return fail('only DocuSign expires a signature request')\n        e.state = 'expired'; e.ended = now; e.reason = str(p.reason)\n        act([name: 'DocuSign', via: 'docusign'], 'status', 'the signature request expired before everyone signed' + (str(p.reason) ? (' (“' + str(p.reason) + '”)') : '') + '. Send it again to restart it')\n        asList(e.docs).each { Object it -> String id = str(asMap(it).documentId); if (byId[id]) markV(id, asMap(it).v, 'expired', e.id) }\n    } else if (op == 'remind') {\n        List left = x ? [x] : e.signers.findAll { canSign(e, it) }\n        if (!left) return fail('nobody is being asked to sign right now')\n        left.each { it.reminded = now }\n        act(me, 'email', 'reminded ' + names(left) + ' to sign')\n    } else if (op == 'resend') {\n        e.sent = now\n        e.signers.each { Map y -> if (str(y.state) != 'signed' && !levelDone(e, lvl(y))) { y.state = 'sent'; y.reminded = null } }\n        act(me, 'email', 'sent the signature request again to ' + names(e.signers.findAll { str(it.state) != 'signed' }))\n    } else if (op == 'change_signer') {\n        Map to = asMap(p.to)\n        if (str(x.state) == 'signed') return fail(str(x.who) + ' has signed already')\n        if (!str(to.name) || !str(to.email)) return fail('the new signer needs a name and an email')\n        String was = str(x.who)\n        x.who = str(to.name); x.title = str(to.title); x.email = str(to.email); x.state = 'sent'; x.at = null; x.reminded = null\n        act(me, 'assign', 'changed a signer from ' + was + ' to ' + str(to.name) + (str(e.provider) == 'docusign' ? ' in DocuSign, which sent it to them' : ''))\n    }\n}\n\n// the request follows its least advanced document that has to be signed, once anything has been sent\ndef lastEnvOf = { String docId -> envs.reverse().find { Map e -> asList(e.docs).any { str(asMap(it).documentId) == docId } } }\ndef envState = { Map e -> str(e.state) != 'out' ? str(e.state) : (asList(e.signers).any { str(it.state) == 'signed' } ? 'partial' : 'out') }\ndef relevant = { Map d -> List vs = asList(d.versions); String last = vs ? str(asMap(vs[-1]).name) : ''\n    str(d.kind) != 'comparison' && !vs.any { asMap(it).cmp } && !((str(d.title) + ' ' + last) =~ /(?i)\\bv\\d+\\s+vs\\s+v\\d+|comparison/) }\nList toSign = docRows.findAll { relevant(it) || lastEnvOf(str(it.id)) }\nint n = toSign.size()\nint signed = toSign.count { Map d -> Map e = lastEnvOf(str(d.id)); e && envState(e) == 'signed' }\nint outN = toSign.count { Map d -> Map e = lastEnvOf(str(d.id)); e && envState(e) in ['out', 'partial', 'signed', 'expired'] }\nList ups = [[actionType: 'SET', fieldName: 'properties.envelopes', setValue: envs],\n            [actionType: 'SET', fieldName: 'properties.signedCount', setValue: [signed: signed, of: n]],\n            [actionType: 'SET', fieldName: 'properties.lastActivityAt', setValue: now]]\nString st = str(r.status)\n// LB-95: true when this call moves the status into done from any other status\nboolean becameDone = false\n// Done and Cancelled are final: nothing here moves the request off them\nif (op != 'handoff' && envs.any { !(str(asMap(it).state) in ['draft', 'discarded']) } && !(st in ['cancelled', 'done']) && n) {\n    // a request whose every document is signed moves itself to Signed (legal-brain PRD #632); Done and Cancelled stay final\n    String k = signed == n ? 'done' : outN == n ? 'signature' : st == 'waiting' ? 'waiting' : 'negotiation'\n    if (k != st) {\n        ups << [actionType: 'SET', fieldName: 'properties.status', setValue: k]\n        if (k == 'done' && st != 'done') becameDone = true\n        String sn = k == 'done' ? stages[-1] : k == 'signature' ? 'Signing' : k == 'negotiation' ? 'Negotiation' : null\n        if (sn != null && stages.indexOf(sn) >= 0) ups << [actionType: 'SET', fieldName: 'properties.stage', setValue: stages.indexOf(sn)]\n        act(CLAVIA, 'status', 'moved this to ' + LABEL[k])\n    }\n}\n// LB-561 (PM ruling 5): the lock is written per version. versions[n].signing = {state, envelopeId} and versions[n].locked\n// (out, signed and expired lock it; declined and voided unlock it; signed stays locked for good). The document-level\n// signing / locked follow, naming the versions they lock (signing.versions), so readers that read only the document lock\n// only those versions. Which versions are locked also counts every envelope on the request still out, signed or expired,\n// so a lock written before this change (no versions[n].signing) is not lost.\ndef lockedState = { String s -> s in ['out', 'signed', 'expired'] }\nList docUps = verSet.collect { String id, Map changes -> Map d = byId[id]\n    List vs = asList(d.versions).collect { [:] + asMap(it) }\n    changes.each { Object k, Object v -> int i = (k as int) - 1\n        if (i >= 0 && i < vs.size()) { vs[i].signing = [state: str(asMap(v).state), envelopeId: str(asMap(v).envelopeId)]; vs[i].locked = lockedState(str(asMap(v).state)) } }\n    Map byV = [:]   // version -> [state, envelopeId] of what locks it\n    for (int i = 0; i < vs.size(); i++) { String s = lbStOf(vs[i].signing); if (lockedState(s)) byV[i + 1] = [state: s, envelopeId: str(asMap(vs[i].signing).envelopeId)] }\n    envs.each { Map o -> String s = str(o.state); if (!lockedState(s)) return\n        asList(o.docs).each { Object x -> Map dx = asMap(x); if (str(dx.documentId) != id) return\n            int k = num(dx.v) != null ? (num(dx.v) as int) : vs.size()\n            if (k >= 1 && k <= vs.size() && !changes.containsKey(k) && !byV[k]) byV[k] = [state: s, envelopeId: str(o.id)] } }\n    List lockedNs = byV.keySet().collect { it as int }.sort()\n    Map sg\n    if (lockedNs) {\n        String top = ['out', 'signed', 'expired'].find { String s -> byV.values().any { str(asMap(it).state) == s } }\n        Map pick = byV.findAll { k, v -> str(asMap(v).state) == top }.max { it.key as int }.value\n        sg = [state: top, envelopeId: str(asMap(pick).envelopeId), versions: lockedNs]\n    } else {\n        Map last = changes.max { it.key as int }.value\n        sg = [state: str(asMap(last).state), envelopeId: str(asMap(last).envelopeId), versions: []]\n    }\n    [id: id, updates: [[actionType: 'SET', fieldName: 'properties.versions', setValue: vs],\n                       [actionType: 'SET', fieldName: 'properties.signing', setValue: sg],\n                       [actionType: 'SET', fieldName: 'properties.locked', setValue: lockedNs as boolean]]] }\nreturn [ok: true, error: '', requestUpdates: ups, docUpdates: docUps, activities: acts, copies: copies, hasCopies: !copies.isEmpty(), envelopeId: envId, becameDone: becameDone]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        documents: storage3.objects.map((v) => v),
        dsEnvelope: theEnvelopeAndIts.envelope,
        dsEnvelopeIn: t.dsEnvelope,
        dsRecipients: theEnvelopeAndIts.recipients,
        dsRecipientsIn: t.dsRecipients,
        params: t,
        request: storage2,
        syncChecks: whatEachEditorSync.items.map((v) => v),
        trusted: groovy.result.trusted,
        userEmail: USER.contactDetails.email,
        userId: RUN.userId,
        userName: USER.name,
        teams: USER.userGroups.map((v) => v),
        roles: readTheCallerS.userRoles.map((v) => v),
        parent: RUN.parentWorkflowId,
        legalAccess: storage.objects[0].properties.legalAccess,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(groovy2.result.ok, "true"),
    )) {
      // Storage
      op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
        recordId: t.requestId,
        writeThroughSessionVariables: false,
        object_type: "legal_request",
        skipIfBlank: false,
        skipPermissionCheck: false,
        updateFields: groovy2.result.requestUpdates.map((v) => ({
          actionType: v.actionType,
          fieldName: v.fieldName,
          setValue: v.setValue,
        })),
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { disableLogging: false });
      // Loop
      for (const loop of each(groovy2.result.docUpdates, {
        repeatMode: "SINGLE",
        captureIterations: true,
      })) {
        // Storage
        op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
          recordId: loop.id,
          writeThroughSessionVariables: false,
          object_type: "legal_document",
          skipIfBlank: false,
          skipPermissionCheck: false,
          updateFields: loop.updates.map((v) => ({
            actionType: v.actionType,
            fieldName: v.fieldName,
            setValue: v.setValue,
          })),
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { disableLogging: false });
      }
      // Storage
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: false,
        object_type: "legal_activity",
        records: groovy2.result.activities.map((v) => ({
          at: v.at,
          attachments: {
            items: v.attachments[0],
            source: v.attachments,
            "ua:type": "mappedArray",
          },
          contractId: v.contractId,
          ev: v.ev,
          internal: v.internal,
          mentions: {
            items: v.mentions[0],
            source: v.mentions,
            "ua:type": "mappedArray",
          },
          msg: v.msg,
          ref: v.ref,
          replyTo: v.replyTo,
          requestId: v.requestId,
          rule: v.rule,
          to: v.to,
          via: v.via,
          what: v.what,
          who: v.who,
        })),
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(groovy2.result.hasCopies, "true"),
      )) {
        // Loop
        for (const loop2 of each(groovy2.result.copies, {
          repeatMode: "SINGLE",
          captureIterations: true,
        })) {
          // Storage
          const storage4 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
            triggerInputCondition: and(
              eq("id", loop2.documentId),
            ),
            shouldSearchInAnalyticsStore: false,
            object_type: "legal_document",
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
          // Groovy
          const groovy3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              additionalProperties: false,
              properties: {
                file: {
                  additionalProperties: true,
                  type: "object",
                },
                isText: {
                  type: "boolean",
                },
                path: {
                  type: "string",
                },
                title: {
                  type: "string",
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
                item: {
                  additionalProperties: true,
                  type: "object",
                },
              },
              required: [],
              type: "object",
            },
            code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef esc = { String t -> (t ?: '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') }\ndef unesc = { String t -> (t ?: '').replaceAll(/\\\\([\\\\`*_{}\\[\\]()#+\\-.!>|~])/, '$1') }\ndef bare = { String t -> unesc(t).replaceAll(/\\*\\*(.+?)\\*\\*/, '$1').replaceAll(/__(.+?)__/, '$1').replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '$1').replaceAll(/`([^`]+)`/, '$1') }\ndef inline = { String t -> esc(unesc(t)).replaceAll(/\\*\\*(.+?)\\*\\*/, '<strong>$1</strong>').replaceAll(/__(.+?)__/, '<strong>$1</strong>')\n    .replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '<em>$1</em>').replaceAll(/`([^`]+)`/, '<code>$1</code>') }\n// one markdown text as typed lines: t is h1-h3, p, ol, li, th or tr (a table row, its cells in `cells`)\ndef mdLines = { String md ->\n    List out = [], buf = []\n    def flush = { if (buf) { out << [t: 'p', v: buf.join(' ').trim()]; buf = [] } }\n    (md ?: '').split(/\\r?\\n/).each { String line ->\n        String s = line.trim()\n        def m\n        if (!s) { flush(); return }\n        if ((m = s =~ /^(#{1,6})\\s+(.*)$/)) { flush(); out << [t: 'h' + Math.min(m[0][1].length(), 3), v: m[0][2].trim()]; return }\n        if (s.startsWith('|')) {\n            flush()\n            List cells = s.replaceAll(/^\\|/, '').replaceAll(/\\|$/, '').split(/\\|/).collect { it.trim() }\n            if (cells && cells.every { it ==~ /:?-{2,}:?/ }) { if (out && out[-1].t == 'tr') out[-1].t = 'th'; return }\n            out << [t: 'tr', v: cells.join(' | '), cells: cells]; return\n        }\n        if ((m = s =~ /^(\\d+)[.)]\\s+(.*)$/)) { flush(); out << [t: 'ol', v: m[0][2], n: m[0][1]]; return }\n        if ((m = s =~ /^[-*+]\\s+(.*)$/)) { flush(); out << [t: 'li', v: m[0][1]]; return }\n        buf << s\n    }\n    flush()\n    out\n}\ndef blockText = { Object b -> Map m = asMap(b); m.content instanceof String ? (String) m.content : str(m.text) }\ndef docLines = { List blocks -> List out = []; blocks.each { out.addAll(mdLines(blockText(it))) }; out }\n// a document's text as paragraphs to compare: a list item keeps its number, a table row reads as its cells\ndef docParas = { List blocks -> docLines(blocks).collect { Map l ->\n    String t = str(l.t) ==~ /h[1-3]/ ? str(l.t) : 'p'\n    String v = str(l.t) == 'ol' ? (str(l.n) + '. ' + bare(str(l.v))) : str(l.t) == 'li' ? ('• ' + bare(str(l.v))) : bare(str(l.v))\n    [t: t, v: v] } }\nString CELL = 'border:1px solid #9a9a9a;padding:4px 8px;vertical-align:top'\ndef linesHtml = { List lines ->\n    StringBuilder sb = new StringBuilder(); String open = ''\n    def close = { if (open) { sb.append('</' + open + '>'); open = '' } }\n    lines.each { Map l ->\n        String t = str(l.t)\n        String want = t == 'ol' ? 'ol' : t == 'li' ? 'ul' : (t == 'tr' || t == 'th') ? 'table' : ''\n        if (want != open) { close(); if (want) { sb.append(want == 'table' ? '<table style=\"border-collapse:collapse;margin:6px 0\">' : ('<' + want + '>')); open = want } }\n        if (t == 'tr' || t == 'th') { String tag = t == 'th' ? 'th' : 'td'\n            sb.append('<tr>' + asList(l.cells).collect { '<' + tag + ' style=\"' + CELL + '\">' + inline(str(it)) + '</' + tag + '>' }.join('') + '</tr>') }\n        else if (t == 'ol' || t == 'li') sb.append('<li>' + inline(str(l.v)) + '</li>')\n        else if (t ==~ /h[1-3]/) sb.append('<' + t + '>' + inline(str(l.v)) + '</' + t + '>')\n        else sb.append('<p>' + inline(str(l.v)) + '</p>')\n    }\n    close()\n    sb.toString()\n}\n// a page Word and the PDF converter both read: the colours of a redline sit on each mark, the only styling they keep\ndef page = { String title, String body -> '<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>' + esc(title) + '</title><style>' +\n    'body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.45;color:#1d1d1f}h1{font-size:18pt}h2{font-size:13pt}h3{font-size:11.5pt}</style></head><body>' +\n    body.replaceAll(/<ins(?=[\\s>])/, '<ins style=\"color:#1e7a4f;text-decoration:underline\"').replaceAll(/<del(?=[\\s>])/, '<del style=\"color:#b3261e;text-decoration:line-through\"') +\n    '</body></html>' }\n\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef pickVersion = { Map d, Object nRaw ->\n    List vs = asList(d.versions).collect { asMap(it) }\n    if (!vs) return [ok: false, error: (str(d.title) ?: 'the document') + ' has no versions yet']\n    int latest = vs.size()\n    int n = num(nRaw) ? (num(nRaw) as int) : latest\n    if (n < 1 || n > latest) return [ok: false, error: 'no version ' + n + ' of ' + str(d.title) + ' (it has ' + latest + ')']\n    Map v = vs[n - 1]\n    boolean text = num(v.docVersion) != null && str(d.artifactId)\n    // the latest text version is the doc as it is now, typing included; an older one is the doc as it was named\n    boolean newestText = text && !(n < latest && ((n..<latest).any { int k -> num(asMap(vs[k]).docVersion) != null }))\n    String path = !text ? '' : ('/api/doc/' + str(d.artifactId) + (newestText ? '' : ('/snapshot?entityVersion=' + (num(v.docVersion) as long))))\n    // LB-561: a version with its own doc (versions[n].artifactId) is signed as that doc stands now (it is locked while out)\n    if (str(v.artifactId)) { text = true; path = '/api/doc/' + str(v.artifactId) }\n    [ok: true, n: n, version: v, isText: text, path: path, isRedline: asList(v.redline) as boolean]\n}\ndef tabBlocks = { Object body -> List tabs = asList(asMap(asMap(body).doc).tabs); tabs ? asList(asMap(tabs[0]).blocks) : [] }\n\nMap it = asMap(binding.hasVariable('item') ? item : null)\nMap d = row(binding.hasVariable('document') ? document : null)\nMap pk = pickVersion(d, it.v)\nMap v = asMap(pk.version)\nString title = (str(it.title) ?: str(d.title) ?: 'Document').replaceAll(/\\.\\w+$/, '') + ' — signed'\nreturn [isText: pk.ok == true && pk.isText == true, path: str(pk.path), file: asMap(v.file), title: title]",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              document: storage4.objects[0],
              item: loop2,
            },
          }, { disableLogging: false });
          // Condition
          if (and(
            eq(groovy3.result.isText, "true"),
          )) {
            // Callable
            const callable = op("callables", "callables_call_automation", {
              automationId: `=IF(ISBLANK(${storage.objects[0].properties.automationIds.doc_api}), "6adf4d01dc9159704c386e3d", ${storage.objects[0].properties.automationIds.doc_api})`,
              runtimeConnections: {},
              synchronous: true,
              parameters: {
                body: {},
                method: "GET",
                path: groovy3.result.path,
              },
              version: "-1",
              executeOnSameVM: false,
            }, { disableLogging: false });
            // Groovy
            const groovy4 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
              output: {
                additionalProperties: false,
                properties: {
                  html: {
                    type: "string",
                  },
                },
                required: [],
                type: "object",
              },
              input: {
                additionalProperties: false,
                properties: {
                  meta: {
                    type: "string",
                  },
                  read: {
                    additionalProperties: true,
                    type: "object",
                  },
                  title: {
                    type: "string",
                  },
                },
                required: [],
                type: "object",
              },
              code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef esc = { String t -> (t ?: '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') }\ndef unesc = { String t -> (t ?: '').replaceAll(/\\\\([\\\\`*_{}\\[\\]()#+\\-.!>|~])/, '$1') }\ndef bare = { String t -> unesc(t).replaceAll(/\\*\\*(.+?)\\*\\*/, '$1').replaceAll(/__(.+?)__/, '$1').replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '$1').replaceAll(/`([^`]+)`/, '$1') }\ndef inline = { String t -> esc(unesc(t)).replaceAll(/\\*\\*(.+?)\\*\\*/, '<strong>$1</strong>').replaceAll(/__(.+?)__/, '<strong>$1</strong>')\n    .replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '<em>$1</em>').replaceAll(/`([^`]+)`/, '<code>$1</code>') }\n// one markdown text as typed lines: t is h1-h3, p, ol, li, th or tr (a table row, its cells in `cells`)\ndef mdLines = { String md ->\n    List out = [], buf = []\n    def flush = { if (buf) { out << [t: 'p', v: buf.join(' ').trim()]; buf = [] } }\n    (md ?: '').split(/\\r?\\n/).each { String line ->\n        String s = line.trim()\n        def m\n        if (!s) { flush(); return }\n        if ((m = s =~ /^(#{1,6})\\s+(.*)$/)) { flush(); out << [t: 'h' + Math.min(m[0][1].length(), 3), v: m[0][2].trim()]; return }\n        if (s.startsWith('|')) {\n            flush()\n            List cells = s.replaceAll(/^\\|/, '').replaceAll(/\\|$/, '').split(/\\|/).collect { it.trim() }\n            if (cells && cells.every { it ==~ /:?-{2,}:?/ }) { if (out && out[-1].t == 'tr') out[-1].t = 'th'; return }\n            out << [t: 'tr', v: cells.join(' | '), cells: cells]; return\n        }\n        if ((m = s =~ /^(\\d+)[.)]\\s+(.*)$/)) { flush(); out << [t: 'ol', v: m[0][2], n: m[0][1]]; return }\n        if ((m = s =~ /^[-*+]\\s+(.*)$/)) { flush(); out << [t: 'li', v: m[0][1]]; return }\n        buf << s\n    }\n    flush()\n    out\n}\ndef blockText = { Object b -> Map m = asMap(b); m.content instanceof String ? (String) m.content : str(m.text) }\ndef docLines = { List blocks -> List out = []; blocks.each { out.addAll(mdLines(blockText(it))) }; out }\n// a document's text as paragraphs to compare: a list item keeps its number, a table row reads as its cells\ndef docParas = { List blocks -> docLines(blocks).collect { Map l ->\n    String t = str(l.t) ==~ /h[1-3]/ ? str(l.t) : 'p'\n    String v = str(l.t) == 'ol' ? (str(l.n) + '. ' + bare(str(l.v))) : str(l.t) == 'li' ? ('• ' + bare(str(l.v))) : bare(str(l.v))\n    [t: t, v: v] } }\nString CELL = 'border:1px solid #9a9a9a;padding:4px 8px;vertical-align:top'\ndef linesHtml = { List lines ->\n    StringBuilder sb = new StringBuilder(); String open = ''\n    def close = { if (open) { sb.append('</' + open + '>'); open = '' } }\n    lines.each { Map l ->\n        String t = str(l.t)\n        String want = t == 'ol' ? 'ol' : t == 'li' ? 'ul' : (t == 'tr' || t == 'th') ? 'table' : ''\n        if (want != open) { close(); if (want) { sb.append(want == 'table' ? '<table style=\"border-collapse:collapse;margin:6px 0\">' : ('<' + want + '>')); open = want } }\n        if (t == 'tr' || t == 'th') { String tag = t == 'th' ? 'th' : 'td'\n            sb.append('<tr>' + asList(l.cells).collect { '<' + tag + ' style=\"' + CELL + '\">' + inline(str(it)) + '</' + tag + '>' }.join('') + '</tr>') }\n        else if (t == 'ol' || t == 'li') sb.append('<li>' + inline(str(l.v)) + '</li>')\n        else if (t ==~ /h[1-3]/) sb.append('<' + t + '>' + inline(str(l.v)) + '</' + t + '>')\n        else sb.append('<p>' + inline(str(l.v)) + '</p>')\n    }\n    close()\n    sb.toString()\n}\n// a page Word and the PDF converter both read: the colours of a redline sit on each mark, the only styling they keep\ndef page = { String title, String body -> '<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>' + esc(title) + '</title><style>' +\n    'body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.45;color:#1d1d1f}h1{font-size:18pt}h2{font-size:13pt}h3{font-size:11.5pt}</style></head><body>' +\n    body.replaceAll(/<ins(?=[\\s>])/, '<ins style=\"color:#1e7a4f;text-decoration:underline\"').replaceAll(/<del(?=[\\s>])/, '<del style=\"color:#b3261e;text-decoration:line-through\"') +\n    '</body></html>' }\n\nMap rd = asMap(binding.hasVariable('read') ? read : null)\nString title = str(binding.hasVariable('title') ? title : null)\nString meta = str(binding.hasVariable('meta') ? meta : null)\nList tabs = asList(asMap(asMap(rd.body).doc).tabs)\nString body = linesHtml(docLines(tabs ? asList(asMap(tabs[0]).blocks) : []))\nreturn [html: page(title, body + '<p style=\"margin-top:28px;border-top:1px solid #9a9a9a;padding-top:8px;font-size:9.5pt;color:#555\">' + esc(meta) + '</p>')]",
              compile_static: false,
              captureStdOutput: false,
              parameters: {
                meta: loop2.meta,
                read: callable,
                title: groovy3.result.title,
              },
            }, { disableLogging: false });
            // Utility
            utility = op("utility_by_unifyapps", "utility_by_unifyapps_convert_html_to_pdf", {
              fileName: `${groovy3.result.title}.pdf`,
              usePlaywright: false,
              keepExactFileName: true,
              htmlString: groovy4.result.html,
            }, { onError: "CONTINUE", disableLogging: false });
          }
          // Groovy
          const groovy5 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              additionalProperties: false,
              properties: {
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
                made: {
                  additionalProperties: true,
                  type: "object",
                },
                own: {
                  additionalProperties: true,
                  type: "object",
                },
              },
              required: [],
              type: "object",
            },
            code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nMap a = asMap(binding.hasVariable('made') ? made : null)\nMap b = asMap(binding.hasVariable('own') ? own : null)\nreturn [file: str(a.source) ? a : b]",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              made: utility.fileDetails,
              own: groovy3.result.file,
            },
          }, { disableLogging: false });
          // Groovy
          const groovy6 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              additionalProperties: false,
              properties: {
                action: {
                  type: "string",
                },
                activities: {
                  items: {
                    additionalProperties: true,
                    type: "object",
                  },
                  type: "array",
                },
                create: {
                  additionalProperties: true,
                  type: "object",
                },
                documentId: {
                  type: "string",
                },
                updates: {
                  items: {
                    additionalProperties: true,
                    type: "object",
                  },
                  type: "array",
                },
                versionN: {
                  type: "integer",
                },
              },
              required: [],
              type: "object",
            },
            input: {
              additionalProperties: false,
              properties: {
                docs: {
                  items: {
                    additionalProperties: true,
                    type: "object",
                  },
                  type: "array",
                },
                named: {
                  additionalProperties: true,
                  type: "object",
                },
                params: {
                  additionalProperties: true,
                  type: "object",
                },
                userId: {
                  type: "string",
                },
                userName: {
                  type: "string",
                },
              },
              required: [],
              type: "object",
            },
            code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\n// the request's document gets this as its next version, or is created with it; one Activity line says so\nMap p = asMap(binding.hasVariable('params') ? params : null)\nList found = asList(binding.hasVariable('docs') ? docs : null).collect { asMap(it) }\nMap named = asMap(asMap(binding.hasVariable('named') ? named : null).body)\nString userId = str(binding.hasVariable('userId') ? userId : null)\nString userName = str(binding.hasVariable('userName') ? userName : null)\nlong now = nowMs()\nString whose = str(p.whose) ?: 'clavia'\nString vname = str(p.name) ?: (whose == 'theirs' ? 'Their version' : whose == 'ours' ? 'Our version' : 'Clavia’s draft')\nMap by = whose == 'clavia' ? [name: 'Clavia'] : [userId: userId, name: userName]\nif (whose == 'clavia' && str(p.agentCase) && userId) by = [name: 'Clavia', agent: true, onBehalfOf: [userId: userId, name: userName]]\nMap doc = found ? found[0] : null\nMap dp = doc ? asMap(doc.properties) : [:]\nList vs = doc ? asList(dp.versions).collect { asMap(it) } : []\nint n = vs.size() + 1\nMap version = [n: n, name: vname, whose: whose, by: by, at: now]\nif (num(named.entityVersion) != null) { version.docVersion = num(named.entityVersion) as long; version.revision = num(named.revision) != null ? (num(named.revision) as long) : null }\n['file', 'changes', 'cmp', 'redline', 'note', 'signedCopy'].each { String k -> Object v = p[k]; if (v instanceof Map ? !((Map) v).isEmpty() : (v instanceof List ? !((List) v).isEmpty() : str(v))) version[k] = v }\nif (p.pdf == true || str(p.pdf) == 'true') version.pdf = true\nString title = str(p.title) ?: str(dp.title) ?: 'Document'\nString action = doc ? 'update' : (str(p.requestId) ? 'create' : 'none')\nList updates = doc ? [[actionType: 'SET', fieldName: 'properties.versions', setValue: vs + [version]],\n                      [actionType: 'SET', fieldName: 'properties.currentVersion', setValue: n]] : []\nif (doc && str(p.artifactId) && str(p.artifactId) != str(dp.artifactId)) updates << [actionType: 'SET', fieldName: 'properties.artifactId', setValue: str(p.artifactId)]\nMap create = doc ? [:] : [requestId: str(p.requestId), title: title, kind: str(p.kind) == 'comparison' ? 'comparison' : 'document',\n                          source: whose, shared: false, currentVersion: 1, locked: false, removed: false, versions: [version]]\n// a comparison or a PDF has no doc\nif (create && str(p.artifactId)) create.artifactId = str(p.artifactId)\nString requestId = doc ? str(dp.requestId) : str(p.requestId)\nString what = (whose == 'clavia' ? 'published' : 'added') + ' v' + n + ' of ' + title + (vname ? (': ' + vname) : '') + (str(p.note) ? (' (' + str(p.note) + ')') : '')\nList acts = requestId ? [[requestId: requestId, who: by, ev: 'version', at: now, what: what, ref: [docId: doc ? str(doc.id) : null, v: n]]] : []\nreturn [action: action, updates: updates, create: create, activities: acts, documentId: doc ? str(doc.id) : '', versionN: n]",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              docs: storage4.objects.map((v) => v),
              named: {},
              params: {
                file: groovy5.result.file,
                name: "Signed copy",
                note: loop2.meta,
                pdf: true,
                signedCopy: loop2.envelopeId,
                whose: "clavia",
              },
              userId: RUN.userId,
              userName: USER.name,
            },
          }, { disableLogging: false });
          // Condition
          if (and(
            eq(groovy6.result.action, "update"),
          )) {
            // Storage
            op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
              recordId: groovy6.result.documentId,
              writeThroughSessionVariables: false,
              object_type: "legal_document",
              skipIfBlank: false,
              skipPermissionCheck: false,
              updateFields: groovy6.result.updates.map((v) => ({
                actionType: v.actionType,
                fieldName: v.fieldName,
                setValue: v.setValue,
              })),
              skipSchemaValidation: true,
              unsetIfNull: false,
            }, { disableLogging: false });
          } else {
            // Storage
            storage5 = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
              useRawPayload: true,
              rawPayload: groovy6.result.create,
              writeThroughSessionVariables: false,
              inlineRefresh: false,
              object_type: "legal_document",
              skipIfBlank: false,
              skipSchemaValidation: false,
              useUuid: false,
              batching: false,
            }, { disableLogging: false });
          }
          // Storage
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
            useRawPayload: false,
            object_type: "legal_activity",
            records: groovy6.result.activities.map((v) => ({
              at: v.at,
              attachments: {
                items: v.attachments[0],
                source: v.attachments,
                "ua:type": "mappedArray",
              },
              contractId: v.contractId,
              ev: v.ev,
              internal: v.internal,
              mentions: {
                items: v.mentions[0],
                source: v.mentions,
                "ua:type": "mappedArray",
              },
              msg: v.msg,
              ref: v.ref,
              replyTo: v.replyTo,
              requestId: v.requestId,
              rule: v.rule,
              to: v.to,
              via: v.via,
              what: v.what,
              who: v.who,
            })),
            skipIfBlank: false,
            skipUpdate: false,
            skipSchemaValidation: false,
          }, { disableLogging: false });
          // Groovy
          op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              additionalProperties: false,
              properties: {
                documentId: {
                  type: "string",
                },
              },
              required: [],
              type: "object",
            },
            input: {
              additionalProperties: false,
              properties: {
                created: {
                  type: "string",
                },
                existing: {
                  type: "string",
                },
              },
              required: [],
              type: "object",
            },
            code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nString a = str(binding.hasVariable('existing') ? existing : null)\nString b = str(binding.hasVariable('created') ? created : null)\nreturn [documentId: a ?: b]",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              created: storage5.id,
              existing: groovy6.result.documentId,
            },
          }, { disableLogging: false });
        }
      }
      // Storage
      const storage6 = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_request",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        id: t.requestId,
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Callable
      op("callables", "callables_call_automation", {
        automationId: "6af6f0e9f3a78544d06d173a",
        runtimeConnections: {},
        synchronous: false,
        parameters: {
          envelopeId: groovy2.result.envelopeId,
          op: "add-clavia",
          requestId: t.requestId,
        },
        version: "-1",
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        envelopeId: groovy2.result.envelopeId,
        error: "",
        ok: true,
        request: storage6.properties,
      };
    } else {
      // Callable
      return {
        error: groovy2.result.error,
        ok: false,
      };
    }
  },
);
