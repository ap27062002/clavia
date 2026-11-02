import { automation, callable, op, RUN, TRIGGER, and, eq, exists, ne, or } from "@ua/automations";

export default automation(
  {
    name: "Ask Clavia | Get playbook by name",
    description: "Tool for the Ask Clavia AI agent. Reads one live playbook the running user may see (audience not restricted, or the user owns it, or shared_with holds RUN.userId) from OBJ_lb_playbook by exact name, takes the clauses of its published OBJ_lb_playbook_version snapshot, and returns a compact form (baseline, ordered fallbacks, red lines per clause, word for word), kept under 15,000 characters: optional clauseTitles picks clauses, otherwise an index plus as many clauses as fit with the rest listed in omittedTitles. With no name or no exact match, returns found false and every live playbook name the user may see. Read only.",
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
        properties: {
          found: {
            type: "boolean",
          },
          playbookName: {
            type: "string",
          },
          playbookDescription: {
            type: "string",
          },
          clauses: {
            type: "array",
            items: {
              type: "object",
              properties: {
                section: {
                  type: "string",
                },
                title: {
                  type: "string",
                },
                baseline: {
                  type: "string",
                },
                fallbacks: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                redLines: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
              },
            },
          },
          index: {
            type: "array",
            items: {
              type: "object",
              properties: {
                section: {
                  type: "string",
                },
                title: {
                  type: "string",
                },
              },
            },
          },
          truncated: {
            type: "boolean",
          },
          omittedTitles: {
            type: "array",
            items: {
              type: "string",
            },
          },
          notMatched: {
            type: "array",
            items: {
              type: "string",
            },
          },
          note: {
            type: "string",
          },
          available: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      setup: {
        type: "object",
        properties: {
          playbookName: {
            type: "string",
            description: "Exact playbook name. Leave blank to list the available playbooks.",
          },
          clauseTitles: {
            type: "array",
            description: "Optional clause titles to return. Case-insensitive: exact title first, else titles containing the text. Leave out to get the index and as many clauses as fit.",
            items: {
              type: "string",
            },
          },
        },
      },
    }),
  },
  (t) => {
    // List every playbook name
    const listEveryPlaybookName = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_status", "live"),
        or(
          ne("properties_audience", "restricted"),
          eq("oUId", RUN.userId),
          eq("properties_shared_with", RUN.userId),
          eq("properties_shared_with", `=CONCATENATE(${RUN.userId},"")`),
        ),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_playbook",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_name",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 100,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "properties.name",
      ],
    });
    // Was a playbook name given?
    if (and(
      exists(t.playbookName),
      ne(t.playbookName, ""),
    )) {
      // Fetch the playbook with this exact name
      const fetchThePlaybookWithThisExactName = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("properties_name", t.playbookName),
          eq("properties_status", "live"),
          or(
            ne("properties_audience", "restricted"),
            eq("oUId", RUN.userId),
            eq("properties_shared_with", RUN.userId),
            eq("properties_shared_with", `=CONCATENATE(${RUN.userId},"")`),
          ),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "OBJ_lb_playbook",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          paginateBy: "OFFSET",
          limit: 1,
          offset: 0,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      });
      // Was a live playbook with this exact name found?
      if (and(
        exists(fetchThePlaybookWithThisExactName.objects[0].properties.playbook_key),
      )) {
        // Fetch the published version snapshot
        const fetchThePublishedVersionSnapshot = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("properties_playbook", fetchThePlaybookWithThisExactName.objects[0].properties.playbook_key),
            eq("properties_number", fetchThePlaybookWithThisExactName.objects[0].properties.published_version),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "OBJ_lb_playbook_version",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            paginateBy: "OFFSET",
            limit: 1,
            offset: 0,
          },
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        });
        // Build the compact playbook
        const buildTheCompactPlaybook = op("code_by_unifyapps", "code_by_unifyapps_javascript", {
          output: {
            type: "object",
            properties: {
              found: {
                type: "boolean",
                title: "Found",
              },
              playbookName: {
                type: "string",
                title: "Playbook name",
              },
              playbookDescription: {
                type: "string",
                title: "Playbook description",
              },
              clauses: {
                type: "array",
                title: "Clauses",
                items: {
                  type: "object",
                },
              },
              available: {
                type: "array",
                title: "Available",
                items: {
                  type: "string",
                },
              },
              index: {
                type: "array",
                title: "Index",
                items: {
                  type: "object",
                },
              },
              truncated: {
                type: "boolean",
                title: "Truncated",
              },
              omittedTitles: {
                type: "array",
                title: "Omitted titles",
                items: {
                  type: "string",
                },
              },
              notMatched: {
                type: "array",
                title: "Not matched",
                items: {
                  type: "string",
                },
              },
              note: {
                type: "string",
                title: "Note",
              },
            },
          },
          input: {
            type: "object",
            properties: {
              playbookName: {
                type: "string",
                title: "Playbook name",
              },
              rows: {
                type: "array",
                title: "Rows",
                items: {
                  type: "object",
                },
              },
              versionRows: {
                type: "array",
                title: "Version rows",
                items: {
                  type: "object",
                },
              },
              nameRows: {
                type: "array",
                title: "Name rows",
                items: {
                  type: "object",
                },
              },
              clauseTitles: {
                type: "array",
                title: "Clause titles",
                items: {
                  type: "string",
                },
              },
            },
          },
          code: "const LIMIT = 14800;\nconst NOTE = 'Call again with clauseTitles to get the omitted clauses.';\nconst want = typeof playbookName === 'string' ? playbookName : '';\nconst list = (typeof rows !== 'undefined' && Array.isArray(rows)) ? rows : [];\nconst vl = (typeof versionRows !== 'undefined' && Array.isArray(versionRows)) ? versionRows : [];\nconst nl = (typeof nameRows !== 'undefined' && Array.isArray(nameRows)) ? nameRows : [];\nconst available = nl.map(r => (r && r.properties && typeof r.properties.name === 'string') ? r.properties.name : '').filter(n => n !== '');\nconst str = v => typeof v === 'string' ? v : '';\nconst titlesIn = (typeof clauseTitles !== 'undefined' && Array.isArray(clauseTitles)) ? clauseTitles : [];\nconst asked = [];\ntitlesIn.forEach(x => { if (typeof x === 'string') { const v = x.trim(); if (v !== '' && asked.indexOf(v) < 0) asked.push(v); } });\nconst row = list.length > 0 ? list[0] : null;\nconst p = row && row.properties ? row.properties : null;\nif (!p || p.name !== want || p.status !== 'live') {\n  result = { found: false, playbookName: '', playbookDescription: '', clauses: [], index: [], truncated: false, omittedTitles: [], notMatched: [], note: '', available: available };\n} else {\n  let snap = {};\n  const vrow = vl.length > 0 ? vl[0] : null;\n  const vp = vrow && vrow.properties ? vrow.properties : null;\n  if (vp && typeof vp.snapshot === 'string' && vp.snapshot !== '') {\n    try { const parsed = JSON.parse(vp.snapshot); if (parsed && typeof parsed === 'object') snap = parsed; } catch (e) { snap = {}; }\n  } else if (vp && vp.snapshot && typeof vp.snapshot === 'object') {\n    snap = vp.snapshot;\n  }\n  const hasSnap = !!vp;\n  const all = [];\n  (Array.isArray(snap.clauses) ? snap.clauses : []).forEach(c => {\n    if (!c || typeof c !== 'object') return;\n    const fallbacks = [c.fallback_1, c.fallback_2, c.fallback_3, c.fallback_4].filter(f => typeof f === 'string' && f.trim() !== '');\n    const redLines = str(c.not_acceptable).split('\\n').map(l => l.trim()).filter(l => l !== '');\n    all.push({ section: String(c.section || ''), title: String(c.title || ''), baseline: str(c.starting_position), fallbacks: fallbacks, redLines: redLines });\n  });\n  const index = all.map(c => ({ section: c.section, title: c.title }));\n  let selected = all;\n  const notMatched = [];\n  if (asked.length > 0) {\n    const pick = {};\n    asked.forEach(a => {\n      const al = a.toLowerCase();\n      let hits = [];\n      all.forEach((c, i) => { if (c.title.toLowerCase() === al) hits.push(i); });\n      if (hits.length === 0) all.forEach((c, i) => { if (c.title.toLowerCase().indexOf(al) >= 0) hits.push(i); });\n      if (hits.length === 0) notMatched.push(a);\n      hits.forEach(i => { pick[i] = true; });\n    });\n    selected = all.filter((c, i) => pick[i] === true);\n  }\n  const showIndex = asked.length === 0 || notMatched.length > 0;\n  const desc = (typeof p.description === 'string' && p.description !== '') ? p.description : str(snap.description);\n  const build = k => {\n    const omitted = selected.slice(k).map(c => c.title);\n    const note = omitted.length > 0 ? NOTE : (hasSnap ? '' : 'This playbook has no published version, so it has no clauses yet.');\n    return { found: true, playbookName: String(p.name), playbookDescription: desc, clauses: selected.slice(0, k), index: showIndex ? index : [], truncated: omitted.length > 0, omittedTitles: omitted, notMatched: notMatched, note: note, available: available };\n  };\n  let k = selected.length;\n  let out = build(k);\n  while (k > 0 && JSON.stringify(out).length >= LIMIT) { k = k - 1; out = build(k); }\n  result = out;\n}",
          isAsync: false,
          parameters: {
            playbookName: t.playbookName,
            rows: fetchThePlaybookWithThisExactName.objects.map((v) => v),
            versionRows: fetchThePublishedVersionSnapshot.objects.map((v) => v),
            nameRows: listEveryPlaybookName.objects.map((v) => v),
            clauseTitles: t.clauseTitles.map((v) => v),
          },
        });
        // Return the compact playbook
        return {
          found: buildTheCompactPlaybook.result.found,
          playbookName: buildTheCompactPlaybook.result.playbookName,
          playbookDescription: buildTheCompactPlaybook.result.playbookDescription,
          clauses: buildTheCompactPlaybook.result.clauses.map((v) => ({
            section: v.section,
            title: v.title,
            baseline: v.baseline,
            fallbacks: {
              "ua:type": "mappedArray",
              source: v.fallbacks,
              items: v.fallbacks[0],
            },
            redLines: {
              "ua:type": "mappedArray",
              source: v.redLines,
              items: v.redLines[0],
            },
          })),
          index: buildTheCompactPlaybook.result.index.map((v) => ({
            section: v.section,
            title: v.title,
          })),
          truncated: buildTheCompactPlaybook.result.truncated,
          omittedTitles: buildTheCompactPlaybook.result.omittedTitles.map((v) => v),
          notMatched: buildTheCompactPlaybook.result.notMatched.map((v) => v),
          note: buildTheCompactPlaybook.result.note,
          available: buildTheCompactPlaybook.result.available.map((v) => v),
        };
      }
    }
    // Return the list of playbook names
    return {
      found: false,
      playbookName: "",
      playbookDescription: "",
      clauses: [],
      index: [],
      truncated: false,
      omittedTitles: [],
      notMatched: [],
      note: "",
      available: listEveryPlaybookName.objects.map((v) => v.properties.name),
    };
  },
);
