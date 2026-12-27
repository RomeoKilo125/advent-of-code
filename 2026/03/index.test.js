import { describe, it } from 'node:test'
import * as day3 from './index.js'
import { strict as assert } from 'node:assert'

describe('day 3', () => {
  describe('parseForest', () => {
    const input = '#...#\n.....\n.....\n.....\n#...#'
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
    const input = '#...#\n.....\n.....\n.....\n#...#'
    it('should return an array', () => {
      const result = day3.getTreeCoords(input)
      assert.ok(Array.isArray(result))
    })
    it('should return an of coordinates', () => {
      const result = day3.getTreeCoords(input)
      assert.ok(result.every((elt) => /\d+,\d+/.test(elt)))
    })
  })

  describe('findSquares', () => {
    it('should return 1', () => {
      const tree = [0, 0]
      const forest = [[0, 0], [0, 4], [4, 0], [4, 4]]
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 1)
    })
    it('should return 1', () => {
      const tree = [0, 0]
      const forest = [[0, 0], [0, 3], [1, 1], [1, 2], [2, 1], [2, 2], [3, 0], [3, 3]]
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 1)
    })
    it('should return 2', () => {
      const tree = [0, 0]
      const forest = [[0, 0], [0, 2], [0, 4], [2, 0], [2, 2], [2, 4], [4, 0], [4, 2], [4, 4]]
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 2)
    })
    it('should return 1', () => {
      const tree = [2, 2]
      const forest = [[0, 0], [0, 2], [0, 4], [2, 0], [2, 2], [2, 4], [4, 0], [4, 2], [4, 4]]
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 1)
    })
  })

  describe('detectArtificialForest', () => {
    it('should require input', {
      expectFailure: {
        match: /Please provide the map/
      }
    }, () => {
      assert.ok(day3.detectArtificialForest())
    })
    it('should return a number', () => {
      const input = '#...#\n.....\n.....\n.....\n#...#'
      assert.ok(typeof day3.detectArtificialForest(input) === 'number')
    })
    it('should return 1 (simple)', () => {
      const input = '#...#\n.....\n.....\n.....\n#...#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 1)
    })
    it('should return 1 (hard)', () => {
      const input = '#.###\n.##.#\n##.##\n.#.#.\n.##.#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 1)
    })
    it('should return 5', () => {
      const input = '#.#.#\n.....\n#.#.#\n.....\n#.#.#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 5)
    })
    it('should return 2 (1)', () => {
      const input = '#..#\n.##.\n.##.\n#..#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 2)
    })
    it('should return 2 (2)', () => {
      const input = '#...#\n.....\n..#.#\n.....\n#.#.#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 2)
    })
    it('should return 2 (3)', () => {
      const input = '#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 2)
    })
    it('should return 30', () => {
      const input = '#####\n#####\n#####\n#####\n#####'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 30)
    })
  })
})
