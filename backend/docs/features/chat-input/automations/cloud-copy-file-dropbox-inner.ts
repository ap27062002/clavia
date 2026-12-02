import { automation, callable, op, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Cloud Copy File | Dropbox | Inner",
    description: "Called only by LB | Cloud Copy File with the caller's own connection as a runtime connection. Reads the size first, then downloads by file id (id:...). No ES original: Dropbox is new for Legal Brain.",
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
          file: {
            additionalProperties: false,
            properties: {
              fileType: {
                type: "string",
              },
              link: {
                type: "string",
              },
              mimeType: {
                type: "string",
              },
              name: {
                type: "string",
              },
              size: {
                type: "integer",
              },
              source: {
                type: "string",
              },
              sourceType: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          errorCode: {
            title: "errorCode",
            type: "string",
          },
          message: {
            title: "message",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          driveId: {
            type: "string",
          },
          fileId: {
            type: "string",
          },
          fileName: {
            type: "string",
          },
          maxBytes: {
            type: "string",
          },
          mimeType: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
    }),
  },
  (t) => {
    // Dropbox
    const dropbox = op("dropbox", "dropbox_get_folder_metadata", {
      path: t.fileId,
      include_has_explicit_shared_members: true,
      include_media_info: false,
    }, { connectionId: "6aeac7f3c8047352c36c79dd", disableLogging: false });
    // Execute Groovy code
    const executeGroovyCode = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          errorCode: {
            type: "string",
          },
          message: {
            type: "string",
          },
          tooBig: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          maxBytes: {
            type: "string",
          },
          meta: {
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\n\ndef m = v('meta')\ndef max = 0L\ntry { max = (v('maxBytes') ?: '0').toString() as Long } catch (Exception e) { max = 0L }\ndef sz = null\ntry { sz = (m instanceof Map) && m.size != null ? (m.size.toString() as BigDecimal) : null } catch (Exception e) { sz = null }\nif (max > 0 && sz != null && sz > max) return [tooBig: 'true', errorCode: 'TOO_LARGE', message: 'File is larger than the allowed size']\nreturn [tooBig: 'false', errorCode: '', message: '']",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        maxBytes: t.maxBytes,
        meta: dropbox,
      },
    }, { disableLogging: false });
    // Over the size limit?
    if (and(
      eq(executeGroovyCode.result.tooBig, "true"),
    )) {
      // Callable
      return {
        errorCode: executeGroovyCode.result.errorCode,
        message: executeGroovyCode.result.message,
      };
    } else {
      // Dropbox
      const dropbox2 = op("dropbox", "dropbox_download_file", {
        path: t.fileId,
        useDecompression: false,
      }, { connectionId: "6aeac7f3c8047352c36c79dd", disableLogging: false });
      // Callable
      return {
        file: dropbox2.file,
      };
    }
  },
);
