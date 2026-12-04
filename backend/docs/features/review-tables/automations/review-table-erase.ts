import { automation, callable, op, TRIGGER, and, each, eq, gt, lt, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Erase",
    description: "Review Tables, background (bounded: 20 calls of 500 per object a run, each retried with backoff; what is left is erased by a new run of itself, until nothing is left, at most 200 runs) (legal-review-table.delete.r.delete-name-deletes-table-answers-comments, r.what-else-goes-with-the-table): erases everything that was a deleted table's own - answers, details, History lines and undo records, comments, document text, rows, columns, readings, views, instructions and watched folders - 500 records a call. Called by LB | Review Table Delete after the table record is gone; refuses while the table still exists, so it never erases a live table. settle: wait 5 s first so a stopped reading writes nothing after it.",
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
            title: "NOT_ALLOWED|NOT_FOUND|BAD_INPUT|TOO_MANY|CONFLICT|FAILED",
          },
          message: {
            type: "string",
          },
          erased: {
            type: "boolean",
          },
          left: {
            type: "number",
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
          },
          settle: {
            type: "boolean",
          },
          round: {
            type: "number",
            title: "which run of the erase this is (it re-queues itself until nothing is left); empty = 1",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // No table named: nothing is erased
    if (or(
      eq(t.tableId, ""),
      eq(t.tableId, "-"),
    )) {
      // Callable
      return {
        success: false,
        reason: "BAD_INPUT",
        message: "Say which table.",
      };
    }
    // Condition
    if (and(
      eq(t.settle, true),
    )) {
      // Let a stopped reading finish its last write
      op("delay", "delay_for", {
        duration: 5,
        unit: "SECONDS",
      }, { disableLogging: false });
    }
    // Is the table still there?
    const isTheTableStill = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", t.tableId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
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
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // How many
    const howMany = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          n: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_objs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// how many records a read found\nresult = [n: (v_objs instanceof Collection) ? v_objs.size() : 0]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_objs: isTheTableStill.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      gt(howMany.result.n, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "CONFLICT",
        message: "The table still exists, so nothing of it is erased.",
      };
    }
    // Erase legal_review_answer, 500 at a time
    const eraseLegalReviewAnswer = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewAnswer.more, true),
      lt(eraseLegalReviewAnswer.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_answer",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewAnswer.more,
            value: `=${storageByUnifyapps.count}>=500`,
          },
          {
            source: eraseLegalReviewAnswer.passes,
            value: `=${eraseLegalReviewAnswer.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_answer_detail, 500 at a time
    const eraseLegalReviewAnswer2 = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewAnswer2.more, true),
      lt(eraseLegalReviewAnswer2.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps2 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_answer_detail",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewAnswer2.more,
            value: `=${storageByUnifyapps2.count}>=500`,
          },
          {
            source: eraseLegalReviewAnswer2.passes,
            value: `=${eraseLegalReviewAnswer2.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_answer_event, 500 at a time
    const eraseLegalReviewAnswer3 = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewAnswer3.more, true),
      lt(eraseLegalReviewAnswer3.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps3 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_answer_event",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewAnswer3.more,
            value: `=${storageByUnifyapps3.count}>=500`,
          },
          {
            source: eraseLegalReviewAnswer3.passes,
            value: `=${eraseLegalReviewAnswer3.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_comment (review-table threads), 500 at a time
    const eraseLegalCommentReview = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalCommentReview.more, true),
      lt(eraseLegalCommentReview.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps4 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_reviewTableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_comment",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalCommentReview.more,
            value: `=${storageByUnifyapps4.count}>=500`,
          },
          {
            source: eraseLegalCommentReview.passes,
            value: `=${eraseLegalCommentReview.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_doc_text, 500 at a time
    const eraseLegalReviewDoc = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewDoc.more, true),
      lt(eraseLegalReviewDoc.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps5 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_doc_text",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewDoc.more,
            value: `=${storageByUnifyapps5.count}>=500`,
          },
          {
            source: eraseLegalReviewDoc.passes,
            value: `=${eraseLegalReviewDoc.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_row, 500 at a time
    const eraseLegalReviewRow = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewRow.more, true),
      lt(eraseLegalReviewRow.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps6 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_row",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewRow.more,
            value: `=${storageByUnifyapps6.count}>=500`,
          },
          {
            source: eraseLegalReviewRow.passes,
            value: `=${eraseLegalReviewRow.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_column, 500 at a time
    const eraseLegalReviewColumn = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewColumn.more, true),
      lt(eraseLegalReviewColumn.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps7 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_column",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewColumn.more,
            value: `=${storageByUnifyapps7.count}>=500`,
          },
          {
            source: eraseLegalReviewColumn.passes,
            value: `=${eraseLegalReviewColumn.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_reading, 500 at a time
    const eraseLegalReviewReading = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewReading.more, true),
      lt(eraseLegalReviewReading.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps8 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_reading",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewReading.more,
            value: `=${storageByUnifyapps8.count}>=500`,
          },
          {
            source: eraseLegalReviewReading.passes,
            value: `=${eraseLegalReviewReading.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_view, 500 at a time
    const eraseLegalReviewView = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewView.more, true),
      lt(eraseLegalReviewView.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps9 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_view",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewView.more,
            value: `=${storageByUnifyapps9.count}>=500`,
          },
          {
            source: eraseLegalReviewView.passes,
            value: `=${eraseLegalReviewView.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_instruction, 500 at a time
    const eraseLegalReviewInstruction = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewInstruction.more, true),
      lt(eraseLegalReviewInstruction.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps10 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_instruction",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewInstruction.more,
            value: `=${storageByUnifyapps10.count}>=500`,
          },
          {
            source: eraseLegalReviewInstruction.passes,
            value: `=${eraseLegalReviewInstruction.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // Erase legal_review_watched_folder, 500 at a time
    const eraseLegalReviewWatched = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      passes: 0,
      more: true,
    }, { disableLogging: false });
    // Loop
    while (each(and(
      eq(eraseLegalReviewWatched.more, true),
      lt(eraseLegalReviewWatched.passes, 20),
    ), {
      captureIterations: true,
    })) {
      // Storage by UnifyApps
      const storageByUnifyapps11 = op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("properties_tableId", t.tableId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_watched_folder",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 500,
          offset: 0,
        },
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 1000,
        maxDelay: 16000,
      }, disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: eraseLegalReviewWatched.more,
            value: `=${storageByUnifyapps11.count}>=500`,
          },
          {
            source: eraseLegalReviewWatched.passes,
            value: `=${eraseLegalReviewWatched.passes}+1`,
          },
        ],
      }, { disableLogging: false });
    }
    // How many legal_review_answer are left
    const howManyLegalReview = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_answer",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_answer_detail are left
    const howManyLegalReview2 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_answer_detail",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_answer_event are left
    const howManyLegalReview3 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_answer_event",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_comment (review-table threads) are left
    const howManyLegalComment = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_reviewTableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      object_type: "legal_comment",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_doc_text are left
    const howManyLegalReview4 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_doc_text",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_row are left
    const howManyLegalReview5 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_row",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_column are left
    const howManyLegalReview6 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_column",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_reading are left
    const howManyLegalReview7 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_reading",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_view are left
    const howManyLegalReview8 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_view",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_instruction are left
    const howManyLegalReview9 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_instruction",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // How many legal_review_watched_folder are left
    const howManyLegalReview10 = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
      ),
      object_type: "legal_review_watched_folder",
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 1000,
    }, disableLogging: false });
    // What is left, and whether to go round again
    const whatIsLeftAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          left: {
            type: "number",
          },
          again: {
            type: "boolean",
          },
          next: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          c0: {
            type: "number",
          },
          c1: {
            type: "number",
          },
          c2: {
            type: "number",
          },
          c3: {
            type: "number",
          },
          c4: {
            type: "number",
          },
          c5: {
            type: "number",
          },
          c6: {
            type: "number",
          },
          c7: {
            type: "number",
          },
          c8: {
            type: "number",
          },
          c9: {
            type: "number",
          },
          c10: {
            type: "number",
          },
          round: {
            type: "number",
          },
        },
      },
      code: "// what this run left behind; a count that could not be read counts as left, so the next run looks again\ndef n = { String k -> def x = binding.hasVariable(k) ? binding.getVariable(k) : null; if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(x.toString().trim()) } catch (Exception e) { return 1L } }\nlong left = (0..10).collect { n('c' + it) }.sum()\nlong round = 1L\ntry { round = Math.max(1L, Long.parseLong(binding.getVariable('round').toString().trim())) } catch (Exception e) { round = 1L }\nresult = [left: left, again: left > 0 && round < 200, next: round + 1]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        c0: howManyLegalReview.count,
        c1: howManyLegalReview2.count,
        c2: howManyLegalReview3.count,
        c3: howManyLegalComment.count,
        c4: howManyLegalReview4.count,
        c5: howManyLegalReview5.count,
        c6: howManyLegalReview6.count,
        c7: howManyLegalReview7.count,
        c8: howManyLegalReview8.count,
        c9: howManyLegalReview9.count,
        c10: howManyLegalReview10.count,
        round: t.round,
      },
    }, { disableLogging: false });
    // Something is left: erase the rest in a new run of this automation, which does the same until nothing is left
    if (and(
      eq(whatIsLeftAnd.result.again, true),
    )) {
      // Erase the rest (LB | Review Table Erase, again, in the background)
      op("callables", "callables_call_automation", {
        automationId: "6b11636eb0aff84c019d14f0",
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          settle: false,
          round: whatIsLeftAnd.result.next,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", retryConfig: {
        backOffFactor: 2,
        captureRetries: false,
        count: 5,
        enabled: true,
        initialDelay: 2000,
        maxDelay: 30000,
      }, disableLogging: false });
      // Callable
      return {
        success: true,
        erased: false,
        left: whatIsLeftAnd.result.left,
      };
    }
    // Callable
    return {
      success: true,
      erased: true,
      left: whatIsLeftAnd.result.left,
    };
  },
);
