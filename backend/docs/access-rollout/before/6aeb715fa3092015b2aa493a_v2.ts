import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "Legal Document | Propose Edits",
    description: "LB-461. Clavia's tool to propose edits to a request's document: each edit lands in the live document as a tracked change in Clavia's name (del + ins) for a lawyer to accept or reject. Legal or Admin callers only; never changes words outright.",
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
          ok: {
            type: "boolean",
          },
          error: {
            type: "string",
          },
          applied: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          refused: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          documentId: {
            type: "string",
          },
          version: {
            type: "integer",
          },
          revision: {
            type: "integer",
          },
          title: {
            type: "string",
          },
          requestKey: {
            type: "string",
          },
          requestId: {
            type: "string",
          },
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          documentId: {
            type: "string",
            title: "Document",
            description: "The legal_document record id of the request's document.",
          },
          edits: {
            type: "array",
            title: "Edits",
            description: "The changes to propose, at most 25. Each: find = the exact words now in the document, enough of them to be in one place only; replace = the new words ('' deletes them); why = optional reason.",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                find: {
                  type: "string",
                },
                replace: {
                  type: "string",
                },
                why: {
                  type: "string",
                },
              },
              required: [
                "find",
                "replace",
              ],
            },
          },
          version: {
            type: "integer",
            title: "Version",
            description: "Optional. The version being edited; only the newest can be edited. Leave out for the newest.",
          },
        },
        required: [
          "documentId",
          "edits",
        ],
      },
    }),
  },
  (t) => {
    let docApiEveryChange;

    // Who is asking: their app roles
    const whoIsAskingTheir = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: "",
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // The document record
    const theDocumentRecord = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.documentId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The document's request (its RQ number)
    const theDocumentSRequest = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: theDocumentRecord.properties.requestId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Check the caller is legal, the input, and that the document can be edited
    const checkTheCallerIs = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          ok: {
            type: "boolean",
          },
          error: {
            type: "string",
          },
          code: {
            type: "string",
          },
          artifactId: {
            type: "string",
          },
          n: {
            type: "integer",
          },
          title: {
            type: "string",
          },
          requestKey: {
            type: "string",
          },
          requestId: {
            type: "string",
          },
        },
        required: [],
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          roles: {
            type: "array",
            items: {
              type: "string",
            },
          },
          userId: {
            type: "string",
          },
          documentId: {
            type: "string",
          },
          document: {
            type: "object",
            additionalProperties: true,
          },
          request: {
            type: "object",
            additionalProperties: true,
          },
          edits: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          version: {
            type: "integer",
          },
        },
        required: [],
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue(); try { return Double.parseDouble(v.toString().trim()) } catch (Exception e) { return null } }\n\n// LB-461: only the legal side may ask Clavia to edit a document (the same role check as Legal Document | SharePoint)\n// Legal 6ae6e7c2bb03e47586493e1f; Admin 6ae5d9479bb47a32e2e92165 and 6ae6e7c19bb47a32e2e9219a\nSet LEGAL_ROLES = ['6ae6e7c2bb03e47586493e1f', '6ae5d9479bb47a32e2e92165', '6ae6e7c19bb47a32e2e9219a'] as Set\nString me = str(binding.hasVariable('userId') ? userId : null)\nList myRoles = asList(binding.hasVariable('roles') ? roles : null).collect { str(it) }\nboolean legal = me != '' && me != '-1' && myRoles.any { it in LEGAL_ROLES }\nMap known = [title: '', requestKey: '', requestId: '']\ndef fail = { String e, String c -> [ok: false, error: e, code: c, artifactId: '', n: 0] + known }\nif (!legal) return fail('Only the legal team can ask Clavia to edit a document.', 'not-legal')\n\nString docId = str(binding.hasVariable('documentId') ? documentId : null)\nif (!(docId ==~ /^[A-Za-z0-9_]{1,64}$/)) return fail('documentId is required.', 'bad-input')\nList eds = asList(binding.hasVariable('edits') ? edits : null)\nif (!eds) return fail('edits is required: a list of { find, replace }.', 'bad-input')\nif (eds.size() > 25) return fail('At most 25 edits at a time.', 'bad-input')\n\nMap rec = asMap(binding.hasVariable('document') ? document : null)\nMap d = asMap(rec.properties)\nif (!str(rec.id) || rec.deleted == true || d.removed == true) return fail('No such document.', 'not-found')\n// the request this document belongs to, so the app can link from a chat to it (LB-461)\nMap rq = asMap(binding.hasVariable('request') ? request : null)\nString rqId = str(d.requestId)\nknown = [title: str(d.title), requestKey: str(rq.id) == rqId && rqId ? str(asMap(rq.properties).number) : '', requestId: rqId]\nif (str(d.kind) == 'comparison') return fail('A comparison cannot be edited; edit the document itself.', 'comparison')\nList vs = asList(d.versions).collect { asMap(it) }\nint n = num(d.currentVersion) != null ? (num(d.currentVersion) as int) : vs.size()\nif (n < 1 || n > vs.size()) return fail(str(d.title) + ' has no version yet.', 'no-version')\nMap cur = vs[n - 1]\nObject rl = cur.redline\nif ((rl instanceof Map && !((Map) rl).isEmpty()) || (!(rl instanceof Map) && str(rl) != '')) return fail('A redline cannot be edited; edit the document itself.', 'comparison')\n// out for signature or signed: read only (the same test Legal Document | SharePoint uses)\nif (d.locked == true || str(cur.signedCopy) != '' || cur.pdf == true) return fail(str(d.title) + ' is out for signature or signed, so it cannot be changed.', 'locked')\nObject askedV = binding.hasVariable('version') ? version : null\nif (str(askedV) != '' && num(askedV) != null && (num(askedV) as int) != n) return fail('Only the newest version (v' + n + ') of ' + str(d.title) + ' can be edited.', 'not-newest')\nif (!str(d.artifactId)) return fail(str(d.title) + ' has no editable text (it is a file only).', 'no-doc')\nreturn [ok: true, error: '', code: '', artifactId: str(d.artifactId), n: n] + known\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        roles: whoIsAskingTheir.userRoles.map((v) => v),
        userId: RUN.userId,
        documentId: t.documentId,
        document: theDocumentRecord,
        request: theDocumentSRequest,
        edits: t.edits.map((v) => v),
        version: t.version,
      },
    }, { disableLogging: false });
    // Refused: nothing is changed
    if (and(
      eq(checkTheCallerIs.result.ok, "false"),
    )) {
      // Callable
      return {
        ok: false,
        error: checkTheCallerIs.result.error,
        applied: [],
        refused: [],
        documentId: t.documentId,
        version: checkTheCallerIs.result.n,
        revision: 0,
        title: checkTheCallerIs.result.title,
        requestKey: checkTheCallerIs.result.requestKey,
        requestId: checkTheCallerIs.result.requestId,
      };
    }
    // Doc API: the blocks' markdown
    const docApiTheBlocks = op("callables", "callables_call_automation", {
      automationId: "6adf4d01dc9159704c386e3d",
      runtimeConnections: {},
      synchronous: true,
      parameters: {
        body: {},
        method: "GET",
        path: `/api/doc/${checkTheCallerIs.result.artifactId}`,
      },
      version: "-1",
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Doc API: the outline (block ids, hashes, plain text)
    const docApiTheOutline = op("callables", "callables_call_automation", {
      automationId: "6adf4d01dc9159704c386e3d",
      runtimeConnections: {},
      synchronous: true,
      parameters: {
        body: {},
        method: "GET",
        path: `/api/doc/${checkTheCallerIs.result.artifactId}/outline`,
      },
      version: "-1",
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Find each edit's words and mark them as Clavia's tracked change
    const findEachEditS = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          ok: {
            type: "boolean",
          },
          error: {
            type: "string",
          },
          hasOps: {
            type: "boolean",
          },
          path: {
            type: "string",
          },
          body: {
            type: "object",
            additionalProperties: true,
          },
          applied: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          refused: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          plan: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          revision: {
            type: "integer",
          },
        },
        required: [],
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          doc: {
            type: "object",
            additionalProperties: true,
          },
          outline: {
            type: "object",
            additionalProperties: true,
          },
          edits: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          artifactId: {
            type: "string",
          },
        },
        required: [],
      },
      code: "import java.util.regex.Matcher\nimport java.util.regex.Pattern\n\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue(); try { return Double.parseDouble(v.toString().trim()) } catch (Exception e) { return null } }\n\n// typed words as the app writes them (app/src/data/liveDocMd.ts escMd): a no-break space is a space, and \\ ` * _ [ ] ~ < are escaped\nString ESC = '\\\\`*_[]~<'\ndef escMd = { String s ->\n    StringBuilder b = new StringBuilder()\n    for (char ch : s.toCharArray()) {\n        char c = ch == ((char) 0xA0) ? ((char) 32) : ch\n        if (ESC.indexOf((int) c) >= 0) b.append('\\\\')\n        b.append(c)\n    }\n    b.toString()\n}\n// the words as they can appear in a block's markdown: a character the app escapes only as escaped, other punctuation with or without a backslash\ndef wordsPattern = { String s ->\n    StringBuilder b = new StringBuilder()\n    for (char c : s.toCharArray()) {\n        String q = Pattern.quote(String.valueOf(c))\n        if (ESC.indexOf((int) c) >= 0) b.append(Pattern.quote('\\\\' + c))\n        else if ((c >= ((char) 33) && c <= ((char) 47)) || (c >= ((char) 58) && c <= ((char) 64)) || (c >= ((char) 91) && c <= ((char) 96)) || (c >= ((char) 123) && c <= ((char) 126))) b.append('(?:\\\\\\\\)?').append(q)\n        else b.append(q)\n    }\n    Pattern.compile(b.toString())\n}\ndef countIn = { String hay, String needle -> int k = 0; int i = hay.indexOf(needle); while (i >= 0) { k++; i = hay.indexOf(needle, i + needle.length()) }; k }\n\nMap docRes = asMap(asMap(binding.hasVariable('doc') ? doc : null))\nMap outRes = asMap(asMap(binding.hasVariable('outline') ? outline : null))\nMap docBody = asMap(docRes.body)\nMap outBody = asMap(outRes.body)\nList eds = asList(binding.hasVariable('edits') ? edits : null).collect { asMap(it) }\nString aid = str(binding.hasVariable('artifactId') ? artifactId : null).trim()\nlong now = System.currentTimeMillis()\nList refused = []\nList applied = []\nif (docRes.ok != true || outRes.ok != true || !asList(outBody.blocks)) {\n    String why = str(docRes.error) ?: str(outRes.error) ?: 'the document is empty'\n    return [ok: false, error: 'Clavia could not read the document: ' + why.take(300), hasOps: false, path: '', body: [:], applied: [], refused: [], plan: [], revision: 0]\n}\nlong rev = num(outBody.revision) != null ? (num(outBody.revision) as long) : 0L\nList outBlocks = asList(outBody.blocks).collect { asMap(it) }.findAll { str(it.id) }\nMap mdById = [:]\nasList(asMap(docBody.doc).tabs).each { Object tb -> asList(asMap(tb).blocks).each { Object bk -> Map m = asMap(bk); if (str(m.id)) mdById[str(m.id)] = str(m.content) } }\n\nString ATTRS = ' data-by=\"0\" data-name=\"Clavia\" data-at=\"' + now + '\" data-kind=\"clavia\"'\nMap newMd = [:]       // block id -> its markdown with every edit so far\nMap plannedBy = [:]   // block id -> the edits written into it\nList order = []\neds.each { Map e ->\n    String find = str(e.find)\n    String repl = str(e.replace).replaceAll(/\\r?\\n/, ' ')\n    Map out = [find: find, replace: repl]\n    if (!find.trim()) { refused << [find: find, reason: 'find is empty']; return }\n    if (find.length() > 2000 || repl.length() > 5000) { refused << [find: find, reason: 'the words are too long for one change']; return }\n    if (find == repl) { refused << [find: find, reason: 'the new words are the same as the old ones']; return }\n    // the words must be in exactly one place in the whole document's plain text\n    int total = 0\n    List hits = []\n    outBlocks.each { Map b -> int k = countIn(str(b.text), find); if (k > 0) { total += k; hits << b } }\n    if (total == 0) { refused << [find: find, reason: 'those words are not in the document']; return }\n    if (total > 1) { refused << [find: find, reason: 'those words are in the document ' + total + ' times; give more words so they are in one place']; return }\n    Map blk = hits[0]\n    String id = str(blk.id)\n    if (str(blk.type) == 'table') { refused << [find: find, reason: 'the words are in a table; Clavia does not edit tables yet']; return }\n    if (!mdById.containsKey(id) && !newMd.containsKey(id)) { refused << [find: find, reason: 'the paragraph could not be read; try again']; return }\n    String md = newMd.containsKey(id) ? (String) newMd[id] : (String) mdById[id]\n    if (md =~ /!\\[[^\\]]*\\]\\(/ || md.split('\\n').any { it =~ /^\\s{2,}([-*+]|\\d+[.)])\\s/ } || (md.split('\\n').size() > 1 && md.split('\\n').every { it.trim().startsWith('|') })) {\n        refused << [find: find, reason: 'that part of the document is shown as it is (an image, a table or a list inside a list); Clavia does not edit it']; return\n    }\n    // places Clavia must not write into: a tag, and the words of a tracked change already there\n    List guarded = []\n    Matcher tm = Pattern.compile('(?is)<(ins|del)\\\\b[^>]*>.*?</\\\\1>').matcher(md)\n    while (tm.find()) guarded << [tm.start(), tm.end()]\n    Matcher tg = Pattern.compile('<[^>]*>').matcher(md)\n    while (tg.find()) guarded << [tg.start(), tg.end()]\n    List found = []\n    boolean inMark = false\n    Matcher wm = wordsPattern(find).matcher(md)\n    int from = 0\n    while (from <= md.length() && wm.find(from)) {\n        int s = wm.start(), en = wm.end()\n        from = Math.max(en, s + 1)\n        int bs = 0; int j = s - 1; while (j >= 0 && md.charAt(j) == ((char) 92)) { bs++; j-- }\n        if (bs % 2 == 1) continue\n        if (guarded.any { List g -> s < (g[1] as int) && en > (g[0] as int) }) { inMark = true; continue }\n        found << [s, en]\n    }\n    if (!found) {\n        refused << [find: find, reason: inMark ? 'those words are inside a change already waiting for review; accept or reject it first' : 'those words are styled or split in the document, so Clavia cannot mark them exactly; give fewer words']\n        return\n    }\n    if (found.size() > 1) { refused << [find: find, reason: 'those words are in the paragraph more than once; give more words']; return }\n    int s = found[0][0] as int, en = found[0][1] as int\n    String old = md.substring(s, en)\n    String mark = '<del' + ATTRS + '>' + old + '</del>' + (repl ? ('<ins' + ATTRS + '>' + escMd(repl) + '</ins>') : '')\n    newMd[id] = md.substring(0, s) + mark + md.substring(en)\n    if (!plannedBy.containsKey(id)) { plannedBy[id] = []; order << [id: id, hash: str(blk.hash)] }\n    ((List) plannedBy[id]) << out\n}\nList ops = order.collect { Map o -> [op: 'replace', target: [kind: 'blocks', ids: [o.id]], with: [kind: 'markdown', content: newMd[o.id]], ifRev: rev, ifHash: o.hash] }\nList plan = order.collect { Map o -> [blockId: o.id, edits: plannedBy[o.id]] }\nreturn [ok: true, error: '', hasOps: ops.size() > 0, path: '/api/doc/' + aid + '/ops', body: [readRevision: rev, ops: ops], applied: applied, refused: refused, plan: plan, revision: rev]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        doc: docApiTheBlocks,
        outline: docApiTheOutline,
        edits: t.edits.map((v) => v),
        artifactId: checkTheCallerIs.result.artifactId,
      },
    }, { disableLogging: false });
    // The document could not be read
    if (and(
      eq(findEachEditS.result.ok, "false"),
    )) {
      // Callable
      return {
        ok: false,
        error: findEachEditS.result.error,
        applied: [],
        refused: [],
        documentId: t.documentId,
        version: checkTheCallerIs.result.n,
        revision: 0,
        title: checkTheCallerIs.result.title,
        requestKey: checkTheCallerIs.result.requestKey,
        requestId: checkTheCallerIs.result.requestId,
      };
    }
    // Only when there is a change to write
    if (and(
      eq(findEachEditS.result.hasOps, "true"),
    )) {
      // Doc API: every change in one guarded call
      docApiEveryChange = op("callables", "callables_call_automation", {
        automationId: "6adf4d01dc9159704c386e3d",
        runtimeConnections: {},
        synchronous: true,
        parameters: {
          body: findEachEditS.result.body,
          method: "POST",
          path: findEachEditS.result.path,
        },
        version: "-1",
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Which changes landed, and the Activity line
    const whichChangesLandedAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          applied: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          refused: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          revision: {
            type: "integer",
          },
          logIt: {
            type: "boolean",
          },
          activity: {
            type: "object",
            additionalProperties: true,
          },
        },
        required: [],
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          planned: {
            type: "object",
            additionalProperties: true,
          },
          posted: {
            type: "object",
            additionalProperties: true,
          },
          check: {
            type: "object",
            additionalProperties: true,
          },
          documentId: {
            type: "string",
          },
        },
        required: [],
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue(); try { return Double.parseDouble(v.toString().trim()) } catch (Exception e) { return null } }\n\nMap p = asMap(binding.hasVariable('planned') ? planned : null)\nMap posted = asMap(binding.hasVariable('posted') ? posted : null)\nMap c = asMap(binding.hasVariable('check') ? check : null)\nList refused = asList(p.refused).collect { asMap(it) }\nList applied = []\nlong rev = num(p.revision) != null ? (num(p.revision) as long) : 0L\nList plan = asList(p.plan).collect { asMap(it) }\nif (plan) {\n    Map body = asMap(posted.body)\n    List results = asList(body.results).collect { asMap(it) }\n    if (num(body.revision) != null) rev = num(body.revision) as long\n    plan.eachWithIndex { Map b, int i ->\n        Map r = i < results.size() ? results[i] : [:]\n        List es = asList(b.edits).collect { asMap(it) }\n        if (posted.ok == true && r.ok == true) {\n            String nid = asList(r.newIds) ? str(asList(r.newIds)[0]) : str(b.blockId)\n            es.each { Map e -> applied << [find: str(e.find), replace: str(e.replace), blockId: nid] }\n        } else {\n            String why = str(r.refused) == 'guard_mismatch' ? 'the paragraph changed while Clavia was editing; try again'\n                : (str(r.refused) ? ('the document refused the change (' + str(r.refused) + ')')\n                : ('the change could not be saved' + (str(posted.error) ? (': ' + str(posted.error).take(300)) : '')))\n            es.each { Map e -> refused << [find: str(e.find), reason: why] }\n        }\n    }\n}\nint n = applied.size()\nString title = str(c.title) ?: 'the document'\nMap act = n > 0 && str(c.requestId) ? [requestId: str(c.requestId), who: [name: 'Clavia'], ev: 'event', at: System.currentTimeMillis(),\n    what: 'proposed ' + n + ' change' + (n == 1 ? '' : 's') + ' to ' + title + ' for review', ref: [docId: str(binding.hasVariable('documentId') ? documentId : null), v: (num(c.n) ?: 0) as int]] : [:]\nreturn [applied: applied, refused: refused, revision: rev, logIt: !act.isEmpty(), activity: act]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        planned: findEachEditS.result,
        posted: docApiEveryChange,
        check: checkTheCallerIs.result,
        documentId: t.documentId,
      },
    }, { disableLogging: false });
    // One Activity line when a change landed
    if (and(
      eq(whichChangesLandedAnd.result.logIt, "true"),
    )) {
      // Activity: Clavia proposed changes
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: true,
        writeThroughSessionVariables: false,
        rawPayload: whichChangesLandedAnd.result.activity,
        object_type: "legal_activity",
        skipIfBlank: false,
        inlineRefresh: false,
        skipSchemaValidation: false,
        useUuid: false,
        batching: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      ok: true,
      error: "",
      applied: whichChangesLandedAnd.result.applied.map((v) => v),
      refused: whichChangesLandedAnd.result.refused.map((v) => v),
      documentId: t.documentId,
      version: checkTheCallerIs.result.n,
      revision: whichChangesLandedAnd.result.revision,
      title: checkTheCallerIs.result.title,
      requestKey: checkTheCallerIs.result.requestKey,
      requestId: checkTheCallerIs.result.requestId,
    };
  },
);
