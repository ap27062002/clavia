import { describe, expect, it } from 'vitest'
import { pickerTop } from './requestFormPicker'

describe('pickerTop', () => {
  it('opens under the control when it fits', () => {
    expect(pickerTop({ top: 200, bottom: 250 }, 300, 800)).toBe(256)
  })

  it('opens above the control when it would run off the bottom', () => {
    // the ask LB-566 was filed for: the control sits low once documents are listed
    expect(pickerTop({ top: 600, bottom: 630 }, 300, 800)).toBe(294)
  })

  it('opens above when it would leave less than the room kept under it', () => {
    expect(pickerTop({ top: 400, bottom: 480 }, 305, 800)).toBe(89)
  })

  it('never goes past the top of the window', () => {
    expect(pickerTop({ top: 200, bottom: 250 }, 420, 500)).toBe(12)
  })
})
