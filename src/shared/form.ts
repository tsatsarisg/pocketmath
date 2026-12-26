import { createFormHook } from '@tanstack/react-form'

import { CheckField } from './fields/check-field'
import { HeadOfficeLevyField, ReducedPrepaymentField } from './fields/company-fields'
import { EfkaField } from './fields/efka-field'
import { fieldContext, formContext } from './fields/field-context'
import { NumberField } from './fields/number-field'

/** TanStack Form with the fields of this site. Each field reads its value and error from the `AppField` around it. */
export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { CheckField, EfkaField, HeadOfficeLevyField, NumberField, ReducedPrepaymentField },
  formComponents: {},
})
