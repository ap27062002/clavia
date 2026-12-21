/* ------------------------------------------------------------------
   Every flow, in one list.

   A prototype is only worth what somebody can be shown in it, and the
   addresses that reach each piece are written in the comments at the
   top of a dozen files. This is that knowledge as a control: one
   dropdown above your own name in the rail, grouped the way the app is
   grouped, each line landing on a thing worth looking at rather than
   on an empty list.

   Two kinds of line:
     · a `go` lands somewhere, by address or by opening a record
     · a `run` sets something up first, because a journey that starts
       with attaching two things cannot be reached by an address

   It is a demo aid, so it says so: FLOWS_ON is the one switch.
------------------------------------------------------------------ */

const FLOWS_ON = true;

/* The ten redline cases, as they were put to us, in their order.
   Each one attaches what it is about and asks — the journey begins
   with things in the box, so an address cannot reach it. Cases the
   spine does not cover yet still run: they get as far as they get,
   which is the point of being able to walk through them. */
const RD_FLOWS = [
  { n: '1 · Playbook + a file from this laptop',
    doc: 'Northwind Master Services Agreement.docx', from: 'device', pb: 'saas',
    say: 'Mark up the Northwind MSA against SaaS subscription agreement' },
  { n: '2 · Playbook + a file from the repository',
    /* a counterparty with something on the file, so the agent has a
       record to read before it asks anything */
    doc: 'Alpen Bank Master Services Agreement', from: 'repository', pb: 'saas',
    say: 'Mark up the Alpen Bank MSA against SaaS subscription agreement' },
  { n: '3 · Playbook + a file from SharePoint',
    doc: 'Vantage — Reseller Agreement.docx', from: 'sharepoint', pb: 'services',
    say: 'Mark up the Vantage reseller agreement against Professional services / SOW' },
  { n: '3b · Playbook + a Google Drive link',
    /* nothing has arrived: there is an address for something behind
       a door we have no key to */
    doc: 'https://drive.google.com/file/d/1aZ/Vantage%20%E2%80%94%20Reseller%20Agreement.docx',
    pb: 'services', say: 'Mark up the agreement behind the attached link against Professional services / SOW',
    note: 'Not connected — it asks before it reads' },
  { n: '4 · Playbook + something you made in an earlier chat',
    /* a real artifact from the gallery, not a name that looks like
       one: it is read as ours, and said to be ours */
    doc: 'Kestrel Renewal — Position Brief', from: 'artifact', pb: 'services',
    say: 'Take the Kestrel position brief I wrote and check it against Professional services / SOW',
    note: 'Read as our own draft, because it is' },
  { n: '5 · A playbook that is itself a spreadsheet',
    doc: 'Harbor Retail — DPA.docx', from: 'device',
    pbFile: 'Our DPA positions.xlsx',
    say: 'Mark up the Harbor Retail DPA against the positions in the attached spreadsheet',
    note: 'Columns read, then agreed, before anything is paired' },
  { n: '5b · A playbook written as a document',
    /* the same job with none of the structure: the rungs are in the
       sentences, and some of them are not rungs at all */
    doc: 'Harbor Retail — DPA.docx', from: 'device',
    pbFile: 'Negotiation guidelines — data processing.docx', pbIcon: 'doc',
    /* not "our data processing guidelines": the first word of the
       seeded Data processing addendum playbook is in that sentence,
       so the ask matched the playbook by name and the guide in the
       file was never read */
    say: 'Mark up the Harbor Retail DPA against the guidelines in the attached document',
    note: 'Rules read out of prose, hedges and gaps named' },
  { n: '6 · Several documents, several playbooks',
    docs: ['Orion Logistics Master Services Agreement', 'Apex Analytics Mutual NDA',
           'Harbor Retail — DPA.docx'],
    pbs: ['saas', 'nda', 'dpa'],
    say: 'Mark up the three attached against the right playbook for each',
    note: 'Paired, then one redline per row' },
  { n: '6b · You say which goes with which',
    /* the same three files, paired in the sentence instead of by the
       agent \u2014 and one of them paired against what it looks like, so
       the disagreement is visible */
    docs: ['Orion Logistics Master Services Agreement', 'Apex Analytics Mutual NDA',
           'Harbor Retail — DPA.docx'],
    pbs: ['saas', 'nda', 'dpa'],
    say: 'Run Apex against the NDA playbook, Harbor Retail against the DPA one, '
       + 'and leave Orion for now',
    note: 'The direction in the message wins' },
  { n: '6c · Several documents, one playbook',
    /* no pairing to settle: one ladder over all of them, and the
       question that is left is which to pick up first */
    docs: ['Apex Analytics Mutual NDA', 'Birch Labs — NDA.docx',
           'Meridian — NDA.docx'],
    pbs: ['nda'], say: 'Mark up all three NDAs against Mutual NDA',
    note: 'No question — one playbook, then worst first' },
  { n: '6d · One of them is not ours to mark up',
    /* an invoice, somebody else's agreement, and one already signed:
       each wrong in its own way, each left out with the reason */
    docs: ['Orion Logistics Master Services Agreement', 'Invoice 10482 — Northwind.pdf',
           'Vantage ↔ Lumen Reseller Agreement.docx', 'Northwind MSA (signed 2024).pdf'],
    pbs: ['saas', 'nda'],
    say: 'Mark up whichever of the attached are ours to mark up',
    note: 'Named, left out, and yours to put back' },
  { n: '7 · A folder, an archive, a locked file',
    docs: ['Q4 counterparty pack.zip', 'Birch Labs — NDA (scan).pdf',
           'Alpen Bank — MSA (locked).pdf'],
    pbs: ['nda', 'saas', 'services', 'dpa'],
    say: 'Open the attached pack and mark up what is inside it',
    note: 'Opened, counted, and the locked one handed back' },
  { n: '8 · One document, then another playbook, then another',
    doc: 'Alpen Bank Master Services Agreement', from: 'repository', pb: 'saas',
    /* the services ladder wants the liability clause the first pass
       already rewrote, which is the whole point of the case */
    then: ['services', 'dpa'],
    say: 'Mark up the Alpen Bank MSA against SaaS subscription agreement',
    note: 'Cumulative — and it asks before redoing a settled clause' },
  { n: '9 · One document against several playbooks at once',
    doc: 'Alpen Bank Master Services Agreement', from: 'repository',
    pbs: ['saas', 'services'],
    say: 'Mark up the Alpen Bank MSA against SaaS subscription agreement and Professional services / SOW',
    note: 'One redline per playbook, and where they collide' },
  { n: '12 · Two versions of the same agreement',
    /* not a draft and a precedent: the version we sent and the one
       that came back. No ladder, no mapping, no whose-paper — just
       what moved */
    docs: ['Acme Corporation Master Services Agreement v2.docx',
           'Acme Corporation Master Services Agreement v3 (their markup).docx'],
    say: 'What changed between v2 and the markup they sent back',
    note: 'A comparison, not a redline' },
  { n: '13 · A draft somebody posted in Slack',
    /* the vaguest ask there is, so it confirms twice: the channel,
       then which document in it */
    /* no playbook attached: the sentence says "our playbook" and
       names none, so which one is a question — the same as the
       channel and the document are questions */
    doc: '#contracts (Slack)',
    say: 'Redline the one in #contracts against our playbook',
    note: 'The channel, the document, and which playbook' },
  { n: '13b · A draft another attorney sent you directly',
    /* a DM is a private conversation, so it says what it will and
       will not read */
    doc: 'Dana Whitfield (Slack DM)',
    say: 'Redline the one Dana sent me against our playbook',
    note: 'Only the document you point at, nothing else in the chat' },
  { n: '10 · A document out of an email',
    doc: 'Re: Birch Labs pilot — NDA attached', from: 'email', pb: 'nda',
    say: 'Mark up the NDA on the attached email against Mutual NDA',
    note: 'Outlook is not connected, so that comes first' },
  { n: '11 · Their draft against the one we signed',
    /* no playbook at all: two agreements, and the older one is the
       position. One rung per clause, and no posture to choose */
    docs: ['Acme Corporation Master Services Agreement',
           'Acme Corporation MSA (signed 2024).pdf'],
    say: 'Mark up the attached draft against the one we signed',
    note: 'A document as the playbook — one rung per clause' },
  { n: '11c · Two SharePoint links, no playbook',
    /* SharePoint is connected in the seed, so this one runs: the
       pair is read, and which is the yardstick is still asked */
    docs: ['https://contoso.sharepoint.com/sites/legal/Acme%20MSA%20(draft).docx',
           'https://contoso.sharepoint.com/sites/legal/Acme%20MSA%20(signed%202024).pdf'],
    say: 'Mark up the attached draft against the one we signed',
    note: 'Links, and SharePoint is already connected' },
  { n: '11b · Three drafts against the one we signed',
    docs: ['Acme Corporation Master Services Agreement',
           'Northwind Master Services Agreement.docx',
           'Orion Logistics Master Services Agreement'],
    yard: 'Acme Corporation MSA (signed 2024).pdf',
    say: 'Mark up the attached drafts against the Acme agreement we signed',
    note: 'The same yardstick over a batch' },
];

