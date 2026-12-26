import { describe, it } from 'node:test'
import * as day3 from './index.js'
import { strict as assert } from 'node:assert'

describe('day 3', () => {
  it('should return an array', () => {
    const input = `#...#
.....
.....
.....
#...#`
  })

  it.expectFailure('should require input', () => {
    assert.throws(day3.detectArtificialForest())
  })
  it('should return a number', () => {
    const input = `#...#
.....
.....
.....
#...#`
    assert.ok(typeof day3.detectArtificialForest(input) === 'number')
  })
  it('should return 1', () => {
    const input = `#...#
.....
.....
.....
#...#`
    const result = day3.detectArtificialForest(input)
    assert.strictEqual(result, 1)
  })
})
