import { describe, it } from 'node:test'
import * as aoc2026 from './index.js'
import { strict as assert } from 'node:assert'

describe('Day 01', () => {
  const input = '57 57 55 57 76 78 57 45 43 78 43 76 43 78 57 45 57 76 43 43 76'
  it('The most common types should return 186276', () => {
    assert.strictEqual(aoc2026.Day01.MostCommon(input), 186276)
  })
  it('The least common types should return 193050', () => {
    assert.strictEqual(aoc2026.Day01.LeastCommon(input), 193050)
  })
})

describe('Day 02 part 01', () => {
  it('should return a number', () => {
    assert.ok(typeof aoc2026.Day02.robotTravel('roygbv') === 'number')
  })
  it('should travel 6', () => {
    const input = 'r'
    assert.strictEqual(aoc2026.Day02.robotTravel(input), 6)
  })
  it('should travel 11', () => {
    const input = 'roygbv'
    assert.strictEqual(aoc2026.Day02.robotTravel(input), 11)
  })
  it('should travel 30', () => {
    const input = 'vbgyor'
    assert.strictEqual(aoc2026.Day02.robotTravel(input), 30)
  })
  it('should travel 35', () => {
    const input = 'vvvvvv'
    assert.strictEqual(aoc2026.Day02.robotTravel(input), 35)
  })
})

describe('Day 02 part 02', () => {
  it('should return a string', () => {
    const input = 'rybryb'
    assert.ok(typeof aoc2026.Day02.stretchProgram(input) === 'string')
  })
  it('should return only letters', () => {
    const input = 'rybryb'
    assert.ok(!/[^\w]/i.test(aoc2026.Day02.stretchProgram(input)))
  })
  it('should sort to rrbbyy', () => {
    const input = 'rybryb'
    assert.strictEqual(aoc2026.Day02.stretchProgram(input), 'rrbbyy')
  })
  it('should sort to rvvvbg', () => {
    const input = 'vrvbvg'
    assert.strictEqual(aoc2026.Day02.stretchProgram(input), 'rvvvbg')
  })

  it('should return a number', () => {
    assert.ok(typeof aoc2026.Day02.farthestTravel('rybryb') === 'number')
  })
  it('should travel 32', () => {
    const input = 'rybryb'
    assert.strictEqual(aoc2026.Day02.farthestTravel(input), 32)
  })
  it('should travel 33', () => {
    const input = 'vrvbvg'
    assert.strictEqual(aoc2026.Day02.farthestTravel(input), 33)
  })
  it('should travel 30', () => {
    const input = 'groovyyoyo'
    assert.strictEqual(aoc2026.Day02.farthestTravel(input), 55)
  })
  it('should travel 35', () => {
    const input = 'roygbvroygbvroygbv'
    assert.strictEqual(aoc2026.Day02.farthestTravel(input), 103)
  })
})
