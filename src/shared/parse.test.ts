import { describe, expect, it } from 'vitest'

import { numeric, parseField, readField, type NumericField } from './parse'

describe('calculator field validation', () => {
  it.each<[string, NumericField]>([
    ['', 'age'],
    [' ', 'monthly'],
    ['0', 'profitShare'],
    ['100', 'profitShare'],
    ['100.01', 'percentage'],
    ['15', 'age'],
    ['121', 'age'],
    ['35.5', 'age'],
    ['-1', 'children'],
    ['1.5', 'children'],
    ['11', 'children'],
    ['0', 'years'],
    ['2.5', 'years'],
    ['Infinity', 'years'],
    ['10000001', 'monthly'],
    ['2.000.50', 'monthly'],
    ['2,000,50', 'monthly'],
    ['1.50.000', 'monthly'],
    ['20 00', 'monthly'],
    ['10.000.001', 'monthly'],
    ['-100', 'expenses'],
    ['1e3', 'monthly'],
    ['2000abc', 'monthly'],
  ])('rejects %s for %s without substitution', (value, field) => {
    expect(readField(value, field)).toBeTypeOf('string')
    expect(parseField(value, field)).toBeNull()
  })
  it.each<[string, NumericField, number]>([
    ['0', 'monthly', 0],
    ['00', 'monthly', 0],
    ['2000.50', 'monthly', 2000.5],
    ['2000,50', 'monthly', 2000.5],
    ['16', 'age', 16],
    ['120', 'age', 120],
    ['10', 'children', 10],
    ['1', 'years', 1],
    ['', 'expenses', 0],
    ['', 'contributions', 0],
    [' ', 'children', 0],
    ['10000000', 'expenses', 10000000],
  ])('accepts %s for %s', (value, field, expected) => {
    expect(parseField(value, field)).toBe(expected)
  })
  it.each<[string, number]>([
    ['2.000', 2000],
    ['2,000', 2000],
    ['2 000', 2000],
    ['2\u00A0000', 2000],
    ['12.500', 12_500],
    ['1.500,50', 1500.5],
    ['1,500.50', 1500.5],
    ['10.000.000', 10_000_000],
  ])('reads thousands separators in an amount: %s', (value, expected) => {
    expect(parseField(value, 'monthly')).toBe(expected)
  })
  it('keeps a dot or comma for decimals where it cannot separate thousands', () => {
    expect(parseField('0.500', 'monthly')).toBe(0.5)
    expect(parseField('1234.500', 'monthly')).toBe(1234.5)
    expect(parseField('33,333', 'percentage')).toBe(33.333)
  })
})

describe('form checks', () => {
  it('lets the main amount and optional fields stay empty, and no others', () => {
    expect(numeric('monthly').onMount({ value: '' })).toBeUndefined()
    expect(numeric('annual-offer').onMount({ value: ' ' })).toBeUndefined()
    expect(numeric('expenses').onMount({ value: '' })).toBeUndefined()
    expect(numeric('amount').onMount({ value: '' })).toBe('required')
    expect(numeric('age').onMount({ value: '' })).toBe('required')
  })

  it('names the mistake in a value that was typed', () => {
    expect(numeric('monthly').onChange({ value: 'abc' })).toBe('amount')
    expect(numeric('expenses').onChange({ value: '-1' })).toBe('amount')
    expect(numeric('age').onChange({ value: '35' })).toBeUndefined()
  })
})
