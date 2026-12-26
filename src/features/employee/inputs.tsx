import { useTranslation } from 'react-i18next'

import { withForm } from '@/shared/form'
import { numeric } from '@/shared/parse'

import { EMPLOYEE_FIELDS } from './employee'

export const EmployeeDetails = withForm({
  defaultValues: EMPLOYEE_FIELDS,
  render: function EmployeeDetails({ form }) {
    const { t } = useTranslation()
    return (
      <div className="grid grid-cols-2 gap-4">
        <form.AppField name="age" validators={numeric('age')}>
          {(field) => <field.NumberField kind="age" label={t('inputs.age')} />}
        </form.AppField>
        <form.AppField name="children" validators={numeric('children')}>
          {(field) => <field.NumberField kind="children" label={t('inputs.children')} />}
        </form.AppField>
      </div>
    )
  },
})
