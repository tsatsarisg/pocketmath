import { describe, expect, it } from 'vitest'

import { estimateIke, IKE_FIELDS } from './ike'

const fields = { ...IKE_FIELDS, monthly: '2000' }

describe('IKE estimate', () => {
  it('needs a distribution from 0 to 100%', () => {
    expect(estimateIke({ ...fields, distribution: '101' })).toBeNull()
    expect(estimateIke({ ...fields, distribution: '0' })?.grossDividend).toBe(0)
  })

  it('uses the chosen business levy', () => {
    expect(estimateIke({ ...fields, levy: 1000 })?.headOfficeLevy).toBe(1000)
  })
})
