import { describe, expect, it } from 'vitest'

import { estimateMplokaki, MPLOKAKI_FIELDS } from './mplokaki'

const fields = { ...MPLOKAKI_FIELDS, monthly: '2000', qualified: true }

describe('mplokaki estimate', () => {
  it('needs confirmation that Article 12 applies', () => {
    expect(estimateMplokaki({ ...fields, qualified: false })).toBeNull()
    expect(estimateMplokaki(fields)).not.toBeNull()
  })

  it('needs the actual contributions under Article 39', () => {
    expect(estimateMplokaki({ ...fields, insuranceMethod: 'article39' })).toBeNull()
    const estimate = estimateMplokaki({ ...fields, insuranceMethod: 'article39', workerInsurance: '2400' })
    expect(estimate?.annualEFKA).toBe(2400)
  })

  it('assumes 20% withholding unless the actual amount is entered', () => {
    expect(estimateMplokaki(fields)?.totalWithheld).toBe(4800)
    expect(estimateMplokaki({ ...fields, actualWithholding: true })).toBeNull()
    expect(estimateMplokaki({ ...fields, actualWithholding: true, withheld: '0' })?.totalWithheld).toBe(0)
  })
})
