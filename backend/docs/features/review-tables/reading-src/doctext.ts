import { automation, callable, op, RUN, and, eq, exists, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Doc Text",
    description: "Review Tables, internal (called by LB | Review Table Answer Row): gets one row's file text once (legal_review_doc_text, key rowId:fileVersion) and reuses it for every column; a file with no text marks the row unreadable (legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable). Not for the browser.",
    trigger: callable({
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: { type: "string" },
          rowId: { type: "string" },
        },
        required: ["tableId", "rowId"],
      },
      result: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean" },
          reason: { type: "string" },
          message: { type: "string" },
          unreadable: { type: "boolean" },
          cached: { type: "boolean" },
          key: { type: "string" },
          name: { type: "string" },
          text: { type: "string" },
          chars: { type: "number" },
          pages: { type: "array", items: { type: "object", additionalProperties: true } },
        },
      },
    }),
  },
  (t) => {
    // Internal only: a browser call has no parent run
    if (and(eq(RUN.parentExecutionId, ""), ne(RUN.workflowRunTimeType, "TEST"))) {
      return { success: false, reason: "NOT_ALLOWED", message: "Internal step of a reading." };
    }
    // The row
    const row = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_row",
      id: t.rowId,
    }, { onError: "CONTINUE" });
    // Its file and the doc text key
    const info = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: {
          row: { type: "object", additionalProperties: true },
          rowId: { type: "string" },
          tableId: { type: "string" },
        },
      },
      output: {
        type: "object",
        properties: {
          ok: { type: "string" }, why: { type: "string" }, key: { type: "string" }, fileVersion: { type: "string" },
          fileKind: { type: "string" }, mime: { type: "string" }, repoId: { type: "string" },
          file: { type: "object", additionalProperties: true }, wasUnreadable: { type: "string" }, name: { type: "string" },
        },
      },
      parameters: { row: row, rowId: t.rowId, tableId: t.tableId },
      code: "__G:dt_row__",
    });
    if (ne(info.result.ok, "yes")) {
      return { success: false, reason: "NOT_FOUND", message: info.result.why };
    }
    // Text already read for this file version
    const cachedText = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      object_type: "legal_review_doc_text",
      numberOfRecordsToFetch: "MULTIPLE",
      triggerInputCondition: and(eq("id", info.result.key)),
      page: { limit: 1, paginateBy: "OFFSET" },
      fields: ["properties.text", "properties.pages"],
    });
    if (exists(cachedText.objects[0].properties.text)) {
      return {
        success: true, unreadable: false, cached: true, key: info.result.key, name: info.result.name,
        text: cachedText.objects[0].properties.text, chars: `=LEN(${cachedText.objects[0].properties.text})`,
        pages: cachedText.objects[0].properties.pages,
      };
    }
    // Where the file is: the repository document's file, else the row's own copy
    const src = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", { file: {}, mime: "application/pdf" });
    op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
      variables: [{ source: src.file, value: info.result.file }, { source: src.mime, value: info.result.mime }],
    });
    if (ne(info.result.repoId, "none")) {
      // The repository document
      const repo = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
        object_type: "legal_repository_document",
        id: info.result.repoId,
      }, { onError: "CONTINUE" });
      // Use its file
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [{ source: src.file, value: repo.properties.file }],
      });
    }
    if (eq(info.result.fileKind, "doc")) {
      // An old Word file is read as a PDF
      const pdf = op("utility_by_unifyapps", "utility_by_unifyapps_convert_to_pdf", {
        fileDetails: src.file,
        fileType: "DOC",
      }, { onError: "CONTINUE" });
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [{ source: src.file, value: pdf.file }, { source: src.mime, value: "application/pdf" }],
      });
    }
    // Read the file's text, page by page
    const extracted = op("utility_by_unifyapps", "utility_by_unifyapps_retrieve_text_from_file", {
      fileDetails: src.file,
      mimeType: src.mime,
      additionalParameters: { max_chunk_length: 100000, max_response_length: 2000000 },
    }, { onError: "CONTINUE" });
    // One text with page marks
    const joined = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      input: {
        type: "object",
        properties: { extracted: { type: "object", additionalProperties: true }, fileKind: { type: "string" } },
      },
      output: {
        type: "object",
        properties: {
          text: { type: "string" }, pages: { type: "array", items: { type: "object", additionalProperties: true } },
          chars: { type: "number" }, unreadable: { type: "string" }, status: { type: "string" }, error: { type: "string" },
        },
      },
      parameters: { extracted: extracted, fileKind: info.result.fileKind },
      code: "__G:dt_text__",
    });
    if (eq(joined.result.unreadable, "yes")) {
      // No text Clavia can read: the row is Unreadable
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        updates: [{ id: t.rowId, updateFields: [
          { fieldName: "properties.unreadable", actionType: "SET", setValue: true },
          { fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime },
        ] }],
      });
      return { success: true, unreadable: true, cached: false, key: info.result.key, name: info.result.name, chars: 0, message: joined.result.error };
    }
    // Keep the text for every column of this file version
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_doc_text",
      updates: [{ id: info.result.key, updateFields: [
        { fieldName: "properties.doc_text_key", actionType: "SET", setValue: info.result.key },
        { fieldName: "properties.tableId", actionType: "SET", setValue: t.tableId },
        { fieldName: "properties.rowId", actionType: "SET", setValue: t.rowId },
        { fieldName: "properties.fileVersion", actionType: "SET", setValue: info.result.fileVersion },
        { fieldName: "properties.text", actionType: "SET", setValue: joined.result.text },
        { fieldName: "properties.pages", actionType: "SET", setValue: joined.result.pages },
        { fieldName: "properties.ocr", actionType: "SET", setValue: false },
        { fieldName: "properties.extractedAt", actionType: "SET", setValue: RUN.currentTime },
      ] }],
    }, { onError: "CONTINUE" });
    if (eq(info.result.wasUnreadable, "yes")) {
      // A better copy gave text: the row is readable again
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_row",
        updates: [{ id: t.rowId, updateFields: [
          { fieldName: "properties.unreadable", actionType: "SET", setValue: false },
          { fieldName: "properties.updatedAt", actionType: "SET", setValue: RUN.currentTime },
        ] }],
      });
    }
    return {
      success: true, unreadable: false, cached: false, key: info.result.key, name: info.result.name,
      text: joined.result.text, chars: joined.result.chars, pages: joined.result.pages,
    };
  },
);
