import { describe, expect, it } from 'vitest'

import { estimateEmployee, EMPLOYEE_FIELDS } from '@/features/employee/employee'
import { estimateIke, IKE_FIELDS } from '@/features/ike/ike'
import { estimateMplokaki, MPLOKAKI_FIELDS } from '@/features/mplokaki/mplokaki'
import { estimatePartnership, PARTNERSHIP_FIELDS } from '@/features/partnership/partnership'
import { estimateSelfEmployed, SELF_EMPLOYED_FIELDS } from '@/features/self-employed/self-employed'

import { moneyParts } from './mode'

const labels = { gross: 'gross', expenses: 'expenses', taxes: 'taxes', rest: 'rest' }
const valid = <Result>(result: Result | null) => {
  if (result === null) {
    throw new Error('The fields are not valid')
  }
  return result
}
const parts = (totals: Omit<Parameters<typeof moneyParts>[0], 'labels'>) =>
  Object.fromEntries(moneyParts({ ...totals, labels }, 'net').map(({ kind, value }) => [kind, value]))

describe('the parts of the gross amount', () => {
  it('leaves nothing over for work without a company', () => {
    const employee = valid(estimateEmployee({ ...EMPLOYEE_FIELDS, monthly: '2000' }))
    const invoices = valid(estimateMplokaki({ ...MPLOKAKI_FIELDS, monthly: '4000' }))
    const business = valid(estimateSelfEmployed({ ...SELF_EMPLOYED_FIELDS, monthly: '4000', expenses: '500' }))
    for (const totals of [
      { gross: employee.annualGross, taxes: employee.totalTaxesAnnual, net: employee.annualNet },
      { gross: invoices.annualGrossInvoiced, taxes: invoices.totalTaxesAnnual, net: invoices.annualNet },
      {
        gross: business.annualRevenue,
        expenses: business.annualExpenses,
        taxes: business.totalTaxesAnnual,
        net: business.annualNet,
      },
    ]) {
      expect(parts(totals)).not.toHaveProperty('rest')
    }
  })

  it.each(['100', '40'])('names what stays in an IKE that distributes %s%%', (distribution) => {
    const ike = valid(estimateIke({ ...IKE_FIELDS, monthly: '4000', expenses: '500', distribution }))
    const { rest } = parts({
      gross: ike.annualRevenue,
      expenses: ike.annualExpenses,
      taxes: ike.totalTaxesAnnual,
      net: ike.annualNet,
    })
    expect(rest).toBeCloseTo(ike.annualGemiFee + ike.retainedProfit, 2)
  })

  it('names what goes to the other partner of an E.E.', () => {
    const company = valid(estimatePartnership({ ...PARTNERSHIP_FIELDS, monthly: '4000', share: '70' }))
    const { rest } = parts({
      gross: company.annualRevenue,
      expenses: company.annualExpenses,
      taxes: company.totalTaxesAnnual,
      net: company.annualNet,
    })
    expect(rest).toBeCloseTo(company.annualGemiFee + company.retainedProfit + company.otherPartnerNet, 2)
  })
})
