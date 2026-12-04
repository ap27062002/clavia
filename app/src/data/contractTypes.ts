// The contract types: the ONE list of the Repository's and Templates' type labels
// (prd/part-6-vault/kinds-legal-repository-type.md, kind.legal-repository-type).
//
// A Repository document's Type (legal-repository-document.f.type) and a template's Type
// (legal-template.f.type) pick from the same eight values, and show the same label for each,
// wherever a type is shown: a filter and its chip, a column, a group header, the Type picker and
// its message (legal-template.r.the-type-is-one-of-the-contract-types). The labels are the full
// names, "long for both" (LB-1654, dec.2026-12-02.contract-type-labels-are-the-full-names). Only
// the label is a display word: the stored values below never change.

/** The stored values, in the list's own order with Other last. */
export const CONTRACT_TYPE_VALUES = [
  'mutual_nda',
  'one_way_nda',
  'msa',
  'dpa',
  'sow',
  'order_form',
  'notice_of_non_renewal',
  'other',
] as const
export type ContractTypeValue = (typeof CONTRACT_TYPE_VALUES)[number]

/** Each stored value's label, the full name. Not `CONTRACT_TYPE_LABEL` in ./contracts.ts, which names request kinds. */
export const CONTRACT_TYPE_FULL_LABEL: Readonly<Record<ContractTypeValue, string>> = {
  mutual_nda: 'Mutual Non-Disclosure Agreement',
  one_way_nda: 'One-way Non-Disclosure Agreement',
  msa: 'Master Services Agreement',
  dpa: 'Data Processing Agreement',
  sow: 'Statement of Work',
  order_form: 'Order Form',
  notice_of_non_renewal: 'Notice of Non-renewal',
  other: 'Other',
}

export const isContractType = (value: unknown): value is ContractTypeValue =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(CONTRACT_TYPE_FULL_LABEL, value)

/**
 * The label to show for a stored type value. A known value always reads the app's own label, even
 * when the server sends its own words (the Repository automations still keep short ones); a value
 * outside the list falls back to the server's words, then to the value itself.
 */
export function contractTypeLabel(value: string, given?: unknown): string {
  if (isContractType(value)) return CONTRACT_TYPE_FULL_LABEL[value]
  return (typeof given === 'string' && given.trim()) || value
}