/* ── our own paper ───────────────────────────────────────────────
   The other half of the day: drafting from a template, and making
   the template in the first place. Same shape as the redline
   journeys — a sentence and whatever it is about, attached. */
const TP_FLOWS = [
  { n: 'Draft from one of our templates',
    say: 'Draft a mutual NDA for Northwind Ltd',
    note: 'The record fills what it can; the rest is asked' },
  { n: 'Draft when the template is not named',
    say: 'Draft an agreement for Birch Labs Inc.',
    note: 'It asks which template to start from' },
  { n: 'Draft from a template somebody uploaded',
    say: 'Draft an NDA for Birch Labs Inc. from the attached template',
    docs: ['Mutual NDA — firm precedent.docx'],
    note: 'The blanks are asked for, then it drafts' },
  { n: 'Draft from a template on SharePoint',
    say: 'Draft an NDA for Northwind Ltd from the template on SharePoint',
    docs: ['https://contoso.sharepoint.com/sites/legal/Templates/Mutual%20NDA.docx'],
    note: 'SharePoint is connected, so it opens' },
  { n: 'Draft from a template attached to an email',
    say: 'Draft an NDA for Apex Analytics from the template on the attached email',
    docs: ['Re: Our standard NDA — template attached'],
    note: 'Outlook first, then the reading' },
  { n: 'Draft with the values in a spreadsheet',
    say: 'Draft a mutual NDA for Northwind with the values in the attached sheet',
    docs: ['Northwind — deal sheet.xlsx'],
    note: 'Their word for a thing is not always ours' },
  { n: 'Draft with values that came by email',
    say: 'Draft a mutual NDA for Northwind with the sheet on the attached email',
    docs: ['Re: Northwind — deal sheet attached'],
    note: 'Outlook first, then the pairing' },
  { n: 'Draft with the values in an order form',
    say: 'Draft from our Order Form template using the values in the attached document',
    docs: ['Trellis Health \u2014 Order Form.docx'],
    note: 'Any document can hold the values' },
  { n: 'Draft from a document, naming the template loosely',
    say: 'Use our MSA template and fill it from the attached order form',
    docs: ['Trellis Health \u2014 Order Form.docx'],
    note: 'It asks which MSA, then reads the values' },
  { n: 'Draft with the values in meeting notes',
    say: 'Draft a mutual NDA using the details in the attached notes',
    docs: ['Birch Labs \u2014 meeting notes.docx'],
    note: 'A guess in the notes is held back' },
  { n: 'Draft from the details a sales person emailed',
    say: 'Draft a mutual NDA from the details sales sent in the attached email',
    docs: ['Re: Northwind — details for the NDA'],
    note: 'A sentence is not a cell, and a hedge is not a value' },
  { n: 'Draft from a template posted in Teams',
    say: 'Draft an NDA for Birch Labs from the template in #deal-desk',
    docs: ['#deal-desk (Teams)'],
    note: 'Teams first, then which document' },
  { n: 'An email to send the drafted document with',
    say: 'Draft a mutual NDA for Northwind Ltd',
    note: 'Says what is open, and none of our playbook' },
  { n: 'Make a template from our signed agreements',
    say: 'Make a template for subscription agreements',
    docs: ['Acme Corporation Master Services Agreement',
           'Northwind Master Services Agreement.docx',
           'Orion Logistics Master Services Agreement'],
    note: 'What they all say is the template; what differs is a field' },
  { n: 'Make a template from a playbook',
    say: 'Make a template for NDAs from our playbook',
    pbs: ['nda'], note: 'Every clause at our starting position' },
  /* ── the same paper, in another language ─────────────────────
     Three doors, one journey: ours by name, one that arrives as a
     file, and an ask that names neither. */
  { n: 'Translate one of our templates',
    say: 'Translate the Mutual NDA template into German',
    note: 'What stays in English, and why' },
  { n: 'Translate a template somebody sent',
    say: 'Translate the attached template into French',
    docs: ['Mutual NDA \u2014 firm precedent.docx'],
    note: 'Read first, then translated' },
  { n: 'Translate, without saying which or into what',
    say: 'I need one of our templates translated',
    note: 'It asks which template, then which language' },
];

