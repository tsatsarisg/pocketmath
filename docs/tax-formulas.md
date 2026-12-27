# Greek tax and insurance calculations — tax year 2027

Reviewed 27 December 2026. This is a full-year scenario calculator, not a tax-return engine. Every amount and rate below is in `src/tax/constants.ts`, and the texts on the site take them from there. Monthly business income assumes 12 equal months; employee salary assumes 14 equal salary units. Amounts exclude VAT. The sole proprietor and invoice scenarios treat the modelled contributions as deductible.

New for 2027, compared with 2026:

- Three or more children, instead of four, make the first two bands free of tax.
- The tax advance is 35% instead of 45% for a sole proprietor, and 60% instead of 70% for a company, as announced. See below.
- The head-office levy is half, and ends with this tax year.
- Employee contributions fall from 13.37% to 12.87% on 1 April.
- Article 28E, on a single-member company that continues a sole proprietorship, no longer applies. It covers income up to tax year 2026.

**Announced, not law yet:** the tax advances. On 15 December 2026 the Ministry of Finance announced a cut of 10 points a year, with 45% and 70% for tax year 2026 and 35% and 60% for 2027. Until it is voted, the law has 50% for a sole proprietor (Law 5355/2026, Article 12) and 80% for a company. The announcement does not mention the reduced advance of new businesses, so the app keeps it at half, as in the law: 17.5% and 30%. When the law is out, check the four `PREPAYMENT_RATE` constants and take the note out of `disclaimer`. [Announcement and yearly table](https://minfin.gov.gr/stadiaki-katargisi-tis-prokatavolis-forou-gia-eleftherous-epangelmaties-kai-epicheiriseis-meiosi-kata-10-posostiaies-monades-etisios-apo-to-2027/)

**Still of 2026:** the insurance categories and the ceiling for employee contributions. They rise with the inflation of 2026, and the new amounts are not published yet. Replace `EFKA_CATEGORIES` and `EMPLOYEE_SS_CEILING_MONTHLY` when they are, and take the note out of `disclaimer` in both languages.

Sources: [Law 5355/2026, in AADE O. 3055/2026](https://www.aade.gr/egkyklioi-kai-apofaseis/o-3055-19-11-2026), Articles 4, 12, 14, 31 and 53. [Law 5355/2026](https://www.taxheaven.gr/law/5355/2026), Article 21, for the contributions. [Law 5364/2026](https://www.taxheaven.gr/law/5364/2026), Article 33, for the yearly rise. [Law 5073/2023, Article 19](https://www.aade.gr/sites/default/files/2025-01/arthro28_5073.pdf), for the end of Article 28E.

## Income tax

The progressive bands end at €10,000, €20,000, €30,000, €40,000, €60,000 and infinity, at 9%, 20%, 26%, 34%, 39%, 44% respectively. Each rate applies only to income within its band.

Family rates apply to business income too. For zero through four children, second-band rates are 20/18/16/0/0%; third-band rates are 26/24/22/20/18%. Three or more children also zero the first band. Each additional child reduces the third band by two percentage points. Under-26s have zero first and second bands; ages 26–30 receive the lower of 9% and their family rate in the second band.

Article 16 credits apply only to employees and qualifying Article 12 invoices: €777/900/1,120/1,340/1,580/1,780 for zero through five children, then €220 per additional child. The credit tapers proportionally by 2% of taxable income above €12,000, except for five or more children; it cannot exceed tax owed or fall below zero.

Sources: [Ministry income-tax guide](https://minfin.gov.gr/forologiki-politiki/forologikos-odigos/forologia-eisodimatos/), [AADE Law 5246/2025 notification](https://www.aade.gr/egkyklioi-kai-apofaseis/o-3068-18-11-2025), [AADE Law 5355/2026 notification, Article 4](https://www.aade.gr/egkyklioi-kai-apofaseis/o-3055-19-11-2026) for three children, [AADE tax handbook, Article 16 taper exemption](https://www.aade.gr/sites/default/files/2024-07/forol_egxeiridio_erotiseon_apantisewn2024_1.pdf). The older handbook is not the source for current credit amounts.

## Insurance

Standard private-sector employee coverage (KPK 101): employee 13.37% until 31 March 2027 and 12.87% from 1 April, employer 21.79%, monthly contribution ceiling €7,761.94 (of 2026). The estimate takes three of the 14 salaries at the first rate. It counts the Easter payment, due at the end of April, at the second one; no source was found that confirms this. Both contribution calculations respect the ceiling. Other coverage packages are outside this scenario.

```
annualGross = monthlyGross * 14
annualEmployeeSS = round(min(monthlyGross, 7761.94) * (3 * 0.1337 + 11 * 0.1287))
taxableIncome = annualGross - annualEmployeeSS
annualTax = grossTax - appliedCredit
annualNet = taxableIncome - annualTax
monthlyNet = annualNet / 14
employerCost = annualGross + round(min(monthlyGross, 7761.94) * 14 * 0.2179)
```

Source: [e-EFKA Circular 38/2024](https://www.e-efka.gov.gr/sites/default/files/2024-12/%CE%95%CE%93%CE%9A.%2038_2024_%CE%9C%CE%95%CE%99%CE%A9%CE%A3%CE%97%20%CE%91%CE%A3%CE%A6.%20%CE%95%CE%99%CE%A3%CE%A6%CE%9F%CE%A1%CE%A9%CE%9D%20%CE%99%CE%94%CE%99%CE%A9%CE%A4.%20%CE%94%CE%99%CE%9A%CE%91%CE%99%CE%9F%CE%A5%202025%20%28971%CE%A546%CE%9C%CE%91%CE%A0%CE%A3-348%29.pdf) and Law 5355/2026, Article 21.

Non-salaried insurance categories, with the amounts of 2026:

| Category | Pension + health / month | With unemployment / month |
| -------- | -----------------------: | ------------------------: |
| Special  |                  €150.46 |                   €160.46 |
| 1st      |                  €250.77 |                   €260.77 |
| 2nd      |                  €300.93 |                   €310.93 |
| 3rd      |                  €360.63 |                   €370.63 |
| 4th      |                  €433.47 |                   €443.47 |
| 5th      |                  €519.45 |                   €529.45 |
| 6th      |                  €675.87 |                   €685.87 |

`EFKA_CATEGORIES` holds pension and health only. All calculations and category labels use the helpers in `efka.ts`, which add €10 unemployment. Additional monthly insurance is entered separately, including applicable supplementary, lump-sum and other mandatory contributions. Special-category selection requires first-five-year eligibility; the business calculator rejects it after year five. The invoice calculator labels this eligibility condition explicitly.

Source: [e-EFKA non-salaried categories and additional levies](https://www.e-efka.gov.gr/el/asphalismenoi/me-misthotoi/neo-systhma-asfalistikon-eisforon/eleftheroi-epaggelmaties-aftoapasxoloumenoi).

## Self-employed

```
annualEFKA = categoryTotal * 12 + additionalMonthlyInsurance * 12
actualProfit = revenue - deductibleExpenses - annualEFKA
taxableIncome = max(0, actualProfit, applicableMinimum)
annualTax = progressiveTax - eligibleNewBusinessRelief
annualNet = actualProfit - annualTax
newAdvance = annualTax * (firstIncomeDeclaration ? 0.175 : 0.35)
netAfterPrepayment = annualNet - newAdvance
```

Expenses must exclude insurance already entered separately. New-business relief halves the actual first-band tax only in the first three years and only when annual gross revenue is at most €10,000. Zero-rate age/family relief cannot produce a second deduction. Business income receives family bracket reductions but no Article 16 credit.

Sources: [AADE new-business relief](https://www.aade.gr/exypiretisi-enimerosi/hristikoi-odigoi/enarxi-epiheirimatikis-drastiriotitas/forologikes-apallages-elafrynseis), [Ministry income-tax guide](https://minfin.gov.gr/forologiki-politiki/forologikos-odigos/forologia-eisodimatos/), [Ministry announcement](https://minfin.gov.gr/stadiaki-katargisi-tis-prokatavolis-forou-gia-eleftherous-epangelmaties-kai-epicheiriseis-meiosi-kata-10-posostiaies-monades-etisios-apo-to-2027/) for the advance.

The applicable Articles 28A–28C minimum is **required after year three**. Supply the final annual amount after reductions, exemptions and offsets; zero means an applicable exemption. The app does not derive this from minimum wage, payroll, turnover, residence, disability, family circumstances or other income. It never treats presumed income as cash earned. First-three-year scenarios use zero minimum.

The new tax advance is separate from economic net income. `netAfterPrepayment` is before previous advance credits and withholding; it is not a final assessment. First-declaration relief is an explicit fact, independent of the business-year input. VAT, combined income sources, loss carryforwards, personal living-expense presumptions, electronic-spending penalties and special deductions are outside the model.

## Qualifying invoice work (μπλοκάκι)

The estimate assumes employee-style taxation under Article 12(2)(f), and says so next to the result. The client-count rule is up to three clients **or**, if more, at least 75% of income from one. Written contracts, no commercial status, no separate premises from home and no disqualifying concurrent salary are also relevant. Someone who does not qualify must use the regular business scenario, and the note names it.

Article 12 tax eligibility does not establish Article 39(9) insurance eligibility. For category insurance use the category total plus any extras. For Article 39 enter actual annual **worker** contributions, including extras; do not add the client/employer share or category fees again. This branch does not calculate contribution rates or determine insurance eligibility.

Source: [e-EFKA Article 39(9) service](https://www.efka.gov.gr/el/elektronikes-yperesies/yperesia-apodoches-symbaseon-par-9-arthroy-39-n-43872016-dpy).

```
taxableIncome = max(0, invoiced - workerInsurance)
annualTax = progressiveTax - appliedCredit
withheld = suppliedAnnualWithholding ?? invoiced * 0.20
balanceDue = annualTax - withheld
annualNet = invoiced - workerInsurance - annualTax
```

The 20% withholding default is an explicit scenario assumption, not a universal rule. Actual withholding, including zero, overrides it and affects settlement only. The qualifying invoice scenario does not charge a business tax advance.

## Single-member IKE

The model covers one head office for a full tax year and a Greek-resident individual who is the only member and manages the IKE. The owner takes dividends without a management fee. The owner pays non-salaried EFKA personally, including unemployment and any applicable additional insurance. The company tax calculation excludes the owner's personal contributions. Special-category eligibility depends on the person's insurance history. [e-EFKA coverage](https://www.e-efka.gov.gr/el/sychnes-eroteseis/asphalisi-eisphores/asphalismenoi/genika/eleytheroi-epaggelmaties-aytoapascholoymenoi-kai-agrotes) · [e-EFKA 6/2026](https://www.e-efka.gov.gr/el/egkyklioi-kai-genika-eggrapha/egkyklios-62026)

```
profitBeforeTax = annualRevenue - annualDeductibleExpenses - 100
corporateTax = max(0, profitBeforeTax) * 22%
profitAfterTax = profitBeforeTax - corporateTax - headOfficeLevy
legalReserve = max(0, profitAfterTax) * 5%
grossDividend = (max(0, profitAfterTax) - legalReserve) * distributionPercent / 100
dividendTax = grossDividend * 5%
ownerNet = grossDividend - dividendTax - personalEFKA + min(0, profitAfterTax)
companyBalanceAfterAdvance = profitAfterTax - grossDividend - newCorporateAdvance
```

- The €100 annual GEMI fee is included in recurring deductible expenses. First-year GEMI fees may be prorated. Standard e-YMS incorporation costs €18 once. Accounting, banking, invoicing and premises costs depend on the business and can be entered as expenses where deductible. The company prepares and files annual financial statements. [GEMI fee table](https://gge.mindev.gov.gr/tomeas-emporiou/sixnes-erotiseis-gemh/) · [e-YMS procedure](https://eu-go.gov.gr/services/596897) · [IKE law](https://ependyseis.mindev.gov.gr/uploads/photos/fek-a-86-2012.pdf)
- Head offices outside Attica and in Attica's Islands Regional Unit are exempt. Where payable, the non-deductible head-office levy for tax year 2027 is €400 or €500 according to location and population. It is abolished from tax year 2028. The selector also accommodates other exemptions. Branch levies and part-year fees require a separate estimate. [AADE O. 3055/2026, Articles 14, 31 and 53](https://aade.gr/egkyklioi-kai-apofaseis/o-3055-19-11-2026)
- The model applies the minimum 5% legal reserve and lets the owner distribute part or all of the available current-year profit. The personal net excludes company reserves and assumes the owner funds any operating shortfall. The 5% dividend tax applies to the amount distributed. [Law 4072/2012, Article 100](https://ependyseis.mindev.gov.gr/uploads/photos/fek-a-86-2012.pdf) · [AADE 2026 tax handbook](https://www.aade.gr/sites/default/files/2026-05/egxeiridio_erotiseon_apantiseon_forologias_may_2026.pdf)
- The corporate income tax rate is 22%. The corporate advance is 60% of corporate tax, or 30% for the first three years of an eligible new company, as announced for 2027. The reduced rate excludes companies formed through conversion or merger. The advance affects the company balance before prior credits. The owner net and comparison exclude it. [AADE E. 2125/2021](https://www.aade.gr/sites/default/files/2021-06/e_2125_2021pro.pdf)

### Moving from a sole proprietorship

A newly incorporated IKE receives its own tax registration. Closing the sole proprietorship and contributing its assets or operations to a company are separate steps with case-specific treatment. Law 5162/2024, Article 52, provides for qualifying contributions of a sole proprietorship, including into an IKE. The scenario uses ordinary taxation before transition relief and transfer costs. [AADE E. 2088/2025](https://www.aade.gr/egkyklioi-kai-apofaseis/e-2088-10-10-2025) · [AADE cessation procedure](https://www.aade.gr/egkyklioi-kai-apofaseis/1157-31-10-2024)

A qualifying contribution can trigger the Article 5 exemption under Law 4935/2022 for 30% of eligible pre-tax profit beginning in the next tax year. Conditions include at least three years since the sole proprietorship opened and double-entry accounting at the recipient, with additional rules for multiple contributing businesses. The exemption requires a qualifying contribution and is subject to statutory limits. [AADE Law 4935/2022 notification](https://www.aade.gr/egkyklioi-kai-apofaseis/o-deaf-1048263-ex-2022) · [AADE E. 2005/2026](https://www.aade.gr/sites/default/files/2026-03/%CE%95_2005_2026.pdf)

Management remuneration for services follows the rules for employment income, with specific treatment of the owner's contributions where both management remuneration and dividends are paid. From 2027, what managers are paid out of the profits is taxed at 15% above €60,000 a year (Law 5355/2026, Article 10). This calculator uses a dividends-only scenario, with 5% on all of it. [AADE E1 rules for managers and sole members](https://www.aade.gr/sites/default/files/2026-03/a1062_2026fek.pdf)

## Limited partnership (E.E.)

The scenario models a full year with one head office and two Greek-resident individuals. The user is the general partner and the second person is the limited partner. The editable 99%–1% example represents the share of profits. Partner income comes from distributions of current-year ordinary trading profits. The standard corporate tax rate is 22%. Single-entry books carry zero distribution tax and double-entry books carry 5% on distributed post-tax profit. Full distribution with double-entry books gives a combined 25.9% on taxable profit before the business levy. The company can retain part of its profit. The model uses a zero mandatory reserve and a configurable share of distributions. [AADE E. 2125/2021](https://www.aade.gr/sites/default/files/2021-06/e_2125_2021pro.pdf) · [AADE 2026 tax handbook](https://www.aade.gr/sites/default/files/2026-05/egxeiridio_erotiseon_apantiseon_forologias_may_2026.pdf#page=42)

```
profitBeforeTax = annualRevenue - annualDeductibleExpenses - 80 - bothPartnersDeductibleEFKA
corporateTax = max(0, profitBeforeTax) * 22%
profitAfterTax = profitBeforeTax - corporateTax - headOfficeLevy
distribution = max(0, profitAfterTax) * distributionPercent / 100
partnerDistribution = distribution * partnerShare / 100
partnerDividendTax = partnerDistribution * dividendTaxRate
partnerNet = partnerDistribution - partnerDividendTax + min(0, profitAfterTax) * partnerShare / 100
companyBalanceAfterAdvance = profitAfterTax - distribution - newCorporateAdvance
```

- Bookkeeping is selected using the company's actual obligations and choice. A typical E.E. with individual partners can keep single-entry books as a very small entity with annual net turnover up to €1.5 million. A change of category takes effect after two consecutive periods above or below the threshold, from the following period. Special industry rules can apply. [ELTE accounting guidance, Articles 2 and 30](https://www.elte.org.gr/wp-content/uploads/2020/12/Logistiki-Odigia-N4308_2014.pdf)
- Both partners are generally insured, including a limited partner with 1%. The default is €260.77 per partner per month. Enter paid contributions deductible by and economically borne by the partnership, including any applicable amounts after parallel employment. A person with an active sole proprietorship deducts their contributions there. For membership in several personal companies, the deduction belongs to the one from which the member receives the greatest taxable income. [e-EFKA registration](https://www.e-efka.gov.gr/el/elektronikes-yperesies/eggrafi-mi-misthoton) · [e-EFKA 6/2026](https://www.e-efka.gov.gr/el/egkyklioi-kai-genika-eggrapha/egkyklios-62026) · [AADE POL. 1113/2015](https://gsri.gov.gr/wp-content/uploads/2021/12/4-%CE%A0%CE%9F%CE%9B-1113_2015.pdf#page=10) · [EUGO insurance rules for businesses](https://eugo.gov.gr/page/insurance-rules-for-businesses-in-greece)
- Annual GEMI is €80 for a full year. Standard electronic incorporation costs €15 once. The head-office levy uses the same rules as the IKE. The corporate advance is 60%, or 30% for eligible new entities during their first three years. The company balance reports the advance before prior-year credits. [GEMI fee table](https://gge.mindev.gov.gr/tomeas-emporiou/sixnes-erotiseis-gemh/) · [E.E. incorporation](https://eu-go.gov.gr/services/815536) · [AADE O. 3055/2026](https://www.aade.gr/egkyklioi-kai-apofaseis/o-3055-19-11-2026) · [AADE E. 2125/2021](https://www.aade.gr/sites/default/files/2021-06/e_2125_2021pro.pdf)
- The general partner has unlimited liability. A limited partner who paid their contribution generally bears no personal liability for company debts, subject to the statutory exceptions. The model assumes losses are funded in the same proportions as distributions. Actual loss funding and each partner's liability depend on the agreement and applicable law. [Law 4072/2012, Articles 271–281](https://ependyseis.mindev.gov.gr/uploads/photos/fek-a-86-2012.pdf)
- The calculator uses ordinary taxation. It excludes transfer costs, prior losses, management remuneration and any qualifying corporate relief when contributing a sole proprietorship. The latter may apply to eligible double-entry entities under Law 4935/2022. The general anti-abuse rule can apply to non-genuine arrangements. [AADE Law 4935/2022 notification](https://www.aade.gr/egkyklioi-kai-apofaseis/o-deaf-1048263-ex-2022) · [Tax Procedure Code Article 39](https://www.aade.gr/sites/default/files/2024-04/5104_2024_a58.pdf)

## Presentation and verification

Effective rates divide income tax and insurance by gross income and include applicable dividend tax and business levy. The ranking always has all five work types. It marks invoice work as open only to people who qualify under Article 12, and the E.E. as needing a second partner. The E.E. rate includes the company's taxes and both partners' modeled contributions and distribution taxes. The ranking uses the general partner's net at full distribution. Summary and comparison totals exclude the new advance. The lines under a result lead from the gross amount to the net one and add up: for a company, one line holds the registry fee, the profit that stays in it and the other partner's part. Empty expenses, additional contributions and children count as zero. The comparison starts from the amount in the calculator, with a monthly salary taken 14 times. The comparison accepts separate expenses by business structure, head-office levies for IKE and E.E., and the age, dependent children and sole-proprietor business years. It uses first-category insurance by default and assumes qualifying Article 12 treatment for invoice work. The sole-proprietor scenario requires the applicable business minimum after year three. Every work type gets the same yearly amount: a business invoices it over 12 months, and an employee gets it as 14 equal salaries. The calculator and the comparison both start from a business in its first year, with the first-declaration advance for the sole proprietor and the reduced corporate advance for the companies.

Regression tests cover statutory amount tables, family and age boundaries, proportional credit taper and liability cap, revenue eligibility limits, explicit minimum-income handling, worker-only insurance, actual withholding, first-declaration advances, UI validation and reconciliation of comparison totals.
