import { describe, expect, it } from 'vitest'
import { deploymentsSwitchOn } from './featureSwitches'

// LB-1048: Deployments shows only where the tenant's settings row turns features.deployments on
const landed = (features?: unknown) => ({ data: [features === undefined ? {} : { features }], loading: false, error: undefined })

describe('deploymentsSwitchOn', () => {
  it('is on for features.deployments true, as an object', () => {
    expect(deploymentsSwitchOn(landed({ deployments: true }))).toBe(true)
  })
  it('is on for the same as JSON text', () => {
    expect(deploymentsSwitchOn(landed('{"deployments":true}'))).toBe(true)
  })
  it('is off when features or its key is missing', () => {
    expect(deploymentsSwitchOn(landed())).toBe(false)
    expect(deploymentsSwitchOn(landed({}))).toBe(false)
    expect(deploymentsSwitchOn(landed('{}'))).toBe(false)
    expect(deploymentsSwitchOn({ data: [], loading: false, error: undefined })).toBe(false)
  })
  it('is off for false and for any value that is not true', () => {
    expect(deploymentsSwitchOn(landed({ deployments: false }))).toBe(false)
    expect(deploymentsSwitchOn(landed({ deployments: 'true' }))).toBe(false)
    expect(deploymentsSwitchOn(landed({ deployments: 1 }))).toBe(false)
    expect(deploymentsSwitchOn(landed('{"deployments":"yes"}'))).toBe(false)
    expect(deploymentsSwitchOn(landed('true'))).toBe(false)
    expect(deploymentsSwitchOn(landed([{ deployments: true }]))).toBe(false)
    expect(deploymentsSwitchOn(landed(null))).toBe(false)
  })
  it('is off for text that is not JSON', () => {
    expect(deploymentsSwitchOn(landed('{deployments: true'))).toBe(false)
  })
  it('is off while the read loads or after it fails, even with rows kept', () => {
    expect(deploymentsSwitchOn({ data: undefined, loading: true, error: undefined })).toBe(false)
    expect(deploymentsSwitchOn({ data: undefined, loading: false, error: new Error('403') })).toBe(false)
    expect(deploymentsSwitchOn({ data: [{ features: { deployments: true } }], loading: false, error: new Error('403') })).toBe(false)
    expect(deploymentsSwitchOn({ data: undefined, loading: false, error: undefined })).toBe(false)
  })
})
