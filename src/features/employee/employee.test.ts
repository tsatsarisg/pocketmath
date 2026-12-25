import { describe, expect, it } from 'vitest'

import { EMPLOYEE_FIELDS, estimateEmployee } from './employee'

describe('employee estimate', () => {
  it('waits for a valid age', () => {
    expect(estimateEmployee({ ...EMPLOYEE_FIELDS, monthly: '2000', age: '15' })).toBeNull()
    expect(estimateEmployee({ ...EMPLOYEE_FIELDS, monthly: '2000', age: '35' })?.annualGross).toBe(28_000)
  })

  it('tells an empty amount from zero', () => {
    expect(estimateEmployee(EMPLOYEE_FIELDS)).toBeNull()
    expect(estimateEmployee({ ...EMPLOYEE_FIELDS, monthly: '0' })?.annualNet).toBe(0)
  })
})
