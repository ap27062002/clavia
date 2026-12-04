import { automation, callable, op, and, eq, gt, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Row File",
    description: "Review Tables read (readRowFile): the stored file of one row, for the document view and its Download - the file details and a link to the file for this person. A Repository row reads the Repository document's file; a gone Repository document answers gone: repository (legal-review-row.r.a-gone-repository-document-leaves-the-row-marked). Only who may open the document (legal-review-table.c.may-open-the-document: owner, Edit, Legal Admin on every row; Review on their own rows; never View). Gated by LB | Review Table Access.",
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
          name: {
            type: "string",
          },
          fileKind: {
            type: "string",
          },
          mimeType: {
            type: "string",
          },
          file: {
            type: "object",
            additionalProperties: true,
          },
          url: {
            type: "string",
          },
          gone: {
            type: "string",
            title: "repository when the row's Repository document is gone; no-file when the row has no stored file; empty otherwise",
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
    // Check who the caller is on this table, and whether the row is theirs
    const checkWhoTheCaller = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        rowIds: [
          t.rowId,
        ],
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Refuse a caller with no access
    if (and(
      ne(checkWhoTheCaller.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: checkWhoTheCaller.reason,
        message: checkWhoTheCaller.message,
      };
    }
    // Refuse a row that is not in the table
    if (and(
      gt(`=LEN(${checkWhoTheCaller.rowsMissing})`, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_FOUND",
        message: "This document is no longer in the table.",
      };
    }
    // Refuse View, and Review on a row not theirs (legal-review-answer.r.owner-edit-legal-admin-row-review: the server checks each open)
    if (and(
      gt(`=LEN(${checkWhoTheCaller.rowsNotMine})`, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "You can’t open this document.",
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
    // Its stored file: the table's own copy, or the Repository document it links to
    const itsFile = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        properties: {
          ok: {
            type: "string",
          },
          name: {
            type: "string",
          },
          fileKind: {
            type: "string",
          },
          mimeType: {
            type: "string",
          },
          repoId: {
            type: "string",
          },
          gone: {
            type: "string",
          },
          file: {
            type: "object",
            additionalProperties: true,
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
          tableId: {
            type: "string",
          },
        },
      },
      code: "// the row's own copy is a storage key (or file details); a Repository row is read where it is (q.legal-review-row-file-store)\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap rec = asMap(v('row'))\nMap p = asMap(rec.properties)\nif (!str(rec.id) || str(p.tableId) != str(v('tableId')) || p.deleted == true) return [ok: 'no']\nString kind = str(p.fileKind) ?: 'pdf'\nString mime = kind == 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : (kind == 'doc' ? 'application/msword' : 'application/pdf')\nString name = str(p.name)\nString repoId = str(p.repositoryDocumentId)\nif (repoId && p.noLongerInRepository == true) return [ok: 'yes', name: name, fileKind: kind, mimeType: mime, repoId: '', gone: 'repository', file: [:]]\nif (repoId) return [ok: 'yes', name: name, fileKind: kind, mimeType: mime, repoId: repoId, gone: '', file: [:]]\nMap file = [:]\nString fs = str(p.file)\nif (fs.startsWith('{')) {\n  try { file = asMap(new groovy.json.JsonSlurper().parseText(fs)) } catch (Exception e) { file = [:] }\n} else if (fs) {\n  file = [source: fs, sourceType: 'CLOUD_STORAGE', name: name, fileType: kind, mimeType: mime]\n}\nreturn [ok: 'yes', name: name, fileKind: kind, mimeType: mime, repoId: '', gone: file ? '' : 'no-file', file: file]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        row: theRow,
        tableId: t.tableId,
      },
    }, { disableLogging: false });
    // Refuse a row that is gone since the check
    if (and(
      ne(itsFile.result.ok, "yes"),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_FOUND",
        message: "This document is no longer in the table.",
      };
    }
    // The file to show
    const theFileToShow = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      file: {},
      gone: "",
    }, { disableLogging: false });
    // Variable by UnifyApps
    op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
      variables: [
        {
          source: theFileToShow.file,
          value: itsFile.result.file,
        },
        {
          source: theFileToShow.gone,
          value: itsFile.result.gone,
        },
      ],
    }, { disableLogging: false });
    // A Repository row
    if (and(
      gt(`=LEN(${itsFile.result.repoId})`, 0),
    )) {
      // The Repository document
      const theRepositoryDocument = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_repository_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        id: itsFile.result.repoId,
        readThroughSessionVariables: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Its file, or gone
      const itsFileOrGone = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          properties: {
            gone: {
              type: "string",
            },
            file: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
        input: {
          type: "object",
          properties: {
            doc: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
        code: "def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\nMap d = asMap(v('doc'))\nMap f = asMap(asMap(d.properties).file)\nif (!d.id || !f) return [gone: 'repository', file: [:]]\nreturn [gone: '', file: f]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          doc: theRepositoryDocument,
        },
      }, { disableLogging: false });
      // Use it
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: theFileToShow.file,
            value: itsFileOrGone.result.file,
          },
          {
            source: theFileToShow.gone,
            value: itsFileOrGone.result.gone,
          },
        ],
      }, { disableLogging: false });
    }
    // No file to show
    if (and(
      gt(`=LEN(${theFileToShow.gone})`, 0),
    )) {
      // Callable
      return {
        success: true,
        name: itsFile.result.name,
        fileKind: itsFile.result.fileKind,
        mimeType: itsFile.result.mimeType,
        gone: theFileToShow.gone,
      };
    }
    // A link to its file, for this person
    const aLinkToIts = op("utility_by_unifyapps", "utility_by_unifyapps_create_unifyapps_path_for_file", {
      file: theFileToShow.file,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      name: itsFile.result.name,
      fileKind: itsFile.result.fileKind,
      mimeType: itsFile.result.mimeType,
      file: theFileToShow.file,
      url: aLinkToIts.path,
      gone: "",
    };
  },
);
