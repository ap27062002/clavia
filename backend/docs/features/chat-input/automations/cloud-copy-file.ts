import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Cloud Copy File",
    description: "Chat composer cloud picker: copies one picked file from the caller's own Google Drive, OneDrive or Dropbox into UnifyApps file storage and returns it as a chat attachment. Google Docs/Sheets/Slides export to exportMimeType. Size cap default 50 MB, max 50 MB. LB copy of Connection | Copy File | ES with Dropbox.",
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
        required: [],
        type: "object",
        properties: {
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
          },
          errorCode: {
            type: "string",
          },
          message: {
            type: "string",
          },
          file: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              name: {
                type: "string",
              },
              link: {
                type: "string",
              },
              source: {
                type: "string",
              },
              sourceType: {
                type: "string",
              },
              mimeType: {
                type: "string",
              },
              size: {
                type: "integer",
              },
              fileType: {
                type: "string",
              },
            },
          },
        },
      },
      setup: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          appName: {
            type: "string",
          },
          connectionId: {
            type: "string",
          },
          file: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              id: {
                type: "string",
              },
              name: {
                type: "string",
              },
              driveId: {
                type: "string",
              },
              exportMimeType: {
                type: "string",
              },
            },
          },
          maxFileSizeInMB: {
            type: "number",
            description: "Default 50, capped at 50; 0 or negative means 50.",
          },
        },
      },
    }),
  },
  (t) => {
    let downloadWithTheCaller;

    // The caller's own active connections for this app
    const theCallerSOwn = op("standard_entities", "standard_entities_get_connections", {
      triggerInputCondition: and(
        eq("oUId", RUN.userId),
        eq("appName", t.appName),
        eq("active", "true"),
      ),
      offset: 0,
      size: 50,
      sortBy: [
        {
          field: "cTm",
          order: "DESC",
        },
      ],
    }, { disableLogging: false });
    // Check the connection and the file
    const checkTheConnectionAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          ok: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          errorCode: {
            type: "string",
          },
          message: {
            type: "string",
          },
          connectionId: {
            type: "string",
          },
          innerId: {
            type: "string",
          },
          fileId: {
            type: "string",
          },
          fileName: {
            type: "string",
          },
          driveId: {
            type: "string",
          },
          mimeType: {
            type: "string",
          },
          maxBytes: {
            type: "string",
          },
        },
      },
      input: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          appName: {
            type: "string",
          },
          connectionId: {
            type: "string",
          },
          maxFileSizeInMB: {
            type: "number",
          },
          file: {
            type: "object",
          },
          conns: {
            type: "array",
          },
        },
      },
      code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef app = (v('appName') ?: '').toString().trim()\ndef cid = (v('connectionId') ?: '').toString().trim()\ndef conns = v('conns')\nconns = (conns instanceof Collection) ? conns.findAll { c -> (c instanceof Map) && c.id && (c.appName == null || c.appName.toString() == app) } : []\ndef fail = { reason, code, msg -> [ok: 'false', reason: reason, errorCode: code, message: msg] }\nif (!['gdrive', 'microsoft_onedrive', 'dropbox'].contains(app)) return fail('BAD_INPUT', 'NOT_SUPPORTED', 'appName must be gdrive, microsoft_onedrive or dropbox')\ndef conn = cid ? conns.find { c -> c.id.toString() == cid } : (conns ? conns.sort { c -> -(c.createdTime ? (c.createdTime.toString() as BigDecimal) : 0G) }[0] : null)\nif (!conn) return fail('NOT_FOUND', 'CONNECTION_NOT_FOUND', cid ? 'No active connection of yours with this id' : 'You have not connected this service yet')\ndef connId = conn.id.toString()\ndef connName = (conn.name ?: '').toString()\ndef f = v('file')\nif (!(f instanceof Map) || !f.id) return fail('BAD_INPUT', 'BAD_INPUT', 'file.id is required')\ndef exportMt = (f.exportMimeType ?: '').toString().trim()\ndef driveId = (f.driveId ?: '').toString().trim()\nif (app == 'microsoft_onedrive' && !driveId) return fail('BAD_INPUT', 'BAD_INPUT', 'file.driveId is required for OneDrive')\nif (exportMt && app != 'gdrive') return fail('BAD_INPUT', 'BAD_INPUT', 'exportMimeType is only for Google Drive files')\ndef EXPORTABLE = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',\n  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.openxmlformats-officedocument.presentationml.presentation',\n  'text/plain', 'text/csv', 'text/html', 'application/rtf', 'application/vnd.oasis.opendocument.text']\nif (exportMt && !EXPORTABLE.contains(exportMt)) return fail('BAD_INPUT', 'BAD_INPUT', 'exportMimeType is not one Legal Brain exports to')\ndef mb = 50G\ntry { if (v('maxFileSizeInMB') != null && v('maxFileSizeInMB').toString().trim()) mb = (v('maxFileSizeInMB').toString() as BigDecimal) } catch (Exception e) { mb = 50G }\nif (mb <= 0) mb = 50G\nif (mb > 50) mb = 50G\ndef inner = app == 'gdrive' ? (exportMt ? '6b0d2c1a9e14ed1e16e3b130' : '6b0d2c199e14ed1e16e3b0e7') : (app == 'microsoft_onedrive' ? '6b0d2c1b9e14ed1e16e3b187' : '6b0d2c1c9077941300d89c41')\ndef nm = (f.name ?: '').toString()\ndef EXT = ['application/pdf': '.pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',\n  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation': '.pptx',\n  'text/plain': '.txt', 'text/csv': '.csv', 'text/html': '.html', 'application/rtf': '.rtf', 'application/vnd.oasis.opendocument.text': '.odt']\nif (exportMt && nm) {\n  def ext = EXT[exportMt]\n  def dot = nm.lastIndexOf('.')\n  def stem = (dot > 0 && ['.docx', '.xlsx', '.pptx', '.pdf'].contains(nm.substring(dot).toLowerCase())) ? nm.substring(0, dot) : nm\n  nm = stem + ext\n}\nreturn [ok: 'true', reason: '', errorCode: '', message: '', connectionId: connId, innerId: inner, fileId: f.id.toString(), fileName: nm,\n        driveId: driveId, mimeType: exportMt, maxBytes: (mb * 1024 * 1024).longValue().toString()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        appName: t.appName,
        connectionId: t.connectionId,
        file: t.file,
        maxFileSizeInMB: t.maxFileSizeInMB,
        conns: theCallerSOwn.connections.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(checkTheConnectionAnd.result.ok, "true"),
    )) {
      try {
        // Download with the caller's connection
        downloadWithTheCaller = op("callables", "callables_call_automation", {
          automationId: checkTheConnectionAnd.result.innerId,
          distributeLoad: false,
          runtimeConnections: {
            gdrive: checkTheConnectionAnd.result.connectionId,
            microsoft_onedrive: checkTheConnectionAnd.result.connectionId,
            dropbox: checkTheConnectionAnd.result.connectionId,
          },
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            driveId: checkTheConnectionAnd.result.driveId,
            fileId: checkTheConnectionAnd.result.fileId,
            fileName: checkTheConnectionAnd.result.fileName,
            maxBytes: checkTheConnectionAnd.result.maxBytes,
            mimeType: checkTheConnectionAnd.result.mimeType,
          },
          executeOnSameVM: false,
        }, { disableLogging: false });
        // Within size?
        const withinSize = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              ok: {
                type: "string",
              },
              reason: {
                type: "string",
              },
              errorCode: {
                type: "string",
              },
              message: {
                type: "string",
              },
              name: {
                type: "string",
              },
            },
          },
          input: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              file: {
                type: "object",
              },
              maxBytes: {
                type: "string",
              },
              innerError: {
                type: "string",
              },
              innerMessage: {
                type: "string",
              },
              wantName: {
                type: "string",
              },
            },
          },
          code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef f = v('file')\ndef max = 0L\ntry { max = (v('maxBytes') ?: '0').toString() as Long } catch (Exception e) { max = 0L }\ndef ie = (v('innerError') ?: '').toString().trim()\ndef im = (v('innerMessage') ?: '').toString()\nif (ie) return [ok: 'false', reason: ie == 'TOO_LARGE' ? 'TOO_MANY' : 'FAILED', errorCode: ie, message: im]\nif (!(f instanceof Map) || !f.source) return [ok: 'false', reason: 'FAILED', errorCode: 'COPY_FAILED', message: 'The download returned no file']\ndef sz = null\ntry { sz = f.size != null ? (f.size.toString() as BigDecimal) : null } catch (Exception e) { sz = null }\nif (max > 0 && sz != null && sz > max) return [ok: 'false', reason: 'TOO_MANY', errorCode: 'TOO_LARGE', message: 'File is larger than the allowed size']\ndef nm = (v('wantName') ?: '').toString().trim()\nreturn [ok: 'true', reason: '', errorCode: '', message: '', name: nm ?: (f.name ?: '').toString()]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            file: downloadWithTheCaller.file,
            maxBytes: checkTheConnectionAnd.result.maxBytes,
            innerError: downloadWithTheCaller.errorCode,
            innerMessage: downloadWithTheCaller.message,
            wantName: checkTheConnectionAnd.result.fileName,
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(withinSize.result.ok, "true"),
        )) {
          // Storage path for the chat
          const storagePathForThe = op("utility_by_unifyapps", "utility_by_unifyapps_create_unifyapps_path_for_file", {
            file: downloadWithTheCaller.file,
          }, { disableLogging: false });
          // Callable
          return {
            success: true,
            reason: "",
            errorCode: "",
            message: "",
            file: {
              name: withinSize.result.name,
              link: storagePathForThe.path,
              source: downloadWithTheCaller.file.source,
              sourceType: downloadWithTheCaller.file.sourceType,
              mimeType: downloadWithTheCaller.file.mimeType,
              size: downloadWithTheCaller.file.size,
              fileType: downloadWithTheCaller.file.fileType,
            },
          };
        } else {
          // Remove the copy that is too large
          op("utility_by_unifyapps", "utility_by_unifyapps_delete_unifyapps_file", {
            fileObject: downloadWithTheCaller.file,
            fileInputType: "fileObject",
          }, { onError: "CONTINUE", disableLogging: false });
          // Callable
          return {
            success: false,
            reason: withinSize.result.reason,
            errorCode: withinSize.result.errorCode,
            message: withinSize.result.message,
            file: "",
          };
        }
      } catch {
        // Map the app error
        const mapTheAppError = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              reason: {
                type: "string",
              },
              errorCode: {
                type: "string",
              },
              message: {
                type: "string",
              },
            },
          },
          input: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              err: {
                type: "object",
              },
              op: {
                type: "string",
              },
            },
          },
          code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef e = v('err')\ndef s = (e == null ? '' : e.toString())\ndef low = s.toLowerCase()\ndef op = (v('op') ?: 'COPY').toString()\nif (low.contains('exportsizelimitexceeded') || low.contains('too large to be exported')) return [reason: 'TOO_MANY', errorCode: 'EXPORT_TOO_LARGE', message: 'Google cannot export this file because it is too large']\nif (low.contains('statuscode=404') || low.contains('\"statuscode\":404') || low.contains('notfound') || low.contains('itemnotfound') || low.contains('file not found') || low.contains('path/not_found') || low.contains('not_found')) return [reason: 'NOT_FOUND', errorCode: 'NOT_FOUND', message: 'The file or folder was not found']\nif (low.contains('statuscode=401') || low.contains('\"statuscode\":401') || low.contains('invalid_grant') || low.contains('expired_access_token') || low.contains('invalid_access_token') || low.contains('unauthorized')) return [reason: 'FAILED', errorCode: 'RECONNECT_NEEDED', message: 'The connection needs to be signed in again']\ndef code = null\ndef m = (s =~ /(?i)statusCode[\"=:\\s]+(\\d{3})/)\nif (m.find()) code = m.group(1)\nreturn [reason: 'FAILED', errorCode: op + '_FAILED', message: 'The app returned an error' + (code ? ' (HTTP ' + code + ')' : '')]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            err: downloadWithTheCaller,
            op: "COPY",
          },
        }, { disableLogging: false });
        // Callable
        return {
          success: false,
          reason: mapTheAppError.result.reason,
          errorCode: mapTheAppError.result.errorCode,
          message: mapTheAppError.result.message,
          file: "",
        };
      }
    } else {
      // Callable
      return {
        success: false,
        reason: checkTheConnectionAnd.result.reason,
        errorCode: checkTheConnectionAnd.result.errorCode,
        message: checkTheConnectionAnd.result.message,
        file: "",
      };
    }
  },
);
