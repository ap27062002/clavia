// The local() names of one face of Word's fonts (LB-910).
//
// local() matches a font file by its full name or its PostScript name, and each face of Calibri or
// Cambria is its own file: "Calibri" is the regular face only. So a bold @font-face with
// local("Calibri") loads the REGULAR file on a machine that has Calibri (Windows, a Mac with
// Office), and bold or italic words draw plain. Each face names its own file here; on a machine
// without the font none matches and the stand-in after them loads.

/** The `local(...)` sources for one face, full name first, then the PostScript name. */
export function localFaceSrc(family: string, weight: string, style: string): string {
  const bold = Number(weight) >= 600
  const italic = style === 'italic'
  const full = [bold && 'Bold', italic && 'Italic'].filter(Boolean).join(' ')
  const names = full
    ? [`${family} ${full}`, `${family}-${full.replace(' ', '')}`]
    : [family, `${family} Regular`, `${family}-Regular`]
  return names.map((name) => `local("${name}")`).join(', ')
}
