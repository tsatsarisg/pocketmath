import { calculateEmployee } from '@/lib/tax/employee'
import { parseFields } from '@/shared/parse'

export const EMPLOYEE_FIELDS = { monthly: '', children: '0', age: '35' }
export type EmployeeFields = typeof EMPLOYEE_FIELDS

export function estimateEmployee({ monthly, children, age }: EmployeeFields) {
  const numbers = parseFields({
    monthlyGross: [monthly, 'monthly'],
    children: [children, 'children'],
    age: [age, 'age'],
  })
  return numbers && calculateEmployee(numbers)
}
