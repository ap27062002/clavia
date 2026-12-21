/* ==================================================================
   Clavia for Word · the longer flows in the Toolkit: drafting,
   translation, redaction, memos, a data protection check and a closing
   checklist. Each is Set up → Run → Review, and nothing touches the
   document until a button says so. Rules and sample text stand in for
   the model. Loaded after word-tools.js.
   ================================================================== */

/* ---- shared pieces ---- */
function wfPage(c, t, step, ...kids) {
  const steps = h('ol', { class: 'wf-steps' }, ...['Set up', 'Run', 'Review'].map((s, i) => h('li', { class: i < step ? 'done' : i === step ? 'on' : '' }, s)));
  const body = h('div', { class: 'wt-body' }, steps, ...kids.filter(Boolean));
  c.sheet.replaceChildren(c.top(t.name, c.home), body);
  return body;
}
/* the run: what the agent is doing, one line at a time. Leaving the page cancels it */
function wfRun(c, t, lines, done) {
  const ul = h('ul', { class: 'wf-run', 'aria-live': 'polite' });
  const body = wfPage(c, t, 1, ul);
  let i = 0;
  const next = () => {
    if (!body.isConnected) return;
    [...ul.children].forEach(li => li.className = 'done');
    if (i >= lines.length) return done();
    ul.append(h('li', { class: 'on' }, lines[i++]));
    setTimeout(next, 380);
  };
  next();
}
const wfField = (label, el) => h('div', { class: 'wf-f' }, h('label', { class: 'wt-lbl' }, label), el);
const wfSelect = (opts, val) => { const s = h('select', { class: 'wt-sel' }, ...opts.map(o => h('option', { value: o[0] }, o[1]))); if (val) s.value = val; return s; };
const wfInput = (value, ph) => { const i = h('input', { class: 'wt-sel', type: 'text', placeholder: ph || '' }); i.value = value || ''; return i; };
function wfSeg(opts, val, on) {
  const el = h('div', { class: 'wt-seg' }); el.value = val;
  for (const [k, label] of opts) el.append(h('button', { type: 'button', 'aria-pressed': String(k === val), onclick: e => { el.value = k; [...el.children].forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); on && on(k); } }, label));
  return el;
}
const wfCheck = (label, on, extra) => { const box = h('input', { type: 'checkbox' }); box.checked = on; const el = h('label', { class: 'wf-ck' }, box, h('span', {}, label), extra || null); el.box = box; return el; };
const wfBtn = (label, fn, ghost) => h('button', { type: 'button', class: 'wt-btn' + (ghost ? ' ghost' : ''), onclick: e => fn(e.currentTarget) }, label);
const wfSpent = (b, label) => { b.textContent = label; b.disabled = true; };
function wfDownload(name, text, type = 'text/plain') {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const wfDoc = (name, title, body) => wfDownload(name, `<html><head><meta charset="utf-8"><title>${wtEsc(title)}</title></head><body style="font-family:Calibri,sans-serif">${body}</body></html>`, 'application/msword');
const wfHtml = text => String(text).split(/\n+/).filter(Boolean).map(p => `<p>${wtEsc(p)}</p>`).join('');
const wfCopy = (text, b) => (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => b.textContent = 'Copied ✓', () => b.textContent = 'Select the text to copy');
const wfToday = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
function wfParties(d) {
  const m = /between\s+(.{3,70}?),?\s+(?:an?\s[^,]*,\s*)?\(.{0,40}?\)\s+and\s+(.{3,70}?),\s/i.exec(d.text) || /between\s+(.{3,60}?),\s+a[^()]*\([^)]*\)\s+and\s+(.{3,60}?),/i.exec(d.text) || /between\s+(.{3,40}?)\s+and\s+(.{3,40}?)[(,.]/i.exec(d.text);
  return m ? [m[1].trim(), m[2].trim()] : ['Northwind Cloud Services, Inc.', 'Acme Retail Holdings Ltd.'];
}

/* ---- drafting a clause ---- */
const WF_STANCE = [['ours', 'Favours us'], ['mid', 'Balanced'], ['theirs', 'Concession']];
const WF_CLAUSES = {
  liability: { name: 'Limitation of Liability', re: /liabilit|cap/i, unit: 'Cap (months of fees)', n: { ours: 6, mid: 12, theirs: 24 }, f: (n, s) => `Each party’s aggregate liability under this Agreement shall not exceed the fees paid or payable in the ${n} months before the event giving rise to the claim. ${s === 'ours' ? 'Provider is not liable for loss of profit, revenue, data or any indirect or consequential loss.' : 'Neither party is liable for indirect or consequential loss.'}${s === 'theirs' ? ' Breach of confidentiality and data protection obligations is capped separately at two times that amount.' : ''} Nothing limits liability for fraud or for death or personal injury caused by negligence.` },
  confid: { name: 'Confidentiality', re: /confiden|secre/i, unit: 'Survival (years)', n: { ours: 7, mid: 5, theirs: 3 }, f: (n, s) => `Each party shall hold the other party’s Confidential Information in confidence, use it only for the purposes of this Agreement and disclose it only to personnel and advisers who need to know it and are bound by equivalent duties. These obligations survive for ${n} years after termination${s === 'ours' ? ', and for trade secrets for as long as they remain trade secrets' : ''}.` },
  tfc: { name: 'Termination for Convenience', re: /terminat|convenience|exit/i, unit: 'Notice (days)', n: { ours: 30, mid: 60, theirs: 90 }, f: (n, s) => `${s === 'ours' ? 'Customer' : 'Either party'} may terminate this Agreement or any SOW for convenience on ${n} days’ written notice. Customer shall pay for Services performed up to the effective date of termination${s === 'theirs' ? ' and reasonable, documented wind-down costs' : ''}.` },
  indem: { name: 'Indemnification', re: /indemn/i, unit: 'Notice of claim (days)', n: { ours: 30, mid: 20, theirs: 10 }, f: (n, s) => `${s === 'ours' ? 'Provider' : 'Each party'} shall defend and indemnify ${s === 'ours' ? 'Customer' : 'the other party'} against third-party claims that its deliverables or materials infringe intellectual property rights, or that arise from its breach of confidentiality or its wilful misconduct. The indemnified party shall give notice within ${n} days of becoming aware of a claim and shall allow the indemnifying party to control the defence.` },
  data: { name: 'Data Protection', re: /data|privacy|gdpr|breach/i, unit: 'Breach notice (hours)', n: { ours: 24, mid: 48, theirs: 72 }, f: n => `Provider shall process personal data only on Customer’s documented instructions, apply appropriate technical and organisational measures, ensure its personnel are bound by confidentiality, and notify Customer of a personal data breach without undue delay and in any event within ${n} hours.` },
  nonsol: { name: 'Non-Solicitation', re: /solicit|poach|hire/i, unit: 'Duration (months)', n: { ours: 18, mid: 12, theirs: 6 }, f: n => `During the term and for ${n} months afterwards, neither party shall knowingly solicit for employment any person of the other party who was materially involved in the Services. General recruitment advertising does not breach this clause.` },
};

/* ---- drafting a whole document ---- */
const WF_DOCS = {
  nda: { name: 'Mutual NDA', f: v => ['MUTUAL NON-DISCLOSURE AGREEMENT', `This Agreement is dated ${v.date} between ${v.a} and ${v.b}.`, `1. Purpose. The parties will exchange Confidential Information to evaluate ${v.purpose}.`, '2. Obligations. Each party shall keep the other’s Confidential Information secret, use it only for the Purpose and share it only with those who need to know.', '3. Exclusions. Information that is public, already known, independently developed or lawfully received from a third party is not Confidential Information.', `4. Term. This Agreement lasts ${v.term}; the duty of confidence survives for a further three years.`, `5. Governing Law. This Agreement is governed by the laws of ${v.law}.`] },
  sow: { name: 'Statement of Work', f: v => ['STATEMENT OF WORK No. 1', `Made on ${v.date} under the agreement between ${v.a} and ${v.b}.`, `1. Scope. Provider shall deliver ${v.purpose}.`, '2. Deliverables and milestones. [To be listed with dates and acceptance criteria.]', `3. Term. This SOW runs for ${v.term}.`, '4. Fees. [Amount and invoicing schedule.]', '5. Precedence. The master agreement prevails over this SOW unless this SOW expressly overrides a numbered section.'] },
  amend: { name: 'Amendment', f: v => ['AMENDMENT No. 1', `Dated ${v.date}, between ${v.a} and ${v.b}.`, `1. Background. The parties wish to amend their agreement to cover ${v.purpose}.`, '2. Amendments. [Section to be amended] is deleted and replaced with: [new wording].', `3. Duration. The amendment applies for ${v.term} from the date above.`, '4. Effect. All other terms remain in full force.', `5. Governing Law. This Amendment is governed by the laws of ${v.law}.`] },
  notice: { name: 'Notice of non-renewal', f: v => [`${v.date}`, `To: ${v.a}`, `From: ${v.b}`, 'Subject: Notice of non-renewal', `We give notice that we will not renew our agreement concerning ${v.purpose} at the end of its current term of ${v.term}.`, 'This notice does not waive any right or accrued obligation. Please confirm receipt in writing.', 'Yours faithfully,', '[Authorised signatory]'] },
};

/* ---- translation: the sample agreements, sentence for sentence ---- */
const WF_LANG = [['fr', 'French'], ['de', 'German'], ['es', 'Spanish']];
const WF_TM = [
  ['MASTER SERVICES AGREEMENT', 'CONTRAT-CADRE DE SERVICES', 'RAHMENDIENSTLEISTUNGSVERTRAG', 'CONTRATO MARCO DE SERVICIOS'],
  ['1. Services', '1. Services', '1. Leistungen', '1. Servicios'],
  ['2. Fees and Payment', '2. Honoraires et paiement', '2. Vergütung und Zahlung', '2. Honorarios y pago'],
  ['3. Term and Termination', '3. Durée et résiliation', '3. Laufzeit und Kündigung', '3. Duración y resolución'],
  ['4. Confidentiality', '4. Confidentialité', '4. Vertraulichkeit', '4. Confidencialidad'],
  ['5. Governing Law', '5. Droit applicable', '5. Anwendbares Recht', '5. Ley aplicable'],
  ['1. Confidentiality', '1. Confidentialité', '1. Vertraulichkeit', '1. Confidencialidad'],
  ['2. Term', '2. Durée', '2. Laufzeit', '2. Duración'],
  ['3. Governing Law', '3. Droit applicable', '3. Anwendbares Recht', '3. Ley aplicable'],
  ['This Master Services Agreement (the “Agreement”) is entered into as of November 15, 2026 (the “Effective Date”) by and between Northwind Cloud Services, Inc., a Delaware corporation (“Provider”), and Acme Retail Holdings Ltd., a company incorporated in England and Wales (“Customer”).',
    'Le présent Contrat-cadre de services (le « Contrat ») est conclu le 15 novembre 2026 (la « Date d’effet ») entre Northwind Cloud Services, Inc., société de droit du Delaware (le « Prestataire »), et Acme Retail Holdings Ltd., société immatriculée en Angleterre et au Pays de Galles (le « Client »).',
    'Dieser Rahmendienstleistungsvertrag (der „Vertrag“) wird zum 15. November 2026 (das „Datum des Inkrafttretens“) zwischen Northwind Cloud Services, Inc., einer Gesellschaft nach dem Recht von Delaware („Anbieter“), und Acme Retail Holdings Ltd., einer in England und Wales eingetragenen Gesellschaft („Kunde“), geschlossen.',
    'El presente Contrato Marco de Servicios (el «Contrato») se celebra a 15 de noviembre de 2026 (la «Fecha de Entrada en Vigor») entre Northwind Cloud Services, Inc., sociedad de Delaware (el «Proveedor»), y Acme Retail Holdings Ltd., sociedad constituida en Inglaterra y Gales (el «Cliente»).'],
  ['1.1 Provider shall perform the services described in one or more statements of work executed by the parties (each, an “SOW”). Each SOW is incorporated into this Agreement. In the event of a conflict, this Agreement shall control unless the SOW expressly states that it overrides a specific section of this Agreement.',
    '1.1 Le Prestataire exécute les services décrits dans un ou plusieurs énoncés des travaux signés par les parties (chacun, un « SOW »). Chaque SOW est incorporé au présent Contrat. En cas de conflit, le présent Contrat prévaut, sauf si le SOW indique expressément qu’il déroge à un article précis du présent Contrat.',
    '1.1 Der Anbieter erbringt die in einer oder mehreren von den Parteien unterzeichneten Leistungsbeschreibungen (jeweils ein „SOW“) beschriebenen Leistungen. Jedes SOW ist Bestandteil dieses Vertrags. Bei Widersprüchen geht dieser Vertrag vor, sofern das SOW nicht ausdrücklich erklärt, eine bestimmte Bestimmung dieses Vertrags abzuändern.',
    '1.1 El Proveedor prestará los servicios descritos en una o varias órdenes de trabajo firmadas por las partes (cada una, un «SOW»). Cada SOW se incorpora al presente Contrato. En caso de conflicto, prevalecerá este Contrato, salvo que el SOW indique expresamente que deja sin efecto una cláusula concreta del mismo.'],
  ['1.2 Provider shall perform the Services in a professional and workmanlike manner, consistent with generally recognised industry standards.',
    '1.2 Le Prestataire exécute les Services de manière professionnelle et dans les règles de l’art, conformément aux normes généralement reconnues du secteur.',
    '1.2 Der Anbieter erbringt die Leistungen fachgerecht und sorgfältig entsprechend den allgemein anerkannten Branchenstandards.',
    '1.2 El Proveedor prestará los Servicios de forma profesional y diligente, conforme a los estándares del sector generalmente reconocidos.'],
  ['2.1 Customer shall pay the fees set out in each SOW. Provider shall invoice Customer monthly in arrears. Invoices are due within sixty (60) days of receipt of a correct and undisputed invoice.',
    '2.1 Le Client paie les honoraires prévus dans chaque SOW. Le Prestataire facture mensuellement à terme échu. Les factures sont payables dans les soixante (60) jours suivant la réception d’une facture exacte et non contestée.',
    '2.1 Der Kunde zahlt die in jedem SOW festgelegte Vergütung. Der Anbieter rechnet monatlich nachträglich ab. Rechnungen sind innerhalb von sechzig (60) Tagen nach Zugang einer ordnungsgemäßen und unbestrittenen Rechnung fällig.',
    '2.1 El Cliente pagará los honorarios fijados en cada SOW. El Proveedor facturará mensualmente a mes vencido. Las facturas vencen a los sesenta (60) días de la recepción de una factura correcta y no discutida.'],
  ['2.2 Late payments shall bear interest at 1.0% per month or the maximum rate permitted by law, whichever is lower.',
    '2.2 Les retards de paiement portent intérêt au taux de 1,0 % par mois ou au taux maximal autorisé par la loi, le plus faible des deux étant retenu.',
    '2.2 Verspätete Zahlungen werden mit 1,0 % pro Monat oder dem gesetzlich zulässigen Höchstsatz verzinst, je nachdem, welcher niedriger ist.',
    '2.2 Los pagos atrasados devengarán un interés del 1,0 % mensual o el tipo máximo permitido por la ley, si fuera inferior.'],
  ['2.3 Provider may increase fees no more than once per contract year, by no more than the lesser of 3% or CPI, upon ninety (90) days’ written notice.',
    '2.3 Le Prestataire ne peut augmenter ses honoraires qu’une fois par année contractuelle, dans la limite du moins élevé entre 3 % et l’indice des prix à la consommation, moyennant un préavis écrit de quatre-vingt-dix (90) jours.',
    '2.3 Der Anbieter darf die Vergütung höchstens einmal je Vertragsjahr um höchstens den niedrigeren Wert aus 3 % oder Verbraucherpreisindex erhöhen, mit einer schriftlichen Ankündigung von neunzig (90) Tagen.',
    '2.3 El Proveedor podrá subir los honorarios como máximo una vez por año contractual, en no más del menor entre el 3 % y el IPC, con un preaviso escrito de noventa (90) días.'],
  ['3.1 This Agreement commences on the Effective Date and continues for two (2) years, and thereafter renews automatically for successive one-year terms unless either party gives notice of non-renewal at least ninety (90) days before the end of the then-current term.',
    '3.1 Le présent Contrat prend effet à la Date d’effet pour une durée de deux (2) ans, puis se renouvelle automatiquement par périodes successives d’un an, sauf préavis de non-renouvellement donné par l’une des parties au moins quatre-vingt-dix (90) jours avant le terme de la période en cours.',
    '3.1 Dieser Vertrag beginnt am Datum des Inkrafttretens, läuft zwei (2) Jahre und verlängert sich anschließend automatisch um jeweils ein Jahr, sofern nicht eine Partei mindestens neunzig (90) Tage vor Ablauf der laufenden Periode die Nichtverlängerung anzeigt.',
    '3.1 El presente Contrato entra en vigor en la Fecha de Entrada en Vigor, tiene una duración de dos (2) años y se renueva automáticamente por periodos anuales, salvo que una de las partes notifique su no renovación con al menos noventa (90) días de antelación al vencimiento del periodo en curso.'],
  ['3.2 Customer may terminate this Agreement or any SOW for convenience on sixty (60) days’ written notice, subject to payment for Services performed up to the effective date of termination.',
    '3.2 Le Client peut résilier le présent Contrat ou tout SOW pour convenance moyennant un préavis écrit de soixante (60) jours, sous réserve du paiement des Services exécutés jusqu’à la date d’effet de la résiliation.',
    '3.2 Der Kunde kann diesen Vertrag oder ein SOW ohne Angabe von Gründen mit einer schriftlichen Frist von sechzig (60) Tagen kündigen; die bis zum Wirksamwerden der Kündigung erbrachten Leistungen sind zu vergüten.',
    '3.2 El Cliente podrá resolver este Contrato o cualquier SOW por conveniencia con un preaviso escrito de sesenta (60) días, abonando los Servicios prestados hasta la fecha efectiva de la resolución.'],
  ['3.3 Either party may terminate this Agreement upon written notice if the other party materially breaches this Agreement and fails to cure the breach within thirty (30) days.',
    '3.3 Chaque partie peut résilier le présent Contrat par notification écrite si l’autre partie commet un manquement substantiel et n’y remédie pas dans un délai de trente (30) jours.',
    '3.3 Jede Partei kann diesen Vertrag schriftlich kündigen, wenn die andere Partei ihn wesentlich verletzt und die Verletzung nicht innerhalb von dreißig (30) Tagen behebt.',
    '3.3 Cualquiera de las partes podrá resolver este Contrato mediante notificación escrita si la otra incumple gravemente y no subsana el incumplimiento en treinta (30) días.'],
  ['4.1 Each party shall hold the other party’s Confidential Information in confidence and use it only to perform or receive the Services.',
    '4.1 Chaque partie préserve la confidentialité des Informations confidentielles de l’autre partie et ne les utilise que pour exécuter ou recevoir les Services.',
    '4.1 Jede Partei behandelt die vertraulichen Informationen der anderen Partei vertraulich und nutzt sie nur zur Erbringung oder zum Empfang der Leistungen.',
    '4.1 Cada parte mantendrá la confidencialidad de la Información Confidencial de la otra y la usará únicamente para prestar o recibir los Servicios.'],
  ['5.1 This Agreement is governed by the laws of England and Wales, and the parties submit to the exclusive jurisdiction of its courts.',
    '5.1 Le présent Contrat est régi par le droit d’Angleterre et du Pays de Galles, et les parties se soumettent à la compétence exclusive de leurs tribunaux.',
    '5.1 Dieser Vertrag unterliegt dem Recht von England und Wales; die Parteien unterwerfen sich der ausschließlichen Zuständigkeit der dortigen Gerichte.',
    '5.1 El presente Contrato se rige por las leyes de Inglaterra y Gales, y las partes se someten a la jurisdicción exclusiva de sus tribunales.'],
  ['Each party shall keep the other party’s Confidential Information secret and use it only for the Purpose.', 'Chaque partie garde secrètes les Informations confidentielles de l’autre partie et ne les utilise que pour l’Objet.', 'Jede Partei hält die vertraulichen Informationen der anderen Partei geheim und nutzt sie nur für den Zweck.', 'Cada parte mantendrá en secreto la Información Confidencial de la otra y la usará solo para la Finalidad.'],
  ['This Agreement continues for five years from the Effective Date.', 'Le présent Contrat dure cinq ans à compter de la Date d’effet.', 'Dieser Vertrag läuft fünf Jahre ab dem Datum des Inkrafttretens.', 'El presente Contrato dura cinco años desde la Fecha de Entrada en Vigor.'],
  ['This Agreement is governed by the laws of the State of New York.', 'Le présent Contrat est régi par le droit de l’État de New York.', 'Dieser Vertrag unterliegt dem Recht des Staates New York.', 'El presente Contrato se rige por las leyes del Estado de Nueva York.'],
];
const wfKey = t => String(t).replace(/\s+/g, ' ').trim();
function wfTranslate(text, lang) {
  const row = WF_TM.find(r => wfKey(r[0]) === wfKey(text));
  return row ? row[1 + WF_LANG.findIndex(l => l[0] === lang)] : null;
}

/* ---- redaction: what counts as sensitive ---- */
const WF_PII = [
  { id: 'party', name: 'Company names', on: true, tag: 'Company', re: /\b(?:[A-Z][A-Za-z&]+ ){0,4}[A-Z][A-Za-z&]+,? (?:Inc\.|Ltd\.?|LLC|LLP|PLC|GmbH|Limited\b|Corporation\b)/g },
  { id: 'person', name: 'People', on: true, tag: 'Person', re: /\b(?:Mr|Mrs|Ms|Dr|Mx)\.? [A-Z][a-z]+(?: [A-Z][a-z]+)?/g },
  { id: 'contact', name: 'Emails and phone numbers', on: true, tag: 'Contact', re: /[\w.+-]+@[\w-]+\.[\w.-]*\w|\+\d[\d ()-]{7,}\d/g },
  { id: 'money', name: 'Money and percentages', on: true, tag: 'Amount', re: /[$£€₹]\s?\d[\d,]*(?:\.\d+)?(?:\s?million)?|\b\d+(?:\.\d+)?%/g },
  { id: 'date', name: 'Dates', on: true, tag: 'Date', re: /\b(?:\d{1,2} )?(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?: \d{1,2},)? \d{4}\b/g },
  { id: 'period', name: 'Durations and notice periods', on: false, tag: 'Period', re: /\b[a-z-]+ \(\d+\) (?:days?|months?|years?)|\b\d+ (?:days?|months?|years?)\b/gi },
  { id: 'place', name: 'Places and governing law', on: false, tag: 'Place', re: /\bEngland and Wales\b|\bState of New York\b|\bNew York\b|\bDelaware\b|\bCalifornia\b/g },
];
/* where `find` next stands on its own: "3%" is not found inside "13%" */
function wfAt(text, find, from = 0) {
  for (let at = text.indexOf(find, from); at >= 0; at = text.indexOf(find, at + 1)) {
    if (!(/^\w/.test(find) && /\w|\d[.,]/.test(text.slice(Math.max(0, at - 2), at).replace(/^.(?=[^.,]$)/, ''))) && !(/\w$/.test(find) && /^\w/.test(text.slice(at + find.length)))) return at;
  }
  return -1;
}
function wfSwapText(text, find, to) {
  let out = '', from = 0;
  for (let at = wfAt(text, find); at >= 0; at = wfAt(text, find, from)) { out += text.slice(from, at) + to; from = at + find.length; }
  return out + text.slice(from);
}
function wfFind(text, cats, custom) {
  const found = new Map();
  const add = (v, tag) => { if (!found.has(v)) found.set(v, { v, tag, n: 0 }); found.get(v).n++; };
  for (const c of cats) for (const m of text.matchAll(c.re)) add(m[0].replace(/^(?:And|Between) /, ''), c.tag);
  for (const w of custom) { const n = text.split(w).length - 1; for (let i = 0; i < n; i++) add(w, 'Other'); }
  return [...found.values()];
}

/* ---- data protection: what Article 28(3) asks of a processor clause ---- */
const WF_DPA = [
  ['Documented instructions', /documented instructions/i, 'Provider processes personal data only on Customer’s documented instructions.'],
  ['Personnel confidentiality', /personnel.{0,60}confidential/i, 'Provider ensures that personnel who process personal data are bound by confidentiality.'],
  ['Security measures', /technical and organisational|security measures/i, 'Provider applies appropriate technical and organisational security measures.'],
  ['Sub-processors', /sub-?processor/i, 'Provider engages no sub-processor without Customer’s prior written authorisation and flows down these obligations.'],
  ['Data subject rights', /data subject/i, 'Provider assists Customer in responding to requests from data subjects.'],
  ['Breach notification', /breach.{0,80}(?:hours|undue delay)|personal data breach/i, 'Provider notifies Customer of a personal data breach without undue delay.'],
  ['Deletion or return', /(?:delete|return).{0,40}personal data/i, 'At the end of the Services Provider will delete or return all personal data.'],
  ['Audits and information', /audit/i, 'Provider makes available the information needed to show compliance and allows audits.'],
];

/* the memo kinds as plain data: the panel and the chat write the same thing */
function wfMemoData(d, kind, who) {
  const risk = WT_RUN.risk(d), terms = WT_RUN.keyterms(d), miss = WT_RUN.missing(d), obl = WT_RUN.obligations(d);
  const hot = risk.rows.filter(r => r.sev !== 'ok');
  const [a, b] = wfParties(d);
  let title, text, table = null;
  if (kind === 'issues') {
    const rows = [['#', 'Clause', 'Issue', 'Priority', 'Suggested response']];
    hot.forEach(r => rows.push([String(rows.length), r.title, r.text.replace(/^Watch: /, 'Wording to check: '), r.sev === 'bad' ? 'High' : 'Medium', 'Redraft to our starting position']));
    miss.rows.forEach(r => rows.push([String(rows.length), r.title, 'Clause is missing', 'High', 'Add from the clause library']));
    title = 'Issues list'; text = rows.map(r => r.join('\t')).join('\n'); table = rows;
  } else {
    title = kind === 'exec' ? 'Executive summary' : 'Advice note';
    const lines = [`${title.toUpperCase()}: ${a} and ${b}`, `For: ${who} · ${wfToday()}`,
      `What it is: an agreement of ${d.secs.length} sections covering ${d.secs.map(s => s.head.toLowerCase()).slice(0, 6).join(', ')}.`,
      `Key terms: ${terms.rows.slice(0, 7).map(r => r.title.toLowerCase() + ' ' + r.text).join('; ') || 'none found'}.`,
      `Main risks: ${hot.slice(0, 3).map(r => r.title).join('; ') || 'nothing unusual found'}.`,
      `Missing protections: ${miss.rows.map(r => r.title).join(', ') || 'none'}.`];
    if (kind === 'advice') lines.push(`Obligations to diary: ${obl.rows.filter(r => r.sev === 'warn').slice(0, 4).map(r => r.title).join('; ') || 'none with a deadline'}.`, `Recommendation: ${miss.rows.length || hot.some(r => r.sev === 'bad') ? 'do not sign in this form; settle the points above first' : 'acceptable to proceed after a final read'}.`);
    text = lines.join('\n\n');
  }
  return { title, text, table };
}

function wfMailPoints(bridge, d) {
  const ch = bridge.changes ? bridge.changes() : [];
  const pts = ch.length ? ch.slice(0, 6).map(x => `• ${x.head}: ${x.ins && x.del ? `we have “${wtClip(x.ins, 70)}” in place of “${wtClip(x.del, 70)}”` : x.ins ? `we have added “${wtClip(x.ins, 90)}”` : `we have removed “${wtClip(x.del, 90)}”`}.`)
    : WT_RUN.risk(d).rows.filter(r => r.sev !== 'ok').slice(0, 5).map(r => `• ${r.title}: we would like to discuss this wording.`);
  return { ch, pts };
}
function wfMailText(d, pts, tone, to = '', note = '') {
  const [a] = wfParties(d);
  const open = { warm: 'I hope you are well. Thank you for the latest draft.', direct: 'Thank you for the latest draft.', firm: 'We have reviewed the latest draft. Several points need to change before we can proceed.' }[tone];
  const end = { warm: 'Happy to find a time to talk these through.', direct: 'Please confirm whether these are agreed.', firm: 'Please confirm your agreement in writing so that we can move to signature.' }[tone];
  return `Subject: ${a} agreement: our comments\n\nHi ${to || '[name]'},\n\n${open}\n\nOur main points:\n${pts.join('\n') || '• No open points found.'}\n\n${note ? note.replace(/^./, x => x.toUpperCase()).replace(/\.?$/, '.') + ' ' : ''}${end}\n\nKind regards`;
}

Object.assign(WT_UI, {
  draftclause(t, c) {
    const d = wtDoc(c.bridge);
    const ask = h('textarea', { class: 'wt-ta', rows: '2', placeholder: 'e.g. cap liability at 18 months of fees' });
    const type = wfSelect(Object.entries(WF_CLAUSES).map(([k, v]) => [k, v.name]));
    const num = wfInput(''); num.inputMode = 'numeric';
    const lbl = h('label', { class: 'wt-lbl' });
    const stance = wfSeg(WF_STANCE, 'mid', () => sync());
    const sync = () => { const k = WF_CLAUSES[type.value]; lbl.textContent = k.unit; num.value = k.n[stance.value]; };
    type.onchange = sync;
    ask.oninput = () => {
      const k = Object.keys(WF_CLAUSES).find(x => WF_CLAUSES[x].re.test(ask.value)); if (k) { type.value = k; sync(); }
      const n = /\d+/.exec(ask.value); if (n) num.value = n[0];
    };
    const go = () => {
      const k = WF_CLAUSES[type.value], n = parseInt(num.value, 10) || k.n[stance.value];
      const covered = d.secs.find(s => new RegExp(k.name.split(' ')[0], 'i').test(s.head));
      wfRun(c, t, [`Reading ${d.secs.length} sections`, 'Matching the parties and defined terms', `Drafting the ${k.name} clause`], () => {
        const out = h('textarea', { class: 'wt-ta wf-draft', rows: '9' }); out.value = k.f(n, stance.value);
        const state = h('div', { class: 'wt-note' });
        wfPage(c, t, 2, h('div', { class: 'wt-sum' }, k.name), covered ? h('p', { class: 'wt-note' }, `The document already has “${covered.raw}”. This is added as a new clause for you to merge.`) : null, out,
          h('div', { class: 'wt-acts' }, wfBtn('Insert as tracked change', b => { c.bridge.apply(k.name, out.value, true, 'track'); wfSpent(b, 'Inserted ✓'); state.textContent = 'Added at the end of the document.'; }), wfBtn('Copy', b => wfCopy(out.value, b), true), wfBtn('Start again', () => WT_UI.draftclause(t, c), true)), state);
      });
    };
    wfPage(c, t, 0, wfField('Describe what you need (optional)', ask), wfField('Clause', type), wfField('Position', stance), h('div', { class: 'wf-f' }, lbl, num), h('div', { class: 'wt-acts' }, wfBtn('Draft clause', go)));
    sync();
  },

  draftdoc(t, c) {
    const d = wtDoc(c.bridge), [a, b] = wfParties(d);
    const type = wfSelect(Object.entries(WF_DOCS).map(([k, v]) => [k, v.name]));
    const f = { a: wfInput(a), b: wfInput(b), date: wfInput(wfToday()), purpose: wfInput('', 'e.g. a data migration project'), term: wfInput('two years'), law: wfInput('England and Wales') };
    const go = () => {
      const k = WF_DOCS[type.value], v = Object.fromEntries(Object.entries(f).map(([n, el]) => [n, el.value.trim() || '[' + n + ']']));
      wfRun(c, t, ['Choosing the house template', 'Filling parties, dates and law from your answers', 'Checking what is still blank'], () => {
        const out = h('textarea', { class: 'wt-ta wf-draft', rows: '16' }); out.value = k.f(v).join('\n\n').replace(/([A-Za-z])\.\.(?!\.)/g, '$1.');
        const blanks = (out.value.match(/\[[^\]]+\]/g) || []).length;
        wfPage(c, t, 2, h('div', { class: 'wt-sum' }, `${k.name} drafted${blanks ? `, ${blanks} blank${blanks === 1 ? '' : 's'} to fill` : ''}.`), out,
          h('div', { class: 'wt-acts' }, wfBtn('Download Word file', () => wfDoc(k.name.replace(/\s+/g, '-') + '.doc', k.name, wfHtml(out.value))), wfBtn('Insert at end of document', x => { const [title, ...rest] = out.value.split(/\n+/).filter(Boolean); c.bridge.apply(title, rest.join(' '), true, 'track'); wfSpent(x, 'Inserted ✓'); }, true), wfBtn('Copy', x => wfCopy(out.value, x), true)));
      });
    };
    wfPage(c, t, 0, wfField('Document', type), wfField('Party A', f.a), wfField('Party B', f.b), wfField('Date', f.date), wfField('What is it about?', f.purpose), wfField('Term', f.term), wfField('Governing law', f.law), h('div', { class: 'wt-acts' }, wfBtn('Draft document', go)));
  },

  email(t, c) {
    const d = wtDoc(c.bridge);
    const tone = wfSeg([['warm', 'Warm'], ['direct', 'Direct'], ['firm', 'Firm']], 'direct');
    const to = wfInput('', 'Their name'), note = wfInput('', 'e.g. we need signature by Friday');
    const go = () => {
      const { ch, pts } = wfMailPoints(c.bridge, d);
      wfRun(c, t, [ch.length ? `Reading ${ch.length} changed paragraphs` : 'Reading the document', 'Picking the points that matter', 'Writing the email'], () => {
        const out = h('textarea', { class: 'wt-ta wf-draft', rows: '15' });
        out.value = wfMailText(d, pts, tone.value, to.value.trim(), note.value.trim());
        wfPage(c, t, 2, h('div', { class: 'wt-sum' }, 'Draft email. Nothing is sent from here.'), out, h('div', { class: 'wt-acts' }, wfBtn('Copy', x => wfCopy(out.value, x)), wfBtn('Download', () => wfDownload('cover-email.txt', out.value), true), wfBtn('Start again', () => WT_UI.email(t, c), true)));
      });
    };
    wfPage(c, t, 0, wfField('To', to), wfField('Tone', tone), wfField('Anything to add? (optional)', note), h('div', { class: 'wt-acts' }, wfBtn('Draft email', go)));
  },

  translate(t, c) {
    const d = wtDoc(c.bridge);
    const lang = wfSeg(WF_LANG, 'fr');
    const scope = wfSelect([['all', 'Whole document'], ...d.secs.map(s => [s.raw, s.raw])]);
    const go = () => {
      const name = WF_LANG.find(l => l[0] === lang.value)[1];
      const s = d.secs.find(x => x.raw === scope.value);
      const src = s ? [{ t: 'h1', v: s.raw }, ...s.paras.map(v => ({ t: 'p', v }))] : d.paras.filter(b => b.v && !/^DRAFT/.test(b.v));
      const rows = src.map(b => ({ ...b, tr: wfTranslate(b.v, lang.value) }));
      const got = rows.filter(r => r.tr).length;
      wfRun(c, t, [`Reading ${rows.length} paragraphs`, 'Aligning defined terms', `Translating into ${name}`, 'Checking numbers and dates against the original'], () => {
        const list = h('div', { class: 'wf-bi' }, ...rows.map(r => h('div', { class: 'wf-pair' + (r.t === 'h1' ? ' hd' : '') + (r.tr ? '' : ' none'), onclick: () => r.t === 'h1' && c.bridge.goTo(r.v) }, h('p', {}, r.v), h('p', { class: 'tr', lang: lang.value }, r.tr || 'Not translated: this demo only knows the sample wording.'))));
        const done = rows.filter(r => r.tr);
        wfPage(c, t, 2, h('div', { class: 'wt-sum' }, `${got} of ${rows.length} paragraphs translated into ${name}.`),
          got ? h('div', { class: 'wt-acts' },
            wfBtn('Download side by side', () => wfDoc(`translation-${lang.value}.doc`, name, `<table border="1" cellpadding="6" style="border-collapse:collapse">${rows.map(r => `<tr><td valign="top">${wtEsc(r.v)}</td><td valign="top">${wtEsc(r.tr || '[not translated]')}</td></tr>`).join('')}</table>`)),
            wfBtn('Append to document', b => { c.bridge.apply(`${s ? s.head : 'Translation'} (${name})`, done.map(r => r.tr).join(' '), true, 'track'); wfSpent(b, 'Appended ✓'); }, true),
            wfBtn('Change language', () => WT_UI.translate(t, c), true)) : h('div', { class: 'wt-acts' }, wfBtn('Start again', () => WT_UI.translate(t, c), true)),
          list);
      });
    };
    wfPage(c, t, 0, wfField('What to translate', scope), wfField('Into', lang), h('p', { class: 'wt-note' }, 'Company names stay as written.'), h('div', { class: 'wt-acts' }, wfBtn('Translate', go)));
  },

  redact(t, c) {
    const d = wtDoc(c.bridge);
    const cats = WF_PII.map(p => ({ p, el: wfCheck(p.name, p.on, h('em', {}, String(wfFind(d.text, [p], []).reduce((n, x) => n + x.n, 0)))) }));
    const custom = wfInput('', 'Other words to remove, separated by commas');
    const style = wfSeg([['label', 'Placeholders'], ['black', 'Black out']], 'label');
    const go = () => {
      const found = wfFind(d.text, cats.filter(x => x.el.box.checked).map(x => x.p), custom.value.split(',').map(x => x.trim()).filter(x => x.length > 1));
      wfRun(c, t, [`Scanning ${d.paras.length} paragraphs`, 'Grouping repeated mentions', `${found.length} distinct items to check`], () => {
        const seq = {};
        const items = found.map(x => { seq[x.tag] = (seq[x.tag] || 0) + 1; return { ...x, label: `[${x.tag} ${seq[x.tag]}]`, el: null }; });
        if (!items.length) return wfPage(c, t, 2, h('div', { class: 'wt-sum' }, 'Nothing matched.'), h('div', { class: 'wt-acts' }, wfBtn('Start again', () => WT_UI.redact(t, c), true)));
        const repl = x => style.value === 'black' ? '█'.repeat(Math.max(4, Math.min(14, x.v.length))) : x.label;
        items.forEach(x => { x.el = wfCheck(x.v, true, h('em', {}, `${x.tag} · ${x.n}×`)); });
        const picked = () => items.filter(x => x.el.box.checked).sort((p, q) => q.v.length - p.v.length);
        const clean = () => d.paras.map(b => ({ t: b.t, v: picked().reduce((s, x) => wfSwapText(s, x.v, repl(x)), b.v) }));
        const state = h('div', { class: 'wt-note' }), prev = h('div', { class: 'wf-prevbox', hidden: true });
        let applied = null;
        const undo = wfBtn('Undo', () => { c.bridge.undo(applied); applied = null; undo.hidden = true; apply.disabled = false; apply.textContent = 'Redact in document'; state.textContent = 'Undone.'; }, true); undo.hidden = true;
        const apply = wfBtn('Redact in document', b => {
          const p = picked(); if (!p.length) return;
          applied = c.bridge.replace(p.map(x => [x.v, repl(x)])); wfSpent(b, 'Redacted ✓'); undo.hidden = !(applied && c.bridge.canUndoReplace);
          state.textContent = 'Applied as tracked changes. The original words stay in the file until those changes are accepted, so do not share this copy yet.';
        });
        wfPage(c, t, 2, h('div', { class: 'wt-sum' }, `${items.length} items found. Untick anything that should stay.`),
          h('div', { class: 'wf-list' }, ...items.map(x => x.el)),
          h('div', { class: 'wt-acts' }, c.bridge.replace ? apply : null, undo,
            wfBtn('Download clean copy', () => wfDoc('redacted-copy.doc', 'Redacted copy', clean().map(b => b.t === 'h1' ? `<h2>${wtEsc(b.v)}</h2>` : `<p>${wtEsc(b.v)}</p>`).join('')), true),
            wfBtn('Preview', () => { prev.hidden = !prev.hidden; prev.replaceChildren(...clean().map(b => h(b.t === 'h1' ? 'b' : 'p', {}, b.v))); }, true)),
          state, prev,
          h('p', { class: 'wt-note' }, 'Pattern matching can miss names. Read the copy through before it leaves your team. Headers, footers and comments are not scanned.'));
      });
    };
    wfPage(c, t, 0, h('label', { class: 'wt-lbl' }, 'Find'), h('div', { class: 'wf-list' }, ...cats.map(x => x.el)), wfField('Also remove', custom), wfField('Replace with', style), h('div', { class: 'wt-acts' }, wfBtn('Scan document', go)));
  },

  memo(t, c) {
    const d = wtDoc(c.bridge);
    const kind = wfSeg([['exec', 'Executive summary'], ['issues', 'Issues list'], ['advice', 'Advice note']], 'exec');
    const forwho = wfSelect([['business', 'Business team'], ['legal', 'Legal team'], ['board', 'Leadership']]);
    const go = () => {
      wfRun(c, t, ['Reading the agreement', 'Pulling key terms and obligations', 'Ranking the open issues', 'Writing it up'], () => {
        const { title, text, table } = wfMemoData(d, kind.value, forwho.selectedOptions[0].textContent);
        let out, shown;
        if (table) shown = h('div', { class: 'wt-tw wf-wrap' }, h('table', { class: 'wt-tbl' }, h('thead', {}, h('tr', {}, ...table[0].map(x => h('th', {}, x)))), h('tbody', {}, ...table.slice(1).map(r => h('tr', { onclick: () => c.bridge.goTo(r[1]) }, ...r.map(x => h('td', {}, x)))))));
        else { out = h('textarea', { class: 'wt-ta wf-draft', rows: '16' }); out.value = text; shown = out; }
        const body = () => table ? `<h2>${title}</h2><table border="1" cellpadding="6" style="border-collapse:collapse">${table.map(r => `<tr>${r.map(x => `<td>${wtEsc(x)}</td>`).join('')}</tr>`).join('')}</table>` : wfHtml(out.value);
        wfPage(c, t, 2, h('div', { class: 'wt-sum' }, table ? `${table.length - 1} open issues.` : title), shown,
          h('div', { class: 'wt-acts' }, wfBtn('Download Word file', () => wfDoc(title.replace(/\s+/g, '-').toLowerCase() + '.doc', title, body())), wfBtn('Copy', x => wfCopy(table ? text : out.value, x), true), wfBtn('Start again', () => WT_UI.memo(t, c), true)));
      });
    };
    wfPage(c, t, 0, wfField('Write', kind), wfField('For', forwho), h('div', { class: 'wt-acts' }, wfBtn('Write it', go)));
  },

  privacy(t, c) {
    const d = wtDoc(c.bridge);
    const go = () => wfRun(c, t, ['Looking for personal data and processing terms', 'Checking each Article 28(3) requirement', 'Preparing wording for the gaps'], () => {
      const rows = WF_DPA.map(([n, re, fix]) => ({ n, fix, hit: d.secs.find(s => re.test(s.body)) }));
      const miss = rows.filter(r => !r.hit), picks = miss.map(r => ({ r, el: wfCheck(r.n, true) }));
      wfPage(c, t, 2, h('div', { class: 'wt-sum' }, `${rows.length - miss.length} of ${rows.length} processor terms found.`),
        ...rows.map(r => h('div', { class: 'wt-find' + (r.hit ? ' go' : ''), onclick: () => r.hit && c.bridge.goTo(r.hit.raw) }, h('div', { class: 'wt-rt' }, h('span', { class: 'wt-sv ' + (r.hit ? 'ok' : 'bad') }, r.hit ? 'Found' : 'Missing'), h('b', {}, r.n)), h('p', {}, r.hit ? 'In ' + r.hit.raw : r.fix))),
        miss.length ? h('label', { class: 'wt-lbl wt-gap' }, 'Add to a Data Protection clause') : null, miss.length ? h('div', { class: 'wf-list' }, ...picks.map(x => x.el)) : null,
        miss.length ? h('div', { class: 'wt-acts' }, wfBtn('Insert as tracked change', b => { const p = picks.filter(x => x.el.box.checked); if (!p.length) return; c.bridge.apply('Data Protection', p.map(x => x.r.fix).join(' '), true, 'track'); wfSpent(b, 'Inserted ✓'); })) : null,
        h('p', { class: 'wt-note' }, 'A wording check only. Whether Article 28 applies at all is a legal judgement.'));
    });
    wfPage(c, t, 0, h('p', { class: 'wt-lead' }, 'Checks this agreement for the terms GDPR Article 28(3) expects between a controller and a processor.'), h('div', { class: 'wt-acts' }, wfBtn('Run the check', go)));
  },

  closing(t, c) {
    const d = wtDoc(c.bridge);
    const go = () => wfRun(c, t, ['Finding blanks and broken references', 'Collecting conditions and deadlines', 'Building the checklist'], () => {
      const items = [
        ...WT_RUN.blanks(d).rows.map(r => ['Before signing', `Fill “${r.title}” in ${r.head}`]),
        ...WT_RUN.xref(d).rows.map(r => ['Before signing', `Fix reference: ${r.title} (${r.head})`]),
        ...(c.bridge.changes && c.bridge.changes().length ? [['Before signing', `Accept or reject the tracked changes in ${c.bridge.changes().length} paragraphs`]] : []),
        ['Signature', 'Confirm each signatory has authority'], ['Signature', 'Collect signatures from every party'], ['Signature', 'Date the agreement and circulate the signed copy'],
        ...WT_RUN.obligations(d).rows.filter(r => r.sev === 'warn').slice(0, 8).map(r => ['After signing', `${r.title} (${r.head})`]),
      ];
      const count = h('div', { class: 'wt-sum' }), boxes = items.map(([, x]) => wfCheck(x, false));
      const tally = () => { count.textContent = `${boxes.filter(b => b.box.checked).length} of ${boxes.length} done`; };
      boxes.forEach(b => b.box.onchange = tally); tally();
      const groups = [...new Set(items.map(i => i[0]))];
      wfPage(c, t, 2, count, ...groups.map(g => h('section', {}, h('h4', {}, g), h('div', { class: 'wf-list' }, ...boxes.filter((b, i) => items[i][0] === g)))),
        h('div', { class: 'wt-acts' }, wfBtn('Export CSV', () => wfDownload('closing-checklist.csv', [['Stage', 'Task', 'Done'], ...items.map(([g, x], i) => [g, x, boxes[i].box.checked ? 'Yes' : 'No'])].map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\n'), 'text/csv'))));
    });
    wfPage(c, t, 0, h('p', { class: 'wt-lead' }, 'Turns this agreement into a list of what has to happen before, at and after signature.'), h('div', { class: 'wt-acts' }, wfBtn('Build checklist', go)));
  },
});
