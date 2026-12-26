import { createFormHookContexts } from '@tanstack/react-form'

// Apart from `form.ts`, because the fields need these and the form needs the fields.
export const { fieldContext, formContext, useFieldContext } = createFormHookContexts()
