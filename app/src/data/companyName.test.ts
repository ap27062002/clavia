import { describe, expect, it } from 'vitest'
import { companyName } from './intakeRecords'

// LB-629: the company name comes from the intake settings row, never a name written into a screen
describe('companyName', () => {
  it('reads the row’s company', () => {
    expect(companyName({ id: 's', company: 'Northwind Ltd' })).toBe('Northwind Ltd')
  })
  it('trims it', () => {
    expect(companyName({ id: 's', company: '  Northwind Ltd ' })).toBe('Northwind Ltd')
  })
  it('is blank, never a made-up name, with no row or no name', () => {
    expect(companyName(undefined)).toBe('')
    expect(companyName({ id: 's' })).toBe('')
    expect(companyName({ id: 's', company: 42 })).toBe('')
  })
})
