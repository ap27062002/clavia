import { automation, callable, op, RUN, TRIGGER, and, breakIf, each, eq, or, range } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Check Folders",
    description: "Review Tables, internal (legal-review-watched-folder.notice-changes): reads each watched folder (watching true) of one table, or of every Active table when tableId is left out, through the company's one connection (Google Drive, OneDrive, Dropbox via the LB | Cloud List Files inner listers; SharePoint folders are checked in the browser, so here they report why 'checked in the browser'), and records what changed: new PDF, DOC and DOCX files directly in the folder that are not rows (newFiles; a file whose row was removed is not new), rows whose file has a newer version (changedFiles), rows whose file left the folder (noLongerInFolder true) and rows whose file came back (mark taken away). Nothing enters the table by itself. A folder that cannot be read changes nothing. Called by LB | Review Table Sync (plan), LB | Review Table Restore and LB | Review Table Check Folders Daily. Not for the browser.",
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
          },
          message: {
            type: "string",
          },
          checked: {
            type: "number",
          },
          folders: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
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
            title: "one table; left out = every watched folder",
          },
          listings: {
            type: "string",
            title: "JSON {folderId: [{id,name,isFolder,modifiedAt,driveId}]} read in the browser (SharePoint)",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // A run with no parent run (a browser, a builder's test run, a deployed run started from the tools) is refused.
    const aRunWithNo = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      parentLen: `=LEN(${RUN.parentExecutionId})`,
    }, { disableLogging: false });
    // Refuse a run with no parent run
    if (and(
      eq(aRunWithNo.parentLen, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "Internal step of watched folders.",
      };
    }
    // The company's connections
    const theCompanySConnections = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
        "properties.googleDrive",
        "properties.oneDrive",
        "properties.dropbox",
        "properties.sharepoint",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The watched folders to check
    const theWatchedFoldersTo = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: or(
        and(
          eq("properties_tableId", t.tableId),
          eq("properties_watching", true),
        ),
        and(
          eq(`=ISBLANK(${t.tableId})`, true),
          eq("properties_watching", true),
        ),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_watched_folder",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 2000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // What each folder held
    const whatEachFolderHeld = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "details",
      "ua:list_type": "STRING",
    }, { disableLogging: false });
    // Loop
    for (const loop of each(theWatchedFoldersTo.objects, {
      repeatMode: "SINGLE",
      captureIterations: true,
    })) {
      // How to list it
      const howToListIt = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: true,
          properties: {
            ok: {
              type: "boolean",
            },
            why: {
              type: "string",
            },
            provider: {
              type: "string",
            },
            connId: {
              type: "string",
            },
            innerId: {
              type: "string",
            },
            q: {
              type: "string",
            },
            orderBy: {
              type: "string",
            },
            path: {
              type: "string",
            },
            pageSize: {
              type: "number",
            },
            itemId: {
              type: "string",
            },
            driveId: {
              type: "string",
            },
            siteId: {
              type: "string",
            },
            given: {
              type: "string",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: true,
          properties: {
            folder: {
              type: "object",
              additionalProperties: true,
            },
            settings: {
              type: "object",
              additionalProperties: true,
            },
            listings: {
              type: "string",
            },
          },
        },
        code: "// how to list one watched folder: its service, the company's one connection for it, and the first page's call\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\nMap rec = asMap(v('folder'))\nMap p = asMap(rec.properties)\nString provider = str(p.provider)\nMap f = [:]\nString fs = str(p.folder)\nif (fs.startsWith('{')) { try { f = asMap(new groovy.json.JsonSlurper().parseText(fs)) } catch (Exception e) { f = [:] } } else f = [id: fs]\nMap row = asMap(v('settings'))\nMap s = asMap(row.properties) ?: row\nMap KEY = ['google-drive': 'googleDrive', onedrive: 'oneDrive', dropbox: 'dropbox', sharepoint: 'sharepoint']\nMap APP = ['google-drive': 'gdrive', onedrive: 'microsoft_onedrive', dropbox: 'dropbox', sharepoint: 'microsoft_sharepoint']\nString conn = str(asMap(s[KEY[provider]]).connectionId)\nString id = str(f.id)\nMap out = [ok: false, why: '', provider: provider, app: APP[provider] ?: '', connId: conn, folderId: str(rec.id), tableId: str(p.tableId),\n           given: '', itemId: id, driveId: str(f.driveId), siteId: str(f.siteId), innerId: '', mode: 'browse', q: '', orderBy: '', path: '', pageSize: 50]\n// legal-review-watched-folder.r.while-table-active-sharepoint-google-drive: only a watched folder is noticed\nif (p.watching != true && str(p.watching) != 'true') { out.why = 'paused'; return out }\nif (!id) { out.why = 'no folder id'; return out }\n// a listing the browser read with the person's own token (SharePoint), sent through LB | Review Table Sync after its gate\nMap given = [:]\ntry { given = asMap(new groovy.json.JsonSlurper().parseText(str(v('listings')) ?: '{}')) } catch (Exception e) { given = [:] }\nif (given.containsKey(str(rec.id)) && given[str(rec.id)] instanceof Collection) {\n  out.given = groovy.json.JsonOutput.toJson(given[str(rec.id)]); out.ok = true; return out\n}\nout.given = ''\n// the company's one connection (dec.2026-11-12.one-company-connection): none, nothing is noticed\nif (!(conn ==~ /^[A-Za-z0-9_-]{6,64}$/)) { out.why = 'no company connection'; return out }\nif (provider == 'google-drive') {\n  out.innerId = '6b0d2be89e14ed1e16e3a2cb'\n  out.q = \"trashed = false and '\" + id.replace('\\\\', '\\\\\\\\').replace(\"'\", \"\\\\'\") + \"' in parents\"\n  out.orderBy = 'folder,name'\n} else if (provider == 'onedrive') {\n  out.innerId = '6b0d2bf29077941300d7f037'\n  out.path = id\n} else if (provider == 'dropbox') {\n  out.innerId = '6b0d2bf39e14ed1e16e3a660'\n  out.path = id\n} else if (provider == 'sharepoint') {\n  // the company SharePoint connection holds a SharePoint REST token, not a Graph one (Graph answers 401 Invalid audience),\n  // so a SharePoint folder is checked in the browser with the person's SharePoint token, never here\n  out.why = 'checked in the browser'; return out\n} else { out.why = 'unknown provider'; return out }\nout.ok = true\nreturn out\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          folder: loop,
          settings: theCompanySConnections.objects[0],
          listings: t.listings,
        },
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(howToListIt.result.ok, true),
      )) {
        // Variable by UnifyApps
        const variableByUnifyapps = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
          acc: "[]",
          next: "",
          failed: false,
          done: false,
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(`=ISBLANK(${howToListIt.result.given})`, false),
        )) {
          // The listing the browser read
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: variableByUnifyapps.acc,
                value: howToListIt.result.given,
              },
              {
                source: variableByUnifyapps.done,
                value: true,
              },
            ],
          }, { disableLogging: false });
        }
        // Loop
        for (const loop2 of range({
          start: 0,
          limit: 200,
          step: 1,
          captureIterations: true,
        })) {
          // Break
          breakIf(and(
            eq(variableByUnifyapps.done, true),
          ));
          // Variable by UnifyApps
          const variableByUnifyapps2 = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
            value: {},
          }, { disableLogging: false });
          // Variable by UnifyApps
          const variableByUnifyapps3 = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
            value: {},
          }, { disableLogging: false });
          // One page of the folder with the company connection
          const onePageOfThe = op("callables", "callables_call_automation", {
            automationId: howToListIt.result.innerId,
            distributeLoad: false,
            runtimeConnections: {
              gdrive: howToListIt.result.connId,
              microsoft_onedrive: howToListIt.result.connId,
              dropbox: howToListIt.result.connId,
            },
            inheritParentRuntimeConnections: false,
            synchronous: true,
            version: "-1",
            parameters: {
              mode: "browse",
              q: howToListIt.result.q,
              orderBy: howToListIt.result.orderBy,
              pageSize: howToListIt.result.pageSize,
              pageToken: variableByUnifyapps.next,
              path: howToListIt.result.path,
              from: 0,
              allow: ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.google-apps.document",
            },
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: variableByUnifyapps3.value,
                value: onePageOfThe,
              },
            ],
          }, { disableLogging: false });
          // Join the page to the ones before
          const joinThePageTo = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              type: "object",
              additionalProperties: true,
              properties: {
                acc: {
                  type: "string",
                },
                next: {
                  type: "string",
                },
                done: {
                  type: "boolean",
                },
                failed: {
                  type: "boolean",
                },
              },
            },
            input: {
              type: "object",
              additionalProperties: true,
              properties: {
                acc: {
                  type: "string",
                },
                provider: {
                  type: "string",
                },
                sp: {
                  type: "object",
                  additionalProperties: true,
                },
                inner: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
            code: "// one page of the folder joined to the ones before; the next page's token, or done\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nList acc = []\ntry { acc = asList(new groovy.json.JsonSlurper().parseText(str(v('acc')) ?: '[]')) } catch (Exception e) { acc = [] }\nString provider = str(v('provider'))\nList got = []\nString next = ''\nboolean failed = false\nif (provider == 'sharepoint') {\n  Map sp = (v('sp') instanceof Map) ? (Map) v('sp') : [:]\n  if (!sp || sp.value == null) failed = true\n  asList(sp.value).each { Object o ->\n    Map m = (Map) o\n    got << [id: str(m.id), name: str(m.name), isFolder: m.folder != null, modifiedAt: str(m.lastModifiedDateTime), driveId: str((m.parentReference instanceof Map) ? m.parentReference.driveId : ''), mimeType: str((m.file instanceof Map) ? m.file.mimeType : '')]\n  }\n  String link = str(sp['@odata_nextLink'] ?: sp['@odata.nextLink'])\n  def mt = (link =~ /(?i)[?&]\\$?skiptoken=([^&]+)/)\n  if (mt.find()) next = java.net.URLDecoder.decode(mt.group(1), 'UTF-8')\n} else {\n  Map r = (v('inner') instanceof Map) ? (Map) v('inner') : [:]\n  if (!r || r.files == null) failed = true\n  asList(r.files).each { Object o -> Map m = (Map) o; got << [id: str(m.id), name: str(m.name), isFolder: m.isFolder == true || str(m.isFolder) == 'true', modifiedAt: str(m.modifiedAt), driveId: str(m.driveId), mimeType: str(m.mimeType), exportMimeType: str(m.exportMimeType)] }\n  if (r.hasMore == true || str(r.hasMore) == 'true') next = str(r.cursor)\n}\nacc.addAll(got)\n// a folder is at most 10,000 files read (legal-review-table.r.at-most-10000-documents)\nboolean done = failed || !next || acc.size() >= 10000\nreturn [acc: groovy.json.JsonOutput.toJson(acc), next: next, done: done, failed: failed]\n",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              acc: variableByUnifyapps.acc,
              provider: howToListIt.result.provider,
              sp: variableByUnifyapps2.value,
              inner: variableByUnifyapps3.value,
            },
          }, { disableLogging: false });
          // Variable by UnifyApps
          op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
            variables: [
              {
                source: variableByUnifyapps.acc,
                value: joinThePageTo.result.acc,
              },
              {
                source: variableByUnifyapps.next,
                value: joinThePageTo.result.next,
              },
              {
                source: variableByUnifyapps.done,
                value: joinThePageTo.result.done,
              },
              {
                source: variableByUnifyapps.failed,
                value: joinThePageTo.result.failed,
              },
            ],
          }, { disableLogging: false });
        }
        // The folder's rows
        const theFolderSRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_watchedFolderId", loop.id),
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
            "properties.folderItemId",
            "properties.fileVersion",
            "properties.folderVersion",
            "properties.noLongerInFolder",
            "properties.deleted",
            "properties.name",
          ],
          includeTotalCount: false,
        }, { disableLogging: false });
        // What changed
        const whatChanged = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            additionalProperties: true,
            properties: {
              ok: {
                type: "boolean",
              },
              folderId: {
                type: "string",
              },
              tableId: {
                type: "string",
              },
              rowUpserts: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              hasRowUps: {
                type: "boolean",
              },
              folderUpserts: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              rows: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              detail: {
                type: "object",
                additionalProperties: true,
              },
              detailJson: {
                type: "string",
              },
            },
          },
          input: {
            type: "object",
            additionalProperties: true,
            properties: {
              folder: {
                type: "object",
                additionalProperties: true,
              },
              acc: {
                type: "string",
              },
              failed: {
                type: "boolean",
              },
              rows: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
            },
          },
          code: "// legal-review-watched-folder.notice-changes: new, changed and removed files of one watched folder, from a fresh listing\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef kindOf = { String n -> def m = (n =~ /(?i)\\.([a-z0-9]+)$/); m.find() ? (m.group(1).toLowerCase() in ['pdf', 'doc', 'docx'] ? m.group(1).toLowerCase() : '') : '' }\nMap folder = asMap(v('folder'))\nString folderId = str(folder.id)\nMap fp = asMap(folder.properties)\nString provider = str(fp.provider)\nlong now = System.currentTimeMillis()\nif (v('failed') == true || str(v('failed')) == 'true') {\n  // legal-review-watched-folder.r.a-gone-folder-changes-nothing: a folder that cannot be read changes nothing in the table\n  return [ok: false, folderId: folderId, tableId: str(fp.tableId), rowUpserts: [], folderUpserts: [], detail: [folderId: folderId, provider: provider, read: false, newFiles: [], changed: [], removed: 0]]\n}\nList listing = []\ntry { listing = asList(new groovy.json.JsonSlurper().parseText(str(v('acc')) ?: '[]')) } catch (Exception e) { listing = [] }\n// only the files directly in the folder, and only PDF, DOC and DOCX (r.a-new-file-of-another-type, add-from-a-folder-service.r.what-a-folder-holds)\nList files = listing.collect { asMap(it) }.findAll { !(it.isFolder == true) && kindOf(str(it.name)) }\nMap byId = [:]\nfiles.each { byId[str(it.id)] = it }\nList rows = asList(v('rows')).collect { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nMap live = [:]   // item id -> live row\nSet removedRows = [] as Set // item ids whose only rows were removed from the table\nrows.each { Map r ->\n  String it = str(r.folderItemId)\n  if (!it) return\n  if (r.deleted == true) removedRows << it else live[it] = r\n}\nList newDetail = []\nList changed = []\nList ups = []\nfiles.each { Map f ->\n  String id = str(f.id)\n  Map r = live[id]\n  if (r == null) {\n    // r.a-removed-watched-file-is-not-new-again: a file whose row was removed from the table is not new\n    if (!removedRows.contains(id)) newDetail << [id: id, name: str(f.name), fileKind: kindOf(str(f.name)), version: str(f.modifiedAt), driveId: str(f.driveId), exportMimeType: str(f.exportMimeType)]\n    return\n  }\n  List fields = []\n  // r.a-removed-file-put-back-is-its-row-again\n  if (r.noLongerInFolder == true) fields << [fieldName: 'properties.noLongerInFolder', actionType: 'SET', setValue: false]\n  String ver = str(f.modifiedAt)\n  // a row with a better copy compares the folder's version it was last read from (legal-review-row.upload-a-better-copy)\n  String have = str(r.folderVersion) ?: str(r.fileVersion)\n  if (!have && ver) fields << [fieldName: 'properties.fileVersion', actionType: 'SET', setValue: ver]\n  // r.a-changed-file-counts-towards-m-changed\n  else if (ver && ver != have) changed << [rowId: str(r.id), id: id, name: str(f.name), fileKind: kindOf(str(f.name)), version: ver, driveId: str(f.driveId), exportMimeType: str(f.exportMimeType)]\n  if (fields) ups << [id: str(r.id), updateFields: fields + [[fieldName: 'properties.updatedAt', actionType: 'SET', setValue: now]]]\n}\nint removed = 0\nlive.each { String id, Map r ->\n  // r.a-removed-file-keeps-its-row: the row and its answers stay, marked No longer in the folder\n  if (!byId.containsKey(id) && r.noLongerInFolder != true) {\n    ups << [id: str(r.id), updateFields: [[fieldName: 'properties.noLongerInFolder', actionType: 'SET', setValue: true], [fieldName: 'properties.updatedAt', actionType: 'SET', setValue: now]]]\n    removed++\n  }\n}\n// the counts the list and Sync read; a change seen twice counts once (r.how-changes-are-noticed)\nList fUps = [[id: folderId, updateFields: [[fieldName: 'properties.newFiles', actionType: 'SET', setValue: newDetail.collect { it.id }],\n                                          [fieldName: 'properties.changedFiles', actionType: 'SET', setValue: changed.collect { it.id }]]]]\nreturn [ok: true, folderId: folderId, tableId: str(fp.tableId), rowUpserts: ups, hasRowUps: !ups.isEmpty(), folderUpserts: fUps,\n        rows: ups.collect { it.id },\n        detail: [folderId: folderId, provider: provider, read: true, newFiles: newDetail, changed: changed, removed: removed]]\n\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            folder: loop,
            acc: variableByUnifyapps.acc,
            failed: variableByUnifyapps.failed,
            rows: theFolderSRows.objects.map((v) => v),
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(whatChanged.result.ok, true),
        )) {
          // New and changed files (the counts)
          op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
            object_type: "legal_review_watched_folder",
            skipIfBlank: false,
            skipSchemaValidation: true,
            updates: whatChanged.result.folderUpserts.map((v) => ({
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
          // Condition
          if (and(
            eq(whatChanged.result.hasRowUps, true),
          )) {
            // No longer in the folder, and back again
            for (const noLongerInThe of each(whatChanged.result.rowUpserts, {
              repeatMode: "BATCH",
              captureIterations: true,
              batchSize: 200,
            })) {
              // Storage by UnifyApps
              op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
                object_type: "legal_review_row",
                skipIfBlank: false,
                skipSchemaValidation: true,
                updates: noLongerInThe.map((v) => ({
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
            topicName: `legal_review_table_${whatChanged.result.tableId}`,
            applicationId: "app-7d0745e1e831",
            parameters: {
              tableId: whatChanged.result.tableId,
              rows: whatChanged.result.rows.map((v) => v),
              cols: [],
              kind: "table",
            },
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Code by UnifyApps
        const codeByUnifyapps = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            additionalProperties: true,
            properties: {
              s: {
                type: "string",
              },
            },
          },
          input: {
            type: "object",
            additionalProperties: true,
            properties: {
              d: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
          code: "return [s: groovy.json.JsonOutput.toJson(binding.hasVariable('d') ? binding.getVariable('d') : [:])]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            d: whatChanged.result.detail,
          },
        }, { disableLogging: false });
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_add_items_to_list", {
          captureAddedItems: false,
          insertLocation: "END",
          itemsToAdd: [
            codeByUnifyapps.result.s,
          ],
          listName: whatEachFolderHeld.items[0],
        }, { disableLogging: false });
      } else {
        // Code by UnifyApps
        const codeByUnifyapps2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            type: "object",
            additionalProperties: true,
            properties: {
              s: {
                type: "string",
              },
            },
          },
          input: {
            type: "object",
            additionalProperties: true,
            properties: {
              id: {
                type: "string",
              },
              provider: {
                type: "string",
              },
              why: {
                type: "string",
              },
            },
          },
          code: "def v = { n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nreturn [s: groovy.json.JsonOutput.toJson([folderId: v('id'), provider: v('provider'), read: false, why: v('why'), newFiles: [], changed: [], removed: 0])]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            id: loop.id,
            provider: howToListIt.result.provider,
            why: howToListIt.result.why,
          },
        }, { disableLogging: false });
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_add_items_to_list", {
          captureAddedItems: false,
          insertLocation: "END",
          itemsToAdd: [
            codeByUnifyapps2.result.s,
          ],
          listName: whatEachFolderHeld.items[0],
        }, { disableLogging: false });
      }
    }
    // What was found, per folder
    const whatWasFoundPer = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          folders: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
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
          items: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      code: "def l = binding.hasVariable('items') ? binding.getVariable('items') : []\nList fs = ((l instanceof Collection) ? l : []).collect { try { new groovy.json.JsonSlurper().parseText(it.toString()) } catch (Exception e) { null } }.findAll { it != null }\nreturn [folders: fs, n: fs.size()]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        items: whatEachFolderHeld.items.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      checked: whatWasFoundPer.result.n,
      folders: whatWasFoundPer.result.folders.map((v) => v),
    };
  },
);
