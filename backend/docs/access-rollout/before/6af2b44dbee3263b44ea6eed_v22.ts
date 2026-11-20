import { automation, callable, op, RUN, TRIGGER, USER, and, each, eq, lt, missing, or } from "@ua/automations";

export default automation(
  {
    name: "Legal Document | Sync Now",
    description: "LB-561: syncs the session of the version whose file is open (version; default the document's first session); the lease stays one per document. LB-535: the one way into Legal Document | SharePoint's op sync (the request page every few seconds while Word is open, Editor Sync, Open in Word). One sync of a document at a time, by a lease taken with a version-checked write and given back by its token; a page's call also waits 1.5 s after the last sync of the document. Source addin: Word's current file from the Clavia Word add-in goes to Legal Document | Add under the same lease. With withComments, Word's comments in the add-in's file are read too (LB-433), under the same lease.",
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
          action: {
            type: "string",
          },
          busy: {
            description: "another sync of this document is running, or one ran under 1.5 s ago (page): nothing was done",
            type: "boolean",
          },
          code: {
            type: "string",
          },
          comments: {
            additionalProperties: true,
            type: "object",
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
      setup: {
        additionalProperties: false,
        properties: {
          documentId: {
            title: "Document",
            type: "string",
          },
          fileB64: {
            description: "source addin: the open document as a .docx, base64 (Office getFileAsync)",
            title: "Word file",
            type: "string",
          },
          mergeEveryChange: {
            description: "take Word's text in on this sync without waiting for the file to be idle (needs the app that puts other people's words in place without redrawing)",
            title: "Merge every change",
            type: "boolean",
          },
          source: {
            description: "page (default): the open request page, every few seconds while a Word session is live | timer: Editor Sync | open: Open in Word, before it decides whether to remake the file | addin: the Clavia Word add-in, with Word's current file (fileB64)",
            title: "Source",
            type: "string",
          },
          version: {
            description: "LB-561: the version whose Word file the pane or the add-in has open (default: the document's first session)",
            title: "Version",
            type: "integer",
          },
          withComments: {
            description: "source addin: also read the comments in fileB64 (LB-433)",
            title: "Word comments too",
            type: "boolean",
          },
        },
        required: [
          "documentId",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    let code4;
    let callable2;
    let syncItWithIts;

    // Storage
    const storage = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.documentId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Code
    const code = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: true,
        properties: {
          doneBefore: {
            type: "integer",
          },
          doneField: {
            type: "string",
          },
          have: {
            type: "boolean",
          },
          leaseField: {
            type: "string",
          },
          n: {
            type: "integer",
          },
          now: {
            type: "integer",
          },
          nowIso: {
            type: "string",
          },
          path: {
            type: "string",
          },
          source: {
            type: "string",
          },
          token: {
            type: "string",
          },
          tokenField: {
            type: "string",
          },
          until: {
            type: "integer",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: true,
        properties: {
          doc: {},
          source: {},
          version: {},
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
          userId: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n\n// LB-561: one Word session per version (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file). Each\n// version's session is kept at editorFile.versions[\"<n>\"], with the same keys editorFile held before; a session opened before\n// LB-561 stays at the top of editorFile, as the session of its version (editorFile.version). lbSess gives version n's session and\n// the path its fields are written under; with no version, the session opened last. The lease (syncLease, syncToken, syncDoneAt)\n// stays one per document, at the top\ndef lbN = { Object lbx -> lbx instanceof Number ? ((Number) lbx).intValue() : (lbx != null && lbx.toString().trim() ==~ /\\d+/ ? (lbx.toString().trim() as int) : 0) }\ndef lbL = { Object lbx -> lbx instanceof Number ? ((Number) lbx).longValue() : (lbx != null && lbx.toString().trim() ==~ /\\d+/ ? (lbx.toString().trim() as long) : 0L) }\ndef lbM = { Object lbx -> (lbx instanceof Map) ? (Map) lbx : [:] }\ndef lbTop = { Map lbe -> lbe.findAll { lbk, lbv -> !(lbk in ['versions', 'syncLease', 'syncToken', 'syncDoneAt']) } }\ndef lbHas = { Map lbe -> lbe.uniqueId != null && lbe.uniqueId.toString().trim() != '' }\ndef lbAll = { Map lbe -> List lbOut = []\n    lbM(lbe.versions).each { lbk, lbv -> if (lbv instanceof Map && lbHas((Map) lbv)) lbOut << [n: lbN(lbk) ?: lbN(((Map) lbv).version), ef: (Map) lbv, path: 'editorFile.versions.' + lbk, top: false, isNew: false] }\n    if (lbHas(lbe) && !lbOut.any { it.n == lbN(lbe.version) }) lbOut << [n: lbN(lbe.version), ef: lbTop(lbe), path: 'editorFile', top: true, isNew: false]\n    lbOut.sort { it.n } }\ndef lbSess = { Map lbe, Object lbvn -> int lbk = lbN(lbvn); Map lbvs = lbM(lbe.versions)\n    if (lbk <= 0) { List lbA = lbAll(lbe); return lbA ? lbA.max { lbL(lbM(it.ef).openedAt) } : [n: 0, ef: [:], path: 'editorFile.versions.0', top: false, isNew: true] }\n    Map lbOwn = lbM(lbvs[lbk.toString()])\n    if (lbHas(lbOwn)) return [n: lbk, ef: lbOwn, path: 'editorFile.versions.' + lbk, top: false, isNew: false]\n    if (lbHas(lbe) && lbN(lbe.version) == lbk) return [n: lbk, ef: lbTop(lbe), path: 'editorFile', top: true, isNew: false]\n    return [n: lbk, ef: lbOwn, path: 'editorFile.versions.' + lbk, top: false, isNew: true] }\ndef lbFS = { Object lbp, String lbk, Object lbv -> [actionType: 'SET', fieldName: 'properties.' + lbp.toString() + '.' + lbk, setValue: lbv] }\n// a session written back: only the keys this step changed, field by field, so another version's session is never touched\ndef lbWD = { Object lbp, Map lbBefore, Map lbAfter -> lbAfter.findAll { lbk, lbv -> !(lbk in ['versions']) && (!lbBefore.containsKey(lbk) || lbBefore[lbk] != lbv) }.collect { lbk, lbv -> lbFS(lbp, lbk.toString(), lbv) } }\n// the editable doc of version n: its own (versions[n].artifactId, written by Legal Document | Add), else the row's for the\n// newest; a version stored before every version was editable has none\ndef lbDoc = { Map lbd, Object lbvn -> List lbvs = (lbd.versions instanceof List) ? (List) lbd.versions : []; int lbk = lbN(lbvn)\n    Map lbv = (lbk >= 1 && lbk <= lbvs.size()) ? lbM(lbvs[lbk - 1]) : [:]\n    String lbOwn = lbv.artifactId != null ? lbv.artifactId.toString().trim() : ''\n    lbOwn ?: ((lbk == lbvs.size() && lbd.artifactId != null) ? lbd.artifactId.toString().trim() : '') }\n// LB-535: one sync of a document at a time. The lease (editorFile.syncLease, epoch ms, with syncToken) is taken by a write\n// that only lands while it is free; it is given back when the sync answers, and runs out after 60000 ms if this run dies\nMap doc = asMap(binding.hasVariable('doc') ? doc : null)\n// LB-561: the session of the version whose file is open\nMap sess = lbSess(asMap(asMap(doc.properties).editorFile), binding.hasVariable('version') ? version : null)\nMap ef = asMap(sess.ef)\nString source = str(binding.hasVariable('source') ? source : null).toLowerCase() ?: 'page'\nlong now = System.currentTimeMillis()\nboolean have = str(doc.id) != '' && str(ef.uniqueId) != '' && str(ef.gone).toLowerCase() != 'true'\n// a page asks every few seconds from each open tab: it waits 1500 ms after the last sync of the document, whoever ran it\n// (the timer and Open in Word do not wait: a sync that gives the lease back while Open in Word waits stamps a later time)\nlong doneBefore = source == 'page' ? now - 1500 : now + 86400000L\n// who may bring Word's text in: the editor timer (no signed-in person) or the Legal team (legal-document.edit-in-place.r.who-may)\nString meZ = str(binding.hasVariable('userId') ? userId : null)\nboolean mayZ = meZ == '' || meZ == '-1' || meZ.toLowerCase() == 'null' ||\n    ((binding.hasVariable('teams') && teams instanceof List) ? (List) teams : []).collect { str(it) }.contains('6ae6e719bb03e47586493e1c')\nreturn [leaseField: 'properties.editorFile.syncLease', doneField: 'properties.editorFile.syncDoneAt', tokenField: 'properties.editorFile.syncToken', n: lbN(sess.n), path: str(sess.path), nowIso: java.time.Instant.ofEpochMilli(now).toString(), have: have && mayZ, refused: mayZ ? '' : 'Only legal can bring Word\\'s text onto the page.', now: now, until: now + 60000, token: UUID.randomUUID().toString(), doneBefore: doneBefore, source: source]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        doc: storage,
        source: t.source,
        version: t.version,
        teams: USER.userGroups.map((v) => v),
        userId: RUN.userId,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(code.result.have, "true"),
    )) {
      // Storage
      const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        numberOfRecordsToUpdate: "MULTIPLE",
        triggerInputCondition: and(
          eq("id", t.documentId),
          or(
            missing(code.result.leaseField),
            lt(code.result.leaseField, code.result.now),
          ),
          or(
            missing(code.result.doneField),
            lt(code.result.doneField, code.result.doneBefore),
          ),
        ),
        object_type: "legal_document",
        skipIfBlank: false,
        skipVersionCapture: true,
        updateFields: [
          {
            actionType: "SET",
            fieldName: "properties.editorFile.syncLease",
            setValue: code.result.until,
          },
          {
            actionType: "SET",
            fieldName: "properties.editorFile.syncToken",
            setValue: code.result.token,
          },
        ],
        page: {
          limit: 1,
          offset: 0,
        },
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Code
      const code2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: true,
          properties: {
            claimed: {
              type: "boolean",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: true,
          properties: {
            claim: {},
          },
          required: [],
          type: "object",
        },
        code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\n// the update-records answer: one record written is the lease taken; a failed step has no count\nMap c = asMap(binding.hasVariable('claim') ? claim : null)\nreturn [claimed: c.count != null && c.count.toString() == '1']\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          claim: storage2,
        },
      }, { disableLogging: false });
      // Variables
      const variables = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
        tries: 0,
        claimed: code2.result.claimed,
      }, { disableLogging: false });
      // Loop
      while (each(and(
        eq(variables.claimed, false),
        lt(variables.tries, 8),
        eq(code.result.source, "open"),
      ), {
        captureIterations: true,
      })) {
        // Code
        const code3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: true,
            properties: {
              now: {
                type: "integer",
              },
              until: {
                type: "integer",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: true,
            properties: {},
            required: [],
            type: "object",
          },
          code: "// LB-535: Open in Word waits for the sync that holds the lease (a page's or the timer's, which takes Word's text in) instead of\n// opening the old file: 1500L ms, then the lease is asked for again\nThread.sleep(1500L)\nlong now = System.currentTimeMillis()\nreturn [now: now, until: now + 60000]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {},
        }, { disableLogging: false });
        // Take the lease again, if no other sync holds it now
        const takeTheLeaseAgain = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "MULTIPLE",
          triggerInputCondition: and(
            eq("id", t.documentId),
            or(
              missing(code.result.leaseField),
              lt(code.result.leaseField, code3.result.now),
            ),
            or(
              missing(code.result.doneField),
              lt(code.result.doneField, code.result.doneBefore),
            ),
          ),
          object_type: "legal_document",
          skipIfBlank: false,
          skipVersionCapture: true,
          updateFields: [
            {
              actionType: "SET",
              fieldName: "properties.editorFile.syncLease",
              setValue: code3.result.until,
            },
            {
              actionType: "SET",
              fieldName: "properties.editorFile.syncToken",
              setValue: code.result.token,
            },
          ],
          page: {
            limit: 1,
            offset: 0,
          },
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Taken this time?
        const takenThisTime = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: true,
            properties: {
              claimed: {
                type: "boolean",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: true,
            properties: {
              claim: {},
            },
            required: [],
            type: "object",
          },
          code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\n// the update-records answer: one record written is the lease taken; a failed step has no count\nMap c = asMap(binding.hasVariable('claim') ? claim : null)\nreturn [claimed: c.count != null && c.count.toString() == '1']\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            claim: takeTheLeaseAgain,
          },
        }, { disableLogging: false });
        // Variables
        op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
          variables: [
            {
              source: variables.claimed,
              value: takenThisTime.result.claimed,
            },
            {
              source: variables.tries,
              value: `=SUM(${variables.tries},1)`,
            },
          ],
        }, { disableLogging: false });
      }
      // Condition
      if (and(
        eq(variables.claimed, true),
      )) {
        // Condition
        if (and(
          eq(code.result.source, "addin"),
        )) {
          // Storage
          const storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
          // Callable
          const callable = op("callables", "callables_call_automation", {
            automationId: `=IF(ISBLANK(${storage3.objects[0].properties.automationIds.add_doc}), "6add049cf14ba609d4f92000", ${storage3.objects[0].properties.automationIds.add_doc})`,
            runtimeConnections: {},
            synchronous: true,
            parameters: {
              documentId: t.documentId,
              editedAt: code.result.nowIso,
              file: {
                fileType: "docx",
                mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                name: "word-addin.docx",
                source: "word-addin",
              },
              fileB64: t.fileB64,
              fromEditor: true,
              intoLiveDoc: true,
              version: code.result.n,
              whose: "ours",
            },
            version: "-1",
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
          // Code
          code4 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              additionalProperties: true,
              properties: {
                action: {
                  type: "string",
                },
                code: {
                  type: "string",
                },
                error: {
                  type: "string",
                },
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
              additionalProperties: true,
              properties: {
                added: {},
                path: {},
              },
              required: [],
              type: "object",
            },
            code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> v instanceof Number ? ((Number) v).longValue() : (str(v) ==~ /\\d+/ ? (str(v) as long) : null) }\n// LB-561: the add-in's file is one version's: its session's own fields\nString sp = str(binding.hasVariable('path') ? path : null) ?: 'editorFile'\ndef F = { String k, Object v -> [actionType: 'SET', fieldName: 'properties.' + sp + '.' + k, setValue: v] }\n// Add's answer for the add-in's file: on a merge the document is in step with Add's revision (liveRev, as the SharePoint sync\n// records it), behind when the page kept words Word does not have\nMap a = asMap(binding.hasVariable('added') ? added : null)\nboolean ok = a.ok == true || str(a.ok) == 'true'\nLong rev = num(a.revision)\nMap mg = asMap(a.merge)\nboolean merged = mg.merged == true || str(mg.merged) == 'true'\nList ups = (ok && rev != null) ? [F('liveRev', rev), F('behind', merged ? !(mg.inStep == true || str(mg.inStep) == 'true') : false),\n                                  F('addinAt', System.currentTimeMillis())] : []\nreturn [ok: ok, error: ok ? '' : (str(a.error) ?: str(mg.error) ?: 'Word\\'s text could not be taken in'), code: str(a.code),\n        action: ok ? (merged ? 'merged from Word (add-in)' : 'none') : 'failed', updates: ups]\n",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              added: callable,
              path: code.result.path,
            },
          }, { disableLogging: false });
          // Storage
          op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
            recordId: t.documentId,
            writeThroughSessionVariables: false,
            object_type: "legal_document",
            skipIfBlank: false,
            skipPermissionCheck: false,
            updateFields: code4.result.updates.map((v) => ({
              actionType: v.actionType,
              fieldName: v.fieldName,
              setValue: v.setValue,
            })),
            skipSchemaValidation: true,
            unsetIfNull: false,
          }, { onError: "CONTINUE", disableLogging: false });
          // Condition
          if (and(
            eq(t.withComments, "true"),
          )) {
            // Upload
            const upload = op("utility_by_unifyapps", "utility_by_unifyapps_upload_base_64_content", {
              fileName: "word-addin.docx",
              base64ContentFormat: "STANDARD",
              uniqueFilePath: true,
              mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
              content: t.fileB64,
            }, { onError: "CONTINUE", disableLogging: false });
            // Callable
            callable2 = op("callables", "callables_call_automation", {
              automationId: `=IF(ISBLANK(${storage3.objects[0].properties.automationIds.word_comments}), "6ae5dd923687116aedc93336", ${storage3.objects[0].properties.automationIds.word_comments})`,
              runtimeConnections: {},
              synchronous: true,
              parameters: {
                documentId: t.documentId,
                file: upload.fileDetails,
                live: true,
                op: "read",
                version: code.result.n,
              },
              version: "-1",
              executeOnSameVM: false,
            }, { onError: "CONTINUE", disableLogging: false });
          }
        } else {
          // Sync it with its Word file
          syncItWithIts = op("callables", "callables_call_automation", {
            automationId: "6ae5fdc8bd879d1920878b09",
            runtimeConnections: {},
            synchronous: true,
            parameters: {
              documentId: t.documentId,
              mergeEveryChange: t.mergeEveryChange,
              op: "sync",
              version: code.result.n,
            },
            version: "-1",
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Code
        const code5 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: true,
            properties: {
              action: {
                type: "string",
              },
              busy: {
                type: "boolean",
              },
              code: {
                type: "string",
              },
              comments: {
                additionalProperties: true,
                type: "object",
              },
              doneAt: {
                type: "integer",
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
            additionalProperties: true,
            properties: {
              addin: {},
              cm: {},
              sync: {},
            },
            required: [],
            type: "object",
          },
          code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// the answer of whichever ran: the add-in's merge, else the SharePoint sync; a call that failed or did not answer is an\n// error, and the lease is still given back\nMap ad = asMap(binding.hasVariable('addin') ? addin : null)\n// LB-433: the add-in's comments read, when it ran: what it brought in, or why it could not\nMap cm = asMap(binding.hasVariable('cm') ? cm : null)\nMap comments = cm.containsKey('ok') ? [ok: cm.ok == true || str(cm.ok) == 'true', error: str(cm.error), imported: cm.imported, updated: cm.updated, removed: cm.removed, reopened: cm.reopened] : [:]\nif (ad.containsKey('ok')) return [ok: ad.ok == true, error: str(ad.error), action: str(ad.action), code: str(ad.code), busy: false, doneAt: System.currentTimeMillis(), comments: comments]\nMap r = asMap(binding.hasVariable('sync') ? sync : null)\nboolean answered = r.containsKey('ok')\nboolean ok = answered && (r.ok == true || str(r.ok) == 'true')\nString error = answered ? str(r.error) : 'the sync did not answer'\nreturn [ok: ok, error: error, action: str(r.action), code: str(r.code), busy: false, doneAt: System.currentTimeMillis()]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            addin: code4.result,
            cm: callable2,
            sync: syncItWithIts,
          },
        }, { disableLogging: false });
        // Storage
        op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
          numberOfRecordsToUpdate: "MULTIPLE",
          triggerInputCondition: and(
            eq("id", t.documentId),
            eq(code.result.tokenField, code.result.token),
          ),
          object_type: "legal_document",
          skipIfBlank: false,
          skipVersionCapture: true,
          updateFields: [
            {
              actionType: "UNSET",
              fieldName: "properties.editorFile.syncLease",
              setValue: "",
            },
            {
              actionType: "SET",
              fieldName: "properties.editorFile.syncDoneAt",
              setValue: code5.result.doneAt,
            },
          ],
          page: {
            limit: 1,
            offset: 0,
          },
          skipSchemaValidation: true,
          unsetIfNull: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Return
        return {
          action: code5.result.action,
          busy: false,
          code: code5.result.code,
          comments: code5.result.comments,
          error: code5.result.error,
          ok: code5.result.ok,
        };
      }
      // Code
      const code6 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: true,
          properties: {
            action: {
              type: "string",
            },
            busy: {
              type: "boolean",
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
          additionalProperties: true,
          properties: {
            claim: {},
            plan: {},
          },
          required: [],
          type: "object",
        },
        code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// another sync of this document holds the lease, or one ran under 1500 ms ago (a page's call): nothing is done now. Open in Word\n// must not go on to rebuild the file while another sync is taking Word's text in, so for it this is not ok\nMap pl = asMap(binding.hasVariable('plan') ? plan : null)\nMap cl = asMap(binding.hasVariable('claim') ? claim : null)\nboolean claimFailed = !cl.containsKey('count')\nboolean open = str(pl.source) == 'open'\nreturn [ok: !claimFailed && !open, busy: !claimFailed, action: claimFailed ? '' : 'busy',\n        error: claimFailed ? 'the document could not be claimed for a sync' : (open ? 'another sync of this document is running' : '')]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          claim: storage2,
          plan: code.result,
        },
      }, { disableLogging: false });
      // Return
      return {
        action: code6.result.action,
        busy: code6.result.busy,
        error: code6.result.error,
        ok: code6.result.ok,
      };
    }
    // Return
    return {
      action: "none",
      busy: false,
      error: code.result.refused,
      ok: true,
    };
  },
);
