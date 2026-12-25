import type { HeadOfficeLevy } from './constants'
import { calculateEmployee } from './employee'
import { calculateIke } from './ike'
import { roundMoney } from './money'
import { calculateMplokaki } from './mplokaki'
import { calculatePartnership, type PartnershipInput } from './partnership'
import type { EfkaCategoryId } from './schemas'
import { calculateSelfEmployed } from './self-employed'

export interface CompareEntry {
  monthlyNet: number
  annualNet: number
  effectiveTaxRate: number
  totalTaxesAnnual: number
  /** What is left after the new tax advance: the person's money, or the company's. */
  cashAfterAdvance?: number | undefined
}

/** What is left out gets the default of the calculator that uses it. */
interface CompareOptions {
  age?: number | undefined
  children?: number | undefined
  yearsInBusiness?: number | undefined
  annualBusinessRevenue?: number
  annualSelfEmployedExpenses?: number | undefined
  annualIkeExpenses?: number | undefined
  annualInvoiceExpenses?: number
  efkaCategory?: EfkaCategoryId | undefined
  firstIncomeDeclaration?: boolean | undefined
  reducedCorporatePrepayment?: boolean | undefined
  ikeHeadOfficeLevy?: HeadOfficeLevy | undefined
  partnership?: Omit<PartnershipInput, 'annualRevenue' | 'distributionPercent' | 'reducedPrepayment'>
}

function entry(
  { monthlyNet, annualNet, effectiveTaxRate, totalTaxesAnnual }: CompareEntry,
  cashAfterAdvance?: number,
): CompareEntry {
  return { monthlyNet, annualNet, effectiveTaxRate, totalTaxesAnnual, cashAfterAdvance }
}

/** Compare annual net income for a shared monthly gross amount. */
export function compareAll(monthlyGross: number, minimumTaxableIncome: number, options: CompareOptions = {}) {
  const {
    age,
    children,
    efkaCategory,
    annualBusinessRevenue: annualRevenue = monthlyGross * 12,
    annualInvoiceExpenses = 0,
    reducedCorporatePrepayment: reducedPrepayment,
  } = options

  const employee = calculateEmployee({ monthlyGross, children, age })
  const selfEmployed = calculateSelfEmployed({
    annualRevenue,
    annualExpenses: options.annualSelfEmployedExpenses,
    efkaCategory,
    age,
    children,
    yearsInBusiness: options.yearsInBusiness,
    minimumTaxableIncome,
    firstIncomeDeclaration: options.firstIncomeDeclaration,
  })
  const mplokaki = calculateMplokaki({
    qualifiesForEmployeeTax: true,
    annualGrossInvoiced: annualRevenue,
    efkaCategory,
    children,
    age,
  })
  // Expenses do not reduce the tax on invoice work, only what is left.
  const mplokakiNet = roundMoney(mplokaki.annualNet - annualInvoiceExpenses)
  const ike = calculateIke({
    annualRevenue,
    annualExpenses: options.annualIkeExpenses,
    efkaCategory,
    headOfficeLevy: options.ikeHeadOfficeLevy,
    reducedPrepayment,
  })
  const partnership = calculatePartnership({ ...options.partnership, annualRevenue, reducedPrepayment })

  return {
    employee: entry(employee),
    'self-employed': entry(selfEmployed, selfEmployed.netAfterPrepayment),
    mplokaki: entry({ ...mplokaki, annualNet: mplokakiNet, monthlyNet: roundMoney(mplokakiNet / 12) }),
    ike: entry(ike, ike.companyBalanceAfterPrepayment),
    partnership: entry(partnership, partnership.companyBalanceAfterPrepayment),
  }
}
