/* ==================================================================
   Repository — sample data. Every signed document the company keeps.

   Made up, like all the prototype's data: the companies, dates and
   terms are examples, never rules (CLAUDE.md, "Sample data is never a
   rule"). The fields follow the book (prd/part-6-vault): the nine
   Document Fields, then the custom fields the AI read, each with the
   words it was read from, so a click can show them in the document.
   ================================================================== */

const RP_SEED_V = 1;

/* the seven types and Other, in the book's order (kinds-legal-repository-type) */
const RP_TYPES = ['Mutual NDA', 'One-way NDA', 'MSA', 'DPA', 'SoW', 'Order Form', 'Notice of Non-renewal', 'Other'];
const RP_TYPE_LONG = { 'Mutual NDA': 'Mutual Non-Disclosure Agreement', 'One-way NDA': 'Non-Disclosure Agreement',
  MSA: 'Master Services Agreement', DPA: 'Data Processing Addendum', SoW: 'Statement of Work', 'Order Form': 'Order Form',
  'Notice of Non-renewal': 'Notice of Non-renewal', Other: 'Agreement' };

/* the four ways in (kinds-legal-repository-source) */
const RP_SOURCES = { 'device-upload': 'Device upload', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', clavia: 'Clavia' };

/* one line per document:
   id, name, file type, counterparty, type, signed, end, renewal, source, entered, terminated */
const RP_ROWS = [
  ['d-or-msa', 'Orion Logistics Master Services Agreement', 'pdf', 'Orion Logistics Inc.', 'MSA', '2023-02-01', '2027-01-31', 'Auto', 'sharepoint', '2026-09-12'],
  ['d-qu-msa', 'Quanta Systems Master Services Agreement 2022', 'pdf', 'Quanta Systems Inc.', 'MSA', '2022-07-01', '2027-06-30', 'Manual', 'sharepoint', '2026-10-20'],
  ['d-tn-msa', 'TechNova Global Master Services Agreement', 'pdf', 'TechNova Global Inc.', 'MSA', '2022-01-01', '2026-12-31', 'Auto', 'sharepoint', '2026-10-18'],
  ['d-tn-of1', 'Order Form 1 · Platform', 'pdf', 'TechNova Global Inc.', 'Order Form', '2022-03-01', '2026-12-31', 'None', 'sharepoint', '2026-10-18'],
  ['d-tn-of2', 'Order Form 2 · UK support', 'docx', 'TechNova UK Ltd', 'Order Form', '2023-05-01', '2026-12-31', 'Manual', 'sharepoint', '2026-10-18'],
  ['d-tn-sow', 'Statement of Work 3 · India development', 'pdf', 'TechNova India Pvt Ltd', 'SoW', '2024-01-15', '2026-12-31', 'Manual', 'google-drive', '2026-10-18'],
  ['d-tn-dpa', 'TechNova India DPA · Offshore development', 'pdf', 'TechNova India Pvt Ltd', 'DPA', '2024-01-15', null, null, 'google-drive', '2026-10-18'],
  ['d-ap-nda', 'Apex Analytics Mutual NDA', 'pdf', 'Apex Analytics LLC', 'Mutual NDA', '2023-02-02', '2025-02-01', 'None', 'google-drive', '2026-10-17'],
  ['d-ap-of', 'Apex Analytics Order Form', 'docx', 'Apex Analytics LLC', 'Order Form', '2024-06-10', '2027-06-09', 'Auto', 'google-drive', '2026-10-17'],
  ['d-ke-msa', 'Kestrel Freight MSA (2017 fax)', 'pdf', 'Kestrel Freight Ltd', 'MSA', '2017-03-14', '2027-03-13', 'Manual', 'device-upload', '2026-10-16'],
  ['d-ke-sup', 'Kestrel Freight Supplier Agreement', 'pdf', 'Kestrel Freight Ltd', 'MSA', '2026-09-30', '2029-09-29', 'Auto', 'clavia', '2026-09-30'],
  ['d-he-msa', 'Helvetia Re Master Services Agreement', 'pdf', 'Helvetia Re AG', 'MSA', '2023-04-01', '2027-03-31', 'Auto', 'sharepoint', '2026-10-15'],
  ['d-no-dpa', 'Nordic Grid Data Processing Addendum', 'docx', 'Nordic Grid AS', 'DPA', '2024-03-01', '2027-02-28', 'Manual', 'device-upload', '2026-10-15'],
  ['d-ib-msa', 'Iberia Telecom Master Services Agreement', 'pdf', 'Iberia Telecom SA', 'MSA', '2023-09-01', '2026-12-31', 'None', 'sharepoint', '2026-10-14', '2026-08-14'],
  ['d-al-msa', 'Alpen Bank Master Services Agreement', 'pdf', 'Alpen Bank AG', 'MSA', '2022-02-01', '2027-01-31', 'Auto', 'sharepoint', '2026-10-14'],
  ['d-al-nn', 'Notice of non-renewal · Alpen Bank MSA', 'pdf', 'Alpen Bank AG', 'Notice of Non-renewal', '2025-03-15', null, null, 'sharepoint', '2026-10-14'],
  ['d-va-msa', 'Vantage Health Master Services Agreement', 'pdf', 'Vantage Health Inc.', 'MSA', '2023-01-15', '2026-01-14', 'Auto', 'sharepoint', '2026-10-12'],
  ['d-va-nn', 'Notice of non-renewal · Vantage Health MSA', 'docx', 'Vantage Health Inc.', 'Notice of Non-renewal', '2026-08-20', null, null, 'sharepoint', '2026-10-12'],
  ['d-fl-msa', 'Falcon Logistics Master Services Agreement', 'pdf', 'Falcon Logistics GmbH', 'MSA', '2022-05-01', '2025-04-30', 'Manual', 'device-upload', '2026-10-10'],
  ['d-fa-nda', 'Project Falcon One-way NDA', 'pdf', 'Falcon Capital Partners', 'One-way NDA', '2026-07-30', '2028-07-29', 'None', 'google-drive', '2026-10-09'],
  ['d-bw-sow', 'Brightwell Energy Statement of Work · Grid study', 'pdf', 'Brightwell Energy plc', 'SoW', '2024-04-01', '2025-09-30', 'None', 'sharepoint', '2026-10-08'],
  ['d-me-ls', 'Meridian Office Lease · Floor 4', 'pdf', 'Meridian Facilities Ltd', 'Other', '2019-06-01', '2029-05-31', 'Manual', 'sharepoint', '2026-10-11'],
  ['d-bi-nda', 'Birch Labs Mutual NDA', 'pdf', 'Birch Labs Inc.', 'Mutual NDA', '2026-09-22', '2028-09-21', 'None', 'clavia', '2026-09-22'],
  ['d-sc-nda', 'Mutual NDA (scanned copy)', 'pdf', null, 'Mutual NDA', '2021-11-03', '2024-11-02', 'None', 'device-upload', '2026-11-04'],
];

/* what the AI read from each kind of document: a key, its kind, its value, and the sentence it came from */
const RP_FIELDS_OF = {
  MSA: [
    ['Effective date', 'date', (r) => r.signed, (v) => `This Agreement takes effect on ${v} (the “Effective Date”).`],
    ['Notice period', 'text', () => '90 days', (v) => `Either party may stop it renewing by written notice given at least ${v} before the end of the then-current term.`],
    ['Payment terms', 'text', () => 'Net 45', (v) => `Fees are invoiced monthly in arrears and payable ${v.replace('Net ', 'within ')} days of the invoice date.`],
    ['Liability cap', 'text', () => '12 months’ fees', (v) => `Each party’s total liability under this Agreement is limited to the fees paid in the ${v.replace('’ fees', '')} before the claim.`],
    ['Governing law', 'text', (r) => r.law, (v) => `This Agreement is governed by the laws of ${v}.`],
  ],
  'Mutual NDA': [
    ['Effective date', 'date', (r) => r.signed, (v) => `This Agreement takes effect on ${v}.`],
    ['Confidentiality period', 'text', () => '3 years after disclosure', (v) => `Each party keeps the other’s Confidential Information confidential for ${v}.`],
    ['Governing law', 'text', (r) => r.law, (v) => `This Agreement is governed by the laws of ${v}.`],
  ],
  'One-way NDA': [
    ['Effective date', 'date', (r) => r.signed, (v) => `This Agreement takes effect on ${v}.`],
    ['Confidentiality period', 'text', () => '2 years after disclosure', (v) => `The Recipient keeps the Discloser’s Confidential Information confidential for ${v}.`],
    ['Governing law', 'text', (r) => r.law, (v) => `This Agreement is governed by the laws of ${v}.`],
  ],
  DPA: [
    ['Effective date', 'date', (r) => r.signed, (v) => `This Addendum takes effect on ${v}.`],
    ['Breach notice', 'text', () => 'within 48 hours', (v) => `The Processor tells the Controller of a personal data breach ${v} of becoming aware of it.`],
    ['Sub-processor notice', 'text', () => '30 days', (v) => `The Processor gives at least ${v}’ notice before adding a sub-processor.`],
    ['Governing law', 'text', (r) => r.law, (v) => `This Addendum is governed by the laws of ${v}.`],
  ],
  SoW: [
    ['Effective date', 'date', (r) => r.signed, (v) => `This Statement of Work starts on ${v}.`],
    ['Contract value', 'text', (r) => r.value, (v) => `The fixed fee for the Services is ${v}.`],
    ['Payment terms', 'text', () => 'Net 30', (v) => `Each invoice is payable ${v.replace('Net ', 'within ')} days of receipt.`],
  ],
  'Order Form': [
    ['Effective date', 'date', (r) => r.signed, (v) => `This Order Form starts on ${v}.`],
    ['Contract value', 'text', (r) => r.value, (v) => `The annual subscription fee is ${v}.`],
    ['Payment terms', 'text', () => 'Net 30', (v) => `Fees are invoiced annually in advance and payable ${v.replace('Net ', 'within ')} days.`],
  ],
  'Notice of Non-renewal': [
    ['Effective date', 'date', (r) => r.signed, (v) => `This notice is given on ${v}.`],
    ['Governing law', 'text', (r) => r.law, (v) => `This notice is governed by the laws of ${v}.`],
  ],
  Other: [
    ['Effective date', 'date', (r) => r.signed, (v) => `This Lease starts on ${v}.`],
    ['Annual rent', 'text', () => '£186,000', (v) => `The Tenant pays a yearly rent of ${v}, by equal quarterly payments in advance.`],
    ['Break date', 'date', () => '2027-05-31', (v) => `The Tenant may end this Lease on ${v} by giving six months’ written notice.`],
  ],
};
const RP_LAW = { 'Kestrel Freight Ltd': 'England and Wales', 'Helvetia Re AG': 'Switzerland', 'Nordic Grid AS': 'Norway', 'Iberia Telecom SA': 'Spain',
  'Alpen Bank AG': 'Switzerland', 'Falcon Logistics GmbH': 'Germany', 'Brightwell Energy plc': 'England and Wales', 'Meridian Facilities Ltd': 'England and Wales',
  'TechNova UK Ltd': 'England and Wales', 'TechNova India Pvt Ltd': 'India' };
const RP_VALUE = { 'd-tn-of1': '$1,300,000', 'd-tn-of2': '£900,000', 'd-tn-sow': '$400,000', 'd-ap-of': '$300,000', 'd-bw-sow': '£140,000' };

/* the stored counterparty names: those on documents, and those on Intake requests when the list was made */
const RP_NAMES_EXTRA = ['Acme Corp', 'Brightline Hosting', 'Gulf Systems LLC', 'Harbor Retail', 'Ironclad Logistics', 'Northwind Ltd', 'Trellis'];

const RP_SEED = (() => {
  const day = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const say = (iso) => { const d = day(iso); return `${d.getDate()} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()]} ${d.getFullYear()}`; };
  const docs = RP_ROWS.map(([id, name, ext, counterparty, type, signed, end, renewal, source, entered, terminated]) => {
    const r = { signed, law: RP_LAW[counterparty] || 'the State of New York', value: RP_VALUE[id] || '$250,000' };
    const fields = (RP_FIELDS_OF[type] || []).map(([key, kind, get, line]) => {
      const value = get(r);
      return { key, kind, value, read: value, quote: line(kind === 'date' ? say(value) : value) };
    });
    /* a scan with no counterparty in it also has no governing law to read */
    const kept = counterparty ? fields : fields.filter(f => f.key !== 'Governing law');
    const at = `${entered}T09:${String(10 + (id.length * 7) % 50).padStart(2, '0')}:00`;
    return { id, name, ext, counterparty, type, signed, end, renewal, source, terminated: terminated || null,
      created: at, updated: at, fields: kept, uploader: null };
  });
  const names = [...new Set([...docs.map(d => d.counterparty).filter(Boolean), ...RP_NAMES_EXTRA])];
  return { docs, names };
})();

/* what the company's SharePoint and Google Drive hold, for the pickers.
   A name with "draft" in it is not signed by every party; one with "damaged"
   or "corrupt" cannot be read (Retry brings the damaged one in, the corrupt
   one fails again); a folder holds other kinds of file too, which are skipped. */
const RP_PICK = {
  sharepoint: { where: 'Legal · Signed contracts', items: [
    { name: 'Harbor Retail – Data Processing Addendum (signed).pdf' },
    { name: 'Northwind Ltd – Mutual NDA (executed).pdf' },
    { name: 'Ironclad Logistics – Supplier MSA (draft v4).docx' },
    { name: 'Kestrel Freight – SLA 2026 (damaged scan).pdf' },
    { name: 'Signed 2026 Q3', folder: ['Gulf Systems – Order Form (signed).pdf', 'Acme Corp – Statement of Work 2 (signed).docx', 'Signature log.xlsx', 'Countersigned scans.zip'] },
  ] },
  'google-drive': { where: 'Shared drives · Legal', items: [
    { name: 'Brightline Hosting – Notice of non-renewal.pdf' },
    { name: 'Trellis – Order Form 120 seats (signed).pdf' },
    { name: 'Acme Corp – MSA redline (draft).docx' },
    { name: 'Orion Logistics – DPA 2025 (corrupt).pdf' },
  ] },
};
