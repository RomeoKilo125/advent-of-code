import { describe, it } from 'node:test'
import { Day03 } from './index.js'
import { strict as assert } from 'node:assert'

describe('day 3', () => {
  it('should return a number', () => {
    assert.ok(typeof Day03.detectArtificialForest() === 'number')
  })
})
