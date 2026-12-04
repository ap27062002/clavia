import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Export File",
    description: "Review Tables: legal-review-table.email-export. The signed-in page the emailed link opens (/review-tables/exports/<job>) asks for the file of a stored export job (legal_review_export), one part of at most 10,000 cells at a time, and makes the file in the browser. Only the person who exported, while the job is under 7 days old; each part goes through LB | Review Table Export Rows, so who may export is asked again as the file is made (r.access-is-checked-when-the-file-is-made). Answers {success, job:{tableId, format, rows, columns, madeOn, expiresOn}, data (Export Rows' rows and columns), nextOffset (-1 at the end)}.",
    settings: {
      enableNodeLevelLogging: true,
      enableRunLogging: true,
      enableVariableLogging: false,
      route: {
        default: false,
        tierName: "global",
      },
    },
    trigger: callable({
      result: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
            title: "NOT_ALLOWED|NOT_FOUND|BAD_INPUT|TOO_MANY|CONFLICT|FAILED",
          },
          message: {
            type: "string",
          },
          job: {
            type: "object",
            additionalProperties: true,
          },
          data: {
            type: "object",
            additionalProperties: true,
          },
          nextOffset: {
            type: "integer",
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          jobId: {
            type: "string",
          },
          offset: {
            type: "integer",
            title: "First row of this part (0 first)",
          },
        },
      },
    }),
  },
  (t) => {
    // The export job
    const theExportJob = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.jobId}), "-", ${t.jobId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_export",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Whose it is, whether it still lasts, and which part
    const whoseItIsWhether = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        required: [],
        properties: {
          ok: {
            type: "boolean",
          },
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          format: {
            type: "string",
          },
          rows: {
            type: "integer",
          },
          columns: {
            type: "integer",
          },
          madeOn: {
            type: "integer",
          },
          expiresOn: {
            type: "integer",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          colIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          offset: {
            type: "integer",
          },
          nextOffset: {
            type: "integer",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        required: [],
        properties: {
          jobId: {
            type: "string",
          },
          offset: {
            type: "integer",
          },
          me: {
            type: "string",
          },
          jobs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- LB | Review Table Export File: the emailed export's page asks for its file, one part at a time ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> String s = x == null ? '' : x.toString().trim(); (s == 'null' || s.startsWith('{' + '{')) ? '' : s }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nString jobId = str(v('jobId'))\nif (!jobId) return fail('BAD_INPUT', 'Say which export.')\nMap rec = asMap(asList(v('jobs'))[0])\nMap job = asMap(rec.properties)\nif (str(rec.id) != jobId) return fail('NOT_FOUND', 'This export link isn’t right. Export the table again.')\n// r.how-the-file-reaches-the-person: the link opens the file for that person alone\nif (str(job.ownerId) != str(v('me'))) return fail('NOT_ALLOWED', 'This export was made for someone else. Only the person who exported it can open it.')\nlong now = System.currentTimeMillis()\n// kept 7 days (dec.2026-11-30.an-emailed-export-is-a-private-link-for-7-days)\nif (numOr(job.expiresOn, 0L) < now) return fail('NOT_FOUND', 'This export link has expired. Links last 7 days; export the table again.')\nif (str(job.status) == 'failed') return fail('FAILED', 'This export couldn’t be made. Open the table and export it again.')\nList rowIds = asList(job.rowIds).collect { str(it) }.findAll { it }\nList colIds = asList(job.columnIds).collect { str(it) }.findAll { it }\nif (!rowIds || !colIds) return fail('NOT_FOUND', 'This export holds no rows.')\n// one part is at most 10,000 cells, the size Export Rows hands over at once\nint per = Math.max(1, (int) Math.floor(10000d / colIds.size()))\nint offset = (int) Math.max(0L, numOr(v('offset'), 0L))\nif (offset >= rowIds.size()) return fail('BAD_INPUT', 'There is no part there.')\nList part = rowIds.subList(offset, Math.min(rowIds.size(), offset + per))\nint next = offset + part.size()\nreturn [ok: true, tableId: str(job.tableId), format: str(job.format), rows: rowIds.size(), columns: colIds.size(), madeOn: numOr(job.madeOn, 0L),\n  expiresOn: numOr(job.expiresOn, 0L), rowIds: part, colIds: colIds, offset: offset, nextOffset: next < rowIds.size() ? next : -1]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        jobId: t.jobId,
        offset: t.offset,
        me: RUN.userId,
        jobs: theExportJob.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whoseItIsWhether.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: whoseItIsWhether.result.reason,
        message: whoseItIsWhether.result.message,
      };
    }
    // The part's rows, answers, statuses and citations, as Export Rows hands them over (asks who may export again)
    const thePartSRows = op("callables", "callables_call_automation", {
      automationId: "6b113f94537a650a23774990",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: whoseItIsWhether.result.tableId,
        format: whoseItIsWhether.result.format,
        rowIds: whoseItIsWhether.result.rowIds.map((v) => v),
        columnIds: whoseItIsWhether.result.colIds.map((v) => v),
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Condition
    if (and(
      eq(thePartSRows.success, false),
    )) {
      // Callable
      return {
        success: false,
        reason: thePartSRows.reason,
        message: thePartSRows.message,
      };
    }
    // The last time it was opened
    op("storage_by_unifyapps", "storage_by_unifyapps_upsert_record", {
      writeThroughSessionVariables: false,
      object_type: "legal_review_export",
      skipIfBlank: false,
      updateFields: [
        {
          actionType: "SET",
          fieldName: "properties.openedOn",
          setValue: RUN.currentTime,
        },
      ],
      id: t.jobId,
      skipSchemaValidation: false,
      unsetIfNull: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      job: {
        tableId: whoseItIsWhether.result.tableId,
        format: whoseItIsWhether.result.format,
        rows: whoseItIsWhether.result.rows,
        columns: whoseItIsWhether.result.columns,
        madeOn: whoseItIsWhether.result.madeOn,
        expiresOn: whoseItIsWhether.result.expiresOn,
      },
      data: thePartSRows.data,
      nextOffset: whoseItIsWhether.result.nextOffset,
    };
  },
);