/* a plain ask, with whatever it is about attached */
function flowSay(f) {
  const all = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
  const pills = [
    ...(f.docs || []).map(n => ({ kind: 'file', icon: 'doc', label: n })),
    ...(f.pbs || []).map(id => all.find(b => b.id === id)).filter(Boolean)
      .map(b => ({ kind: 'source', icon: 'playbooks', label: b.name })),
  ];
  go('home');
  setTimeout(() => startThread(f.say, { pills }), 60);
}

/* ── what else the same reading becomes ──────────────────────────
   Sub-flows rather than journeys: each one runs a redline and then
   turns its findings into the shape somebody else needs. They are
   listed because they are the half of the work that usually
   happens in a different tool, badly. */
const RD_MORE_FLOWS = [
  { n: 'An issues list from the analysis', kind: 'sheet',
    note: 'The table a deal lead reads instead of the contract' },
  { n: 'A memo from the analysis', kind: 'memo',
    note: 'One page, for whoever has to approve something' },
  { n: 'A deck from the analysis', kind: 'deck',
    note: 'For the call where nobody will open the contract' },
  { n: 'An email to send the redline with', kind: 'mail',
    note: 'A draft, with none of our playbook in it' },
  { n: 'A negotiation map from the analysis', kind: 'nmap',
    note: 'What to hold, what to trade, what moves with what' },
  { n: 'An email written from the last three rounds', kind: 'pmail',
    note: 'What they signed before, used without reciting it' },
  { n: 'The map as an email to the deal team', kind: 'nmail',
    note: 'Internal, so this one may say our positions' },
  { n: 'What has to happen next', kind: 'path',
    note: 'The route to a signature, and who has to say yes' },
  { n: 'The findings as JSON', kind: 'json',
    note: 'For a system rather than a person' },
  { n: 'The memo as a PDF', kind: 'pdf', note: 'Same words, another file' },
  { n: 'The memo as Markdown', kind: 'md', note: 'Same words, another file' },
];

