import { automation, callable, op, RUN, TRIGGER, and, eq, exists, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Doc Text",
    description: "Review Tables, internal (called by LB | Review Table Answer Row): gets one row's file text once (legal_review_doc_text, key rowId:fileVersion) and reuses it for every column; a file with no text marks the row unreadable (legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable). Not for the browser.",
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
          unreadable: {
            type: "boolean",
          },
          cached: {
            type: "boolean",
          },
          key: {
            type: "string",
          },
          name: {
            type: "string",
          },
          text: {
            type: "string",
          },
          chars: {
            type: "number",
          },
          pages: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          rowId: {
            type: "string",
          },
        },
        required: [
          "tableId",
          "rowId",
        ],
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
        message: "Internal step of a reading.",
      };
    }
    // The row
    const theRow = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.rowId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Its file and the doc text key
    const itsFileAndThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          ok: {
            type: "string",
          },
          why: {
            type: "string",
          },
          key: {
            type: "string",
          },
          fileVersion: {
            type: "string",
          },
          fileKind: {
            type: "string",
          },
          mime: {
            type: "string",
          },
          repoId: {
            type: "string",
          },
          file: {
            type: "object",
            additionalProperties: true,
          },
          wasUnreadable: {
            type: "string",
          },
          name: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        properties: {
          row: {
            type: "object",
            additionalProperties: true,
          },
          rowId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
        },
      },
      code: "// the row, its file and the doc text key (rowId:fileVersion)\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap rec = asMap(v('row'))\nMap p = asMap(rec.properties)\nString rowId = str(v('rowId'))\nString tableId = str(v('tableId'))\nif (!str(rec.id) || str(p.tableId) != tableId || p.deleted == true) {\n  return [ok: 'no', why: 'row not found in this table']\n}\nString fv = str(p.fileVersion) ?: 'v0'\nString kind = str(p.fileKind) ?: 'pdf'\nMap file = [:]\nString fs = str(p.file)\nif (fs.startsWith('{')) {\n  try { file = asMap(new groovy.json.JsonSlurper().parseText(fs)) } catch (Exception e) { file = [:] }\n} else if (fs) {\n  file = [url: fs, name: str(p.name), fileType: kind]\n}\nString mime = kind == 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : (kind == 'doc' ? 'application/msword' : 'application/pdf')\nreturn [ok: 'yes', key: rowId + ':' + fv, fileVersion: fv, fileKind: kind, mime: mime,\n        repoId: str(p.repositoryDocumentId) ?: 'none', file: file, wasUnreadable: p.unreadable == true ? 'yes' : 'no', name: str(p.name)]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        row: theRow,
        rowId: t.rowId,
        tableId: t.tableId,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      ne(itsFileAndThe.result.ok, "yes"),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_FOUND",
        message: itsFileAndThe.result.why,
      };
    }
    // Text already read for this file version
    const textAlreadyReadFor = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", itsFileAndThe.result.key),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_doc_text",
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
        "properties.text",
        "properties.pages",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Condition
    if (and(
      exists(textAlreadyReadFor.objects[0].properties.text),
    )) {
      // Callable
      return {
        success: true,
        unreadable: false,
        cached: true,
        key: itsFileAndThe.result.key,
        name: itsFileAndThe.result.name,
        text: textAlreadyReadFor.objects[0].properties.text,
        chars: `=LEN(${textAlreadyReadFor.objects[0].properties.text})`,
        pages: textAlreadyReadFor.objects[0].properties.pages.map((v) => v),
      };
    }
    // Where the file is: the repository document's file, else the row's own copy
    const whereTheFileIs = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      file: {},
      mime: "application/pdf",
    }, { disableLogging: false });
    // Variable by UnifyApps
    op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
      variables: [
        {
          source: whereTheFileIs.file,
          value: itsFileAndThe.result.file,
        },
        {
          source: whereTheFileIs.mime,
          value: itsFileAndThe.result.mime,
        },
      ],
    }, { disableLogging: false });
    // Condition
    if (and(
      ne(itsFileAndThe.result.repoId, "none"),
    )) {
      // The repository document
      const theRepositoryDocument = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_repository_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        id: itsFileAndThe.result.repoId,
        readThroughSessionVariables: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Use its file
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: whereTheFileIs.file,
            value: theRepositoryDocument.properties.file,
          },
        ],
      }, { disableLogging: false });
    }
    // Condition
    if (and(
      eq(itsFileAndThe.result.fileKind, "doc"),
    )) {
      // An old Word file is read as a PDF
      const anOldWordFile = op("utility_by_unifyapps", "utility_by_unifyapps_convert_to_pdf", {
        fileDetails: whereTheFileIs.file,
        pageFit: "NONE",
        fileType: "DOC",
      }, { onError: "CONTINUE", disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: whereTheFileIs.file,
            value: anOldWordFile.file,
          },
          {
            source: whereTheFileIs.mime,
            value: "application/pdf",
          },
        ],
      }, { disableLogging: false });
    }
    // Read the file's text, page by page
    const readTheFileS = op("utility_by_unifyapps", "utility_by_unifyapps_retrieve_text_from_file", {
      fileDetails: whereTheFileIs.file,
      additionalParameters: {
        max_response_length: 2000000,
        max_chunk_length: 100000,
        pptx_notes_only: false,
        media: {
          mode: "FRAMES_AND_TRANSCRIPT",
          chunkSeconds: 120,
          framesPerChunk: 2,
          maxFrames: 10,
          includeFrames: true,
          maxNativeVideoBytes: 20971520,
          nativeVideoMaxHeight: 720,
        },
      },
      mimeType: whereTheFileIs.mime,
    }, { onError: "CONTINUE", disableLogging: false });
    // One text with page marks
    const oneTextWithPage = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          text: {
            type: "string",
          },
          pages: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          chars: {
            type: "number",
          },
          unreadable: {
            type: "string",
          },
          status: {
            type: "string",
          },
          error: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        properties: {
          extracted: {
            type: "object",
            additionalProperties: true,
          },
          fileKind: {
            type: "string",
          },
        },
      },
      code: "// join the pages into one text with [[Page N]] marks and a page map of character offsets\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\nMap r = asMap(v('extracted'))\nList texts = (r.texts instanceof List) ? (List) r.texts : []\nString kind = (v('fileKind') ?: '').toString()\nStringBuilder sb = new StringBuilder()\nList pages = []\nboolean marks = !(kind == 'docx' && texts.size() == 1)\nint n = 0\nfor (Object t : texts) {\n  n++\n  String s = t == null ? '' : t.toString()\n  if (marks) sb.append('[[Page ').append(n).append(']]\\n')\n  int start = sb.length()\n  sb.append(s)\n  if (!s.endsWith('\\n')) sb.append('\\n')\n  if (marks) pages << [page: n, start: start, end: sb.length()]\n}\nString text = sb.toString()\nint letters = text.replaceAll(/\\[\\[Page \\d+\\]\\]/, '').replaceAll(/\\s+/, '').length()\nreturn [text: text, pages: pages, chars: text.length(), unreadable: letters < 20 ? 'yes' : 'no',\n        status: (r.status ?: '').toString(), error: (r.error ?: r.errorMessage ?: '').toString()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        extracted: readTheFileS,
        fileKind: itsFileAndThe.result.fileKind,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(oneTextWithPage.result.unreadable, "yes"),
    )) {
      // No text Clavia can read: the row is Unreadable
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: [
          {
            id: t.rowId,
            updateFields: [
              {
                fieldName: "properties.unreadable",
                actionType: "SET",
                setValue: true,
              },
              {
                fieldName: "properties.updatedAt",
                actionType: "SET",
                setValue: RUN.currentTime,
              },
            ],
          },
        ],
        unsetIfNull: false,
      }, { disableLogging: false });
      // Callable
      return {
        success: true,
        unreadable: true,
        cached: false,
        key: itsFileAndThe.result.key,
        name: itsFileAndThe.result.name,
        chars: 0,
        message: oneTextWithPage.result.error,
      };
    }
    // Keep the text for every column of this file version
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_doc_text",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: [
        {
          id: itsFileAndThe.result.key,
          updateFields: [
            {
              fieldName: "properties.doc_text_key",
              actionType: "SET",
              setValue: itsFileAndThe.result.key,
            },
            {
              fieldName: "properties.tableId",
              actionType: "SET",
              setValue: t.tableId,
            },
            {
              fieldName: "properties.rowId",
              actionType: "SET",
              setValue: t.rowId,
            },
            {
              fieldName: "properties.fileVersion",
              actionType: "SET",
              setValue: itsFileAndThe.result.fileVersion,
            },
            {
              fieldName: "properties.text",
              actionType: "SET",
              setValue: oneTextWithPage.result.text,
            },
            {
              fieldName: "properties.pages",
              actionType: "SET",
              setValue: oneTextWithPage.result.pages,
            },
            {
              fieldName: "properties.ocr",
              actionType: "SET",
              setValue: false,
            },
            {
              fieldName: "properties.extractedAt",
              actionType: "SET",
              setValue: RUN.currentTime,
            },
          ],
        },
      ],
      unsetIfNull: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Condition
    if (and(
      eq(itsFileAndThe.result.wasUnreadable, "yes"),
    )) {
      // A better copy gave text: the row is readable again
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: [
          {
            id: t.rowId,
            updateFields: [
              {
                fieldName: "properties.unreadable",
                actionType: "SET",
                setValue: false,
              },
              {
                fieldName: "properties.updatedAt",
                actionType: "SET",
                setValue: RUN.currentTime,
              },
            ],
          },
        ],
        unsetIfNull: false,
      }, { disableLogging: false });
    }
    // Callable
    return {
      success: true,
      unreadable: false,
      cached: false,
      key: itsFileAndThe.result.key,
      name: itsFileAndThe.result.name,
      text: oneTextWithPage.result.text,
      chars: oneTextWithPage.result.chars,
      pages: oneTextWithPage.result.pages.map((v) => v),
    };
  },
);
