import { describe, it } from 'node:test'
import * as aoc2026 from './index.js'
import { strict as assert } from 'node:assert'

// describe('Day 01', () => {
//   const input = '57 57 55 57 76 78 57 45 43 78 43 76 43 78 57 45 57 76 43 43 76'
//   it('The most common types should return 186276', () => {
//     assert.strictEqual(aoc2026.Day01.MostCommon(input), 186276)
//   })
//   it('The least common types should return 193050', () => {
//     assert.strictEqual(aoc2026.Day01.LeastCommon(input), 193050)
//   })
// })

describe('Day 02 part 01', () => {
  it('should return a number', () => {
    assert.ok(typeof aoc2026.Day02.RobotTravel('roygbv') === 'number')
  })
  it('should travel 6', () => {
    const input = 'r'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 6)
  })
  it('should travel 11', () => {
    const input = 'roygbv'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 11)
  })
  it('should travel 30', () => {
    const input = 'vbgyor'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 30)
  })
  it('should travel 35', () => {
    const input = 'vvvvvv'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 35)
  })
})

describe('Day 02 part 01', () => {
  it('should return a number', () => {
    assert.ok(typeof aoc2026.Day02.RobotTravel('roygbv') === 'number')
  })
  it('should travel 6', () => {
    const input = 'r'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 6)
  })
  it('should travel 11', () => {
    const input = 'roygbv'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 11)
  })
  it('should travel 30', () => {
    const input = 'vbgyor'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 30)
  })
  it('should travel 35', () => {
    const input = 'vvvvvv'
    assert.strictEqual(aoc2026.Day02.RobotTravel(input), 35)
  })
})
