import { describe, it } from 'node:test'
import { day01MostCommon, day01LeastCommon } from './index.js'
import { strict as assert } from 'node:assert'

describe('Day 01', () => {
  const input = '57 57 55 57 76 78 57 45 43 78 43 76 43 78 57 45 57 76 43 43 76'
  it('The most common types should return 186276', () => {
    assert.strictEqual(day01MostCommon(input), 186276)
  })
  it('The least common types should return 193050', () => {
    assert.strictEqual(day01LeastCommon(input), 193050)
  })
})