/* run the journey, then make the other thing out of it */
function flowMore(kind) {
  flowRedline(RD_FLOWS[1]);
  /* it waits for the findings rather than for a clock: the journey
     has questions in it, and the artifact cannot exist until they
     are answered */
  const tick = () => {
    const m = (thread?.messages || []).slice().reverse().find(x => x.makeMore);
    if (!m) return setTimeout(tick, 700);
    const { doc, pb, F, review } = m.makeMore;
    const id = kind === 'sheet' ? rdIssuesSheet(doc, pb, F)
      : kind === 'deck' ? rdIssuesDeck(doc, pb, F)
      : kind === 'mail' ? rdIssuesMail(doc, pb, F, review)
      : kind === 'nmap' ? rdNmapArtifact(doc, pb, F)
      : kind === 'nmail' ? rdNmapMail(doc, pb, F)
      : kind === 'pmail' ? rdPatternMail(doc, pb, F)
      : kind === 'path' ? rdPathArtifact(doc, pb, F)
      : kind === 'json' ? rdJsonArtifact(doc, pb, F)
      : kind === 'pdf' ? rdAsFile(doc, pb, F, review, 'pdf')
      : kind === 'md' ? rdAsFile(doc, pb, F, review, 'md')
      : rdIssuesMemo(doc, pb, F, review);
    rdMoreOut(m, id, kind === 'sheet' ? 'the table a deal lead reads instead of the contract'
      : kind === 'deck' ? 'for the call where nobody will open the contract'
      : kind === 'mail' ? 'the covering note, with the redline attached'
      : kind === 'nmap' ? 'what to hold, what to trade, and what moves with what'
      : kind === 'nmail' ? 'the map in words, internal'
      : kind === 'pmail' ? 'the covering note, written from what happened last time'
      : kind === 'path' ? 'the route to a signature, and who has to say yes'
      : kind === 'json' ? 'the same findings, for a system rather than a person'
      : (kind === 'pdf' || kind === 'md') ? 'the same memo, as a file'
      : 'one page, for whoever has to approve something',
      kind === 'pmail' ? rdPatternSay(doc) : null);
  };
  setTimeout(tick, 2000);
}

