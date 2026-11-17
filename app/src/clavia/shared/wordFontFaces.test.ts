import { describe, expect, it } from 'vitest'
import { localFaceSrc } from './wordFontFaces'

describe('localFaceSrc: each face of a Word font names its own local file (LB-910)', () => {
  it('regular takes the family name, as Windows names the regular file', () => {
    expect(localFaceSrc('Calibri', '400', 'normal')).toBe('local("Calibri"), local("Calibri Regular"), local("Calibri-Regular")')
  })

  it('bold, italic and bold italic never fall back to the regular file', () => {
    expect(localFaceSrc('Calibri', '700', 'normal')).toBe('local("Calibri Bold"), local("Calibri-Bold")')
    expect(localFaceSrc('Cambria', '400', 'italic')).toBe('local("Cambria Italic"), local("Cambria-Italic")')
    expect(localFaceSrc('Cambria', '700', 'italic')).toBe('local("Cambria Bold Italic"), local("Cambria-BoldItalic")')
    for (const [w, s] of [['700', 'normal'], ['400', 'italic'], ['700', 'italic']]) {
      expect(localFaceSrc('Calibri', w, s)).not.toContain('local("Calibri")')
    }
  })
})
