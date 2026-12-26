import { describe, it } from 'node:test'
import * as day3 from './index.js'
import { strict as assert } from 'node:assert'

describe('day 3', () => {
  describe('parseForest', () => {
    const input = `#...#
.....
.....
.....
#...#`
    it('should return an array', () => {
      const result = day3.parseForest(input)
      assert.ok(Array.isArray(result))
    })
    it('should return a 2D array', () => {
      const result = day3.parseForest(input)
      assert.ok(result[0][0])
    })
  })

  describe('getTreeCoords', () => {
    const input = `#...#
.....
.....
.....
#...#`
    it('should return an array', () => {
      const result = day3.getTreeCoords(input)
      assert.ok(Array.isArray(result))
    })
    it('should return a 2D array of coordinates', () => {
      const result = day3.getTreeCoords(input)
      assert.ok(result.every((elt) => Array.isArray(elt) && elt.length === 2))
    })
  })

  // describe('detectArtificialForest', () => {
  //   it('should require input', {
  //     expectFailure: {
  //       match: /Please provide the map/
  //     }
  //   }, () => {
  //     assert.ok(day3.detectArtificialForest())
  //   })
  //   it('should return a number', () => {
  //     const input = `#...#
  // .....
  // .....
  // .....
  // #...#`
  //     assert.ok(typeof day3.detectArtificialForest(input) === 'number')
  //   })
  //   it('should return 1', () => {
  //     const input = `#...#
  // .....
  // .....
  // .....
  // #...#`
  //     const result = day3.detectArtificialForest(input)
  //     assert.strictEqual(result, 1)
  //   })
  // })
})