/* ── the note as the work ────────────────────────────────────────
   Not the end of a redline: a lawyer who already knows what they
   want to say and wants it said the way they say it. */
const EM_FLOWS = [
  { n: 'Redraft a note in my tone', note: 'Habits the agent remembers, said not asked',
    say: 'Help me redraft the email on RQ-1047 in my tone and the way I usually '
       + 'structure these, to send to the counterparty' },
  { n: 'A note when the request is not named', note: 'It asks which request first',
    say: 'Draft an email to the counterparty following my usual structure' },
  { n: 'Correcting the agent\u2019s memory of you', note: 'Said in passing, kept for next time',
    say: 'Redraft the email on RQ-1047 in my tone, no call this time' },
  { n: 'A note written for how that firm negotiates',
    note: 'Their habits, used in the letter and never said in it',
    say: 'Draft the email on RQ-1047 in my tone and the way Acme usually negotiates' },
  { n: 'A firm we have one round with',
    note: 'One thread is an anecdote, and it says so',
    say: 'Draft an email to Alpen Bank in my tone' },
];

/* ── the request as the subject ──────────────────────────────────
   Not a document journey: these start from a ticket, and what they
   add is reading everything it touches at once. */
const WK_FLOWS = [
  { n: 'Redline the latest document on a ticket',
    say: 'Fetch the latest document on RQ-1047 and redline it against our playbook',
    note: 'Newest by its last version, then filed back as the next one' },
  { n: 'Where a request stands',
    say: 'What is the latest on RQ-1047?',
    note: 'Every source it touches, with which said what' },
  { n: 'Update a request',
    say: 'Update RQ-1047 — assign to Grace Coleman, due Friday, mark it urgent',
    note: 'Shown before it is written, because others see it' },
  { n: 'What I should be doing today',
    say: 'What should I be doing today?',
    note: 'Ordered by what goes wrong, not by date' },
  { n: 'Help me negotiate this',
    say: 'Help me negotiate with Acme Corp — they are refusing to move on limitation of '
       + 'liability and want the cap at 12 months. What should I say?',
    note: 'Points, with what each rests on' },
  { n: 'A summary of every open request',
    say: 'Make a summary doc of all my open requests',
    note: 'Four states, and a note that sends it' },
];

/* ── which journeys are on the menu ──────────────────────────────
   Empty means all of them, which is the normal state: the menu is a
   way to walk every journey the prototype can do. For a showing it
   can be narrowed to a few by naming them here — that is what this
   list is for — and emptying it again puts the whole menu back.
------------------------------------------------------------------ */
/* making a skill, in the chat (skill-new.js) */
const SKN_FLOWS = [
  { n: 'Create a skill from a description',
    say: 'Create a skill that checks a supplier’s NDA against our playbook and tells the business if they can sign',
    note: 'Questions first, then a draft to save into Skills' },
  { n: 'Create a skill, without saying what for',
    say: 'I want to create a skill',
    note: 'It asks what the skill is for' },
];

const FLOWS_SHOWN = [];
const flowOn = (f) => !FLOWS_SHOWN.length || FLOWS_SHOWN.includes(f.n);

const FLOWS = [
  { group: 'Redline journeys', items: RD_FLOWS.filter(flowOn).map(f => ({
      n: f.n,
      note: f.todo ? 'Not built yet \u00b7 ' + f.todo : f.note,
      run: () => flowRedline(f),
    })) },

  { group: 'Templates and drafting', items: TP_FLOWS.filter(flowOn).map(f => ({
      n: f.n, note: f.note, run: () => flowSay(f),
    })) },

  { group: 'Skills', items: SKN_FLOWS.filter(flowOn).map(f => ({
      n: f.n, note: f.note, run: () => flowSay(f),
    })) },

  { group: 'From a request', items: WK_FLOWS.filter(flowOn).map(f => ({
      n: f.n, note: f.note, run: () => flowSay(f),
    })) },

  { group: 'Writing the note', items: EM_FLOWS.filter(flowOn).map(f => ({
      n: f.n, note: f.note, run: () => flowSay(f),
    })) },

  { group: 'Out of the same analysis', items: RD_MORE_FLOWS.filter(flowOn).map(f => ({
      n: f.n, note: f.note, run: () => flowMore(f.kind),
    })) },
].filter(g => g.items.length);

