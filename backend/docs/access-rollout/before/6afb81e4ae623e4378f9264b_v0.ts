import { automation, callable, op, RUN, TRIGGER, and, eq, exists, ne } from "@ua/automations";

export default automation(
  {
    name: "Legal Repository | Filing (QA app binding, LB-862)",
    description: "LB-862: read only. The Repository filings of one DocuSign envelope's signed documents (legal_repository_import), for the signed card's Open in Repository. Legal team only. Writes nothing.",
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
          ok: {
            type: "boolean",
          },
          error: {
            type: "string",
          },
          forbidden: {
            type: "boolean",
          },
          filings: {
            description: "The Repository filings of the envelope's signed documents, one per document: requestDocumentId, state (in-process | added | not-added | gone), step, reason, repositoryDocumentId, documentName",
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
      setup: {
        additionalProperties: false,
        properties: {
          envelopeId: {
            title: "DocuSign's envelope id (legal_request.envelopes[].docusign.envelopeId), as the filings store it",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
    }),
  },
  (t) => {
    // Storage by UnifyApps
    const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // Standard entities
    const standardEntities = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${storageByUnifyapps.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storageByUnifyapps.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Standard entities
    const standardEntities2 = op("standard_entities", "standard_entities_fetch_user", {
      fetchBy: "id",
      applicationId: `=IF(ISBLANK(${storageByUnifyapps.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storageByUnifyapps.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          admin: {
            type: "string",
          },
          deny: {
            type: "string",
          },
          error: {
            type: "string",
          },
          uid: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          anon: {
            type: "string",
          },
          legalAccess: {
            additionalProperties: true,
            type: "object",
          },
          me: {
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
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form',\n             notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']\ndef SOURCES = ['device-upload': 'Device upload', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', clavia: 'Clavia']\ndef STATUS = [active: 'Active', expired: 'Expired', terminated: 'Terminated']\ndef RENEWAL = [auto: 'Auto', manual: 'Manual', none: 'None']\ndef STEPS = [reading: 'Reading files', 'recognising-text': 'Recognising text in scans', 'checking-signatures': 'Checking signatures',\n             'checking-duplicates': 'Checking for duplicates', matching: 'Matching type and counterparty', extracting: 'Extracting fields']\ndef REASONS = ['not-signed': 'Not signed by all parties', unreadable: 'Could not be read']\ndef DOC_FIELD_NAMES = ['counterparty', 'type', 'status', 'end date', 'renewal', 'signed date', 'last renewal', 'last updated', 'source']\ndef day = { Object x -> String t = str(x); if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null; try { return LocalDate.parse(t) } catch (Exception e) { return null } }\n// \"today\" is the person's own date (the browser sends it); a run with none uses UTC's\ndef todayOf = { Object x -> day(x) ?: LocalDate.now(ZoneOffset.UTC) }\ndef MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']\ndef shown = { Object x -> LocalDate d = (x instanceof LocalDate) ? (LocalDate) x : day(x); d == null ? '' : (d.dayOfMonth + ' ' + MON[d.monthValue - 1] + ' ' + d.year) }\n// in force on its End date itself, Expired from the day after, unless it renews by itself\ndef isExpired = { Map d, LocalDate today -> LocalDate e = day(d.endDate); e != null && e.isBefore(today) && str(d.renewal) != 'auto' && day(d.terminatedOn) == null }\ndef statusOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }\n// \"Auto-renewed on <date>\": the latest anniversary of the End date before today, the End date itself the first\ndef lastRenewalOn = { Map d, LocalDate today ->\n    LocalDate e = day(d.endDate)\n    if (str(d.renewal) != 'auto' || e == null || !e.isBefore(today) || day(d.terminatedOn) != null) return null\n    LocalDate a = e\n    for (int k = 1; k < 2000; k++) { LocalDate n = e.plusYears(k); if (!n.isBefore(today)) break; a = n }\n    a\n}\n// the day a document's 7 years start; none while it stays in force (Auto, or no End date)\ndef endDayOf = { Map d ->\n    LocalDate t = day(d.terminatedOn), e = day(d.endDate), off = day(d.autoRenewalEndedOn)\n    if (t != null && (isOn(d.terminatedWhileInForce) || e == null)) return t\n    if (off != null) return off\n    if (e != null && (t != null || str(d.renewal) != 'auto')) return e.plusDays(1)\n    null\n}\ndef pastSeven = { Map d, LocalDate today -> LocalDate s = endDayOf(d); s != null && !today.isBefore(s.plusYears(7)) }\ndef pastRetention = { Map d, LocalDate today, long now -> pastSeven(d, today) && !(num(d.eraseNotBefore) != null && ((num(d.eraseNotBefore) as long) > now)) }\n// a document's counterparty names, free text in the order kept (a row from before the list holds its one name); a name with no\n// letter or digit (\"-\") is no name\ndef cpNames = { Map d ->\n    def ok = { String x -> (x =~ /[\\p{L}\\p{N}]/).find() }\n    List l = asList(d.counterpartyNames).collect { str(it).replaceAll(/\\s+/, ' ').trim() }.findAll { ok(it) }\n    String one = str(d.counterpartyName).replaceAll(/\\s+/, ' ').trim()\n    (l || !ok(one)) ? l : [one]\n}\n// who may see a document and how: Legal Admins and its owner edit it (fields, Delete, Share); its Viewers, and every Legal user while\n// General access is Everyone, only view it (open, read, download); nobody else sees it. No General access stored is Restricted.\ndef idsIn = { Object o ->\n    if (o instanceof String && str(o).startsWith('[')) {\n        try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n    }\n    (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\ndef legalIdsOf = { Object legalAccess ->\n    List ids = asList(asMap(legalAccess).legalRoleIds).collect { str(it) }.findAll { it }\n    ids ?: ['6ae6e7c2bb03e47586493e1f', '66f6619ee1b7374cd11869e1', '69d62dc61f85b1915f7de6fd']\n}\ndef accessOf = { Map d, String uid, Object admin ->\n    if (str(admin) == 'yes' || isOn(admin)) return 'editor'\n    if (uid && str(d.owner) == uid) return 'editor'\n    if (uid && asList(d.sharedWith).collect { str(it) }.contains(uid)) return 'viewer'\n    str(d.generalAccess) == 'everyone' ? 'viewer' : ''\n}\ndef view = { Map d, LocalDate today ->\n    String st = statusOf(d, today); LocalDate lr = lastRenewalOn(d, today); List cps = cpNames(d)\n    [id: str(d.id), name: str(d.name), counterparty: cps ? cps[0] : '', counterparties: cps, type: str(d.documentType) ?: 'other',\n     typeLabel: TYPES[str(d.documentType)] ?: 'Other', status: st, statusLabel: STATUS[st], terminatedOn: str(d.terminatedOn),\n     endDate: str(d.endDate), renewal: str(d.renewal), renewalLabel: RENEWAL[str(d.renewal)] ?: '', signedDate: str(d.signedDate),\n     lastRenewalOn: lr ? lr.toString() : '', lastRenewal: lr ? ('Auto-renewed on ' + shown(lr)) : '',\n     lastUpdated: num(d.lastUpdated) != null ? (num(d.lastUpdated) as long) : null, createdOn: num(d.createdOn) != null ? (num(d.createdOn) as long) : null,\n     source: str(d.source), sourceLabel: SOURCES[str(d.source)] ?: '', fileFormat: str(d.fileFormat)]\n}\n// counterparty names: case and spaces aside (exact), and punctuation and legal-form endings aside (approximate)\ndef norm = { Object x -> str(x).replaceAll(/\\s+/, ' ').toLowerCase() }\n// legal-form endings, by family: two names whose endings are of different families (Corp and GmbH) are different entities\ndef FORMS = [ltd: 'ltd', limited: 'ltd', inc: 'inc', incorporated: 'inc', llc: 'llc', llp: 'llp', lp: 'lp', plc: 'plc', gmbh: 'gmbh', ag: 'ag',\n             sa: 'sa', sas: 'sas', sarl: 'sarl', bv: 'bv', nv: 'nv', pvt: 'pvt', private: 'pvt', pte: 'pte', pty: 'pty', corp: 'corp', corporation: 'corp',\n             co: 'co', company: 'co', kk: 'kk', oy: 'oy', oyj: 'oy', ab: 'ab', as: 'as', aps: 'aps', spa: 'spa', srl: 'srl', sl: 'sl', ug: 'ug', kg: 'kg',\n             se: 'se', lda: 'lda', sro: 'sro']\ndef words = { Object x -> (norm(x).replace('&', ' and ').replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it } }\ndef core = { Object x -> List w = words(x); while (w.size() > 1 && FORMS.containsKey(w[-1])) w = w[0..-2]; w.join(' ') }\ndef formsOf = { Object x -> List w = words(x); Set f = [] as Set; while (w.size() > 1 && FORMS.containsKey(w[-1])) { f << FORMS[w[-1]]; w = w[0..-2] }; f }\ndef lev = { String a, String b ->\n    int[] prev = new int[b.length() + 1]; int[] cur = new int[b.length() + 1]\n    for (int j = 0; j <= b.length(); j++) prev[j] = j\n    for (int i = 1; i <= a.length(); i++) {\n        cur[0] = i\n        for (int j = 1; j <= b.length(); j++) cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1))\n        int[] t = prev; prev = cur; cur = t\n    }\n    prev[b.length()]\n}\n// approximately the same name: equal once case, punctuation, spaces and endings like Ltd or Inc are left aside, or at most\n// 1 letter apart at any length (2 for 8 letters or more) with the same numbers in both; endings of two different families never match\ndef digitRuns = { String s -> (s =~ /\\d+/).collect { it.toString() } }\ndef nearName = { Object x, Object y ->\n    String a = core(x).replace(' ', ''), b = core(y).replace(' ', '')\n    if (!a || !b) return false\n    Set fa = formsOf(x), fb = formsOf(y)\n    if (fa && fb && fa != fb) return false\n    if (a == b) return true\n    // a letter in a one-character name is no typo; numbers never differ (\"Globex QA0010\" is not \"Globex QA0103\")\n    int n = Math.min(a.length(), b.length())\n    if (n < 2 || Math.abs(a.length() - b.length()) > 2 || digitRuns(a) != digitRuns(b)) return false\n    lev(a, b) <= (n >= 8 ? 2 : 1)\n}\n// a value still close to what was read: at least 70% alike once case and spaces are aside (letters changed at most 30% of the longer)\ndef closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y || (x && y && lev(x, y) * 10 <= Math.max(x.length(), y.length()) * 3) }\ndef fileOut = { Object f -> Map m = asMap(f); m.findAll { k, x -> k in ['name', 'source', 'sourceType', 'fileType', 'fileFormat', 'mimeType', 'size', 'url'] } }\n// one set of counterparty names, as kept and whatever their order: what a duplicate shares with the document it copies (no two\n// spellings are matched, so \"Acme Corp\" and \"ACME Corp.\" are two counterparties)\ndef namesKey = { List ns -> (ns.unique(false).sort(false) as List).join('\\u0001') }\n// a file's name without its extension, as a document is named\ndef stem = { Object f -> String n = str(f); n.contains('.') ? n.substring(0, n.lastIndexOf('.')) : n }\n// each person's Delete is a hold of its own, {id, by, until}; a document held under the single deleteHoldId has one, by nobody known\ndef holdsOf = { Map d -> List hs = asList(d.deleteHolds).collect { asMap(it) }.findAll { str(it.id) }\n    (!hs && str(d.deleteHoldId)) ? [[id: str(d.deleteHoldId), by: '', until: 0]] : hs }\n// a held document is gone at once for whoever pressed Delete, and for everyone once that person's Undo time is over; marked for the\n// retention erase (held with no hold), or held by nobody known, it is gone for everyone\ndef heldFor = { Map d, String uid, long now ->\n    // a document waiting for its upload to end is on no list yet, for anyone\n    if (isOn(d.waiting)) return true\n    if (num(d.deleteHeldAt) == null) return false\n    List hs = holdsOf(d)\n    !hs || hs.any { Map h -> !str(h.by) || str(h.by) == uid || now >= ((num(h.until) ?: 0) as long) }\n}\n\n// who counts as legal on this tenant: legal_intake_settings.legalAccess, else the ids the other gated callables fall back to\nMap acc = asMap(v('legalAccess'))\nList ids = legalIdsOf(acc)\n// in a run the roles step answers a Set, which asList would drop\nList mine = idsIn(asMap(v('roles')).userRoles)\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nboolean legal = signedIn && ids.any { it in mine }\n// a Legal Admin is on the Legal team and holds its Teams by Roles Admin role (the app's isLegalAdmin)\nString team = str(acc.legalTeamId) ?: '6ae6e719bb03e47586493e1c', teamAdmin = str(acc.teamAdminRoleId) ?: '6ae6e7c19bb47a32e2e9219a'\nList groups = idsIn(asMap(v('me')).userGroups)\nboolean admin = legal && groups.contains(team) && mine.contains(teamAdmin)\nreturn [deny: legal ? 'no' : 'yes', uid: uid, admin: admin ? 'yes' : 'no',\n        error: !signedIn ? 'Sign in to use the Repository.' : (legal ? '' : 'Only the legal team can use the Repository.')]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        legalAccess: storageByUnifyapps.objects[0].properties.legalAccess,
        me: standardEntities2,
        roles: standardEntities,
        userId: RUN.userId,
      },
    }, { disableLogging: false });
    // Legal team only
    if (and(
      eq(groovy.result.deny, "yes"),
    )) {
      // Callable
      return {
        error: groovy.result.error,
        filings: [],
        forbidden: true,
        ok: false,
      };
    } else {
      // An envelope id?
      if (and(
        exists(t.envelopeId),
        ne(t.envelopeId, ""),
      )) {
        // The filings of the envelope's signed documents
        const theFilingsOfThe = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_envelopeId", t.envelopeId),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "legal_repository_import",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            limit: 500,
            paginateBy: "OFFSET",
          },
          fields: [
            "id",
            "properties.requestDocumentId",
            "properties.state",
            "properties.step",
            "properties.reason",
            "properties.repositoryDocumentId",
            "properties.documentName",
          ],
          includeTotalCount: false,
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        }, { disableLogging: false });
        // Callable
        return {
          error: "",
          filings: theFilingsOfThe.objects.map((v) => ({
            documentName: v.properties.documentName,
            reason: v.properties.reason,
            repositoryDocumentId: v.properties.repositoryDocumentId,
            requestDocumentId: v.properties.requestDocumentId,
            state: v.properties.state,
            step: v.properties.step,
          })),
          forbidden: false,
          ok: true,
        };
      } else {
        // Callable
        return {
          error: "Give the envelope's DocuSign id.",
          filings: [],
          ok: false,
        };
      }
    }
  },
);