/* ── a journey by address ────────────────────────────────────────
   ?flow=<the line's name> runs that line once the app is up, exactly
   as picking it from the menu does, so a link can land on a journey
   (the app's /dev/chat-flows page links each one here, to watch the
   prototype beside the real agent). An unknown name does nothing. */
function flowRun(name) {
  const it = FLOWS.flatMap(g => g.items).find(x => x.n === name);
  if (!it) return false;
  (it.run || it.go)();
  return true;
}

/* ── parked ──────────────────────────────────────────────────────
   Addresses into the rest of the app: the chat, the seeded reviews,
   the shelves, the work, the agents. They are reachable from the
   rail itself, so in a menu about the journeys they were a second
   navigation competing with the first — and the journeys are what
   this control is for. Kept whole rather than deleted: the day
   somebody wants to demo the empty-playbook case again, it is one
   line to put them back.
------------------------------------------------------------------ */
const FLOWS_PARKED = [
  { group: 'The chat', items: [
    { n: 'New chat', go: () => go('home') },
    { n: 'A finished conversation', go: () => (location.hash = '#chat/ses-red') },
    { n: 'A conversation with colleagues in it', go: () => (location.hash = '#chat/ses-team') },
    { n: 'One that wrote a document', go: () => (location.hash = '#chat/ses-mail-inline') },
    { n: 'One that built a deck', go: () => (location.hash = '#chat/ses-deck') },
  ] },

  { group: 'Redlines and reviews', items: [
    { n: 'Acme — their redline of our MSA', go: () => mxOpen('requests', 'REQ-149') },
    { n: 'Acme — the implementation SOW', go: () => mxOpen('requests', 'REQ-152') },
    { n: 'Birch Labs — NDA on their paper', go: () => mxOpen('requests', 'REQ-151') },
    { n: 'Kestrel — supplier agreement', go: () => mxOpen('requests', 'REQ-150') },
    { n: 'Harbor Retail — their changes to our DPA', go: () => mxOpen('requests', 'REQ-146') },
    { n: 'A playbook that covers none of it', note: 'The empty case',
      go: () => (location.search = '?review=unmatched') },
  ] },

  { group: 'Playbooks and templates', items: [
    { n: 'Playbooks', go: () => go('playbooks') },
    { n: 'Build a playbook with AI', go: () => (location.hash = '#playbooks/new') },
    { n: 'Templates', go: () => go('templates') },
  ] },

  { group: 'The work', items: [
    { n: 'Requests', go: () => go('intake') },
    { n: 'Contracts', go: () => go('requests') },
    { n: 'Repository', go: () => go('repository') },
    { n: 'Projects', go: () => go('projects') },
  ] },

  { group: 'Agents and elsewhere', items: [
    { n: 'Agents', go: () => go('agents') },
    { n: 'Build an agent', go: () => (location.hash = '#agents/new') },
    { n: 'Horizon — the standing watch', note: 'Hidden from the rail',
      go: () => (location.hash = '#horizon') },
    { n: 'Settings', go: () => (location.hash = '#settings/general') },
  ] },
];

/* ── the one journey an address cannot reach ──────────────────────
   It begins with two things attached, so the line attaches them and
   asks, exactly as a person would. */
function flowRedline(f) {
  f = f || RD_FLOWS[1];
  const all = typeof rdPlaybooks === 'function' ? rdPlaybooks() : [];
  /* an id with no playbook behind it is dropped, not stubbed: a stub
     becomes a pill with a name nobody recognises, which is then read
     as a document and quietly counted as one */
  const pbOf = (id) => all.find(b => b.id === id) || null;
  const docs = [...(f.docs || [f.doc]), ...(f.yard ? [f.yard] : [])];
  const pbs = (f.pbs || [f.pb]).map(pbOf).filter(Boolean);

  if (typeof PK_SRC_ON !== 'undefined') PK_SRC_ON = [];
  const pills = [
    ...docs.map(n => ({ kind: 'file', icon: 'doc', label: n })),
    /* a playbook that arrived as a spreadsheet is a file like any
       other until something reads it (case 5) */
    ...(f.pbFile ? [{ kind: 'file', icon: f.pbIcon || 'sheet', label: f.pbFile }] : []),
    ...pbs.map(b => ({ kind: 'source', icon: 'playbooks', label: b.name })),
  ];

  go('home');
  setTimeout(() => {
    startThread(f.say || 'Redline this against our playbook', { pills });
    /* case 8 is the same document again, later, against the next one —
       the second ask is a follow-up, not a new conversation.

       It waits for the pass before it to finish rather than firing on
       a timer: the journey has questions in it now, and a demo that
       asks the next playbook while you are still answering the last
       one is not the journey. */
    const later = (rest) => {
      if (!rest.length) return;
      const b = pbOf(rest[0]);
      if (!b) return later(rest.slice(1));
      const want = (window.__rdPassesAtStart || 0) + 1;
      const tick = () => {
        const done = (typeof thread !== 'undefined' && thread.rdPasses || []).length;
        if (done < want) return setTimeout(tick, 600);
        window.__rdPassesAtStart = done;
        say('user', `Now check it against the ${b.name} playbook`,
          { pills: [{ kind: 'source', icon: 'playbooks', label: b.name }] });
        paintThread();
        answer(`Now check it against the ${b.name} playbook`,
          [{ kind: 'file', icon: 'doc', label: docs[0] },
           { kind: 'source', icon: 'playbooks', label: b.name }]);
        setTimeout(() => later(rest.slice(1)), 1200);
      };
      setTimeout(tick, 600);
    };
    window.__rdPassesAtStart = 0;
    if ((f.then || []).length) later(f.then);
  }, 60);
}

/* ── the control ─────────────────────────────────────────────── */
function flowsButton() {
  const b = h('button', {
    class: 'flows-btn', type: 'button', 'aria-haspopup': 'menu',
    title: 'Every flow in the prototype',
    onclick: (e) => { e.stopPropagation(); flowsMenu(e.currentTarget); },
  },
    h('span', { class: 'flows-ic', 'aria-hidden': 'true',
      html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
          + 'stroke-linecap="round" stroke-linejoin="round">'
          + '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="12" r="2.4"/>'
          + '<circle cx="6" cy="18" r="2.4"/>'
          + '<path d="M8.4 6h4.2a3 3 0 0 1 3 3v.6M8.4 18h4.2a3 3 0 0 0 3-3v-.6"/></svg>' }),
    h('span', { class: 'flows-t' }, 'Flows'),
    h('span', { class: 'caret', 'aria-hidden': 'true' }));
  return b;
}

function flowsMenu(anchor) {
  document.querySelector('.flows-menu')?.remove();
  const menu = h('div', { class: 'flows-menu', role: 'menu' });

  for (const sec of FLOWS) {
    menu.append(h('p', { class: 'flows-sec' }, sec.group));
    for (const it of sec.items) {
      menu.append(h('button', {
        class: 'flows-row', type: 'button', role: 'menuitem',
        onclick: (e) => {
          e.stopPropagation();
          shut();
          /* a run sets something up and then lands; a go only lands */
          (it.run || it.go)();
        },
      },
        h('span', { class: 'flows-n' }, it.n),
        it.note ? h('span', { class: 'flows-note' }, it.note) : null));
    }
  }

  const shut = () => {
    menu.remove();
    document.removeEventListener('click', shut);
    document.removeEventListener('keydown', onKey, true);
  };
  const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };

  document.body.append(menu);
  /* it hangs off the rail, upward, because the rail's foot is where it
     lives and there is never room below it */
  const r = anchor.getBoundingClientRect();
  /* tall enough to read, never the whole window: a menu that runs edge
     to edge stops looking like a menu. It hangs down from the control,
     which sits at the top of the rail, and is pinned to a place that
     fits if the window is short. */
  /* as tall as the window allows. The old cap of 560px cut the list
     at case 8 on a laptop and there was nothing on the screen saying
     the rest existed — a demo control that hides half the demo. */
  const h2 = Math.min(menu.offsetHeight, innerHeight - 28);
  menu.style.maxHeight = h2 + 'px';
  menu.style.left = Math.round(r.left) + 'px';
  menu.style.top = Math.round(Math.min(r.bottom + 6, innerHeight - 14 - h2)) + 'px';
  /* the fade is only there while there is something under it */
  const fade = () => menu.classList.toggle('more',
    menu.scrollTop + menu.clientHeight < menu.scrollHeight - 4);
  fade();
  menu.addEventListener('scroll', fade, { passive: true });

  menu.addEventListener('click', (e) => e.stopPropagation());
  setTimeout(() => {
    document.addEventListener('click', shut);
    document.addEventListener('keydown', onKey, true);
  }, 0);
}
