import { describe, it } from 'node:test'
import * as day3 from './index.js'
import { treeMap } from './input.js'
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
    it('should return an object', () => {
      const result = day3.getTreeCoords(input)
      assert.ok(typeof result === 'object')
    })
    it('should return an array of coordinates', () => {
      const result = day3.getTreeCoords(input)
      assert.ok(result.trees.every((elt) => /\d+,\d+/.test(elt)))
    })
    it('should return the correct object (1)', () => {
      const input = '....#..\n.......\n#......\n.......\n......#\n.......\n..#....'
      const actual = day3.getTreeCoords(input)
      const expected = {
        rowLength: 7,
        trees: [[0, 4], [2, 0], [4, 6], [6, 2]],
        treeSet: new Set(['0,4', '2,0', '4,6', '6,2'])
      }

      assert.strictEqual(actual.rowLength, expected.rowLength)
      assert.deepStrictEqual(actual.trees, expected.trees)
      assert.deepStrictEqual(actual.treeSet, expected.treeSet)
    })
    it('should return the correct object (2)', () => {
      const input = '#..#..#\n.......\n.......\n#..#..#\n.......\n.......\n#..#..#'
      const expected = {
        rowLength: 7,
        trees: [
          [0, 0], [0, 3], [0, 6],
          [3, 0], [3, 3], [3, 6],
          [6, 0], [6, 3], [6, 6]
        ],
        treeSet: new Set([
          '0,0', '0,3', '0,6',
          '3,0', '3,3', '3,6',
          '6,0', '6,3', '6,6'
        ],)
      }
      const actual = day3.getTreeCoords(input)
      assert.strictEqual(actual.rowLength, expected.rowLength)
      assert.deepStrictEqual(actual.trees, expected.trees)
      assert.deepStrictEqual(actual.treeSet, expected.treeSet)
    })

  })

  describe('findSquares', () => {
    it('should return 1 (1)', () => {
      const tree = [0, 0]
      const forest = {
        trees: [[0, 0], [0, 4], [4, 0], [4, 4]],
        treeSet: new Set(['0,0', '0,4', '4,0', '4,4']),
        rowLength: 5
      }
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 1)
    })
    it('should return 1 (2)', () => {
      const tree = [0, 0]
      const forest = {
        trees: [[0, 0], [0, 3], [1, 1], [1, 2], [2, 1], [2, 2], [3, 0], [3, 3]],
        treeSet: new Set(['0,0', '0,3', '1,1', '1,2', '2,1', '2,2', '3,0', '3,3']),
        rowLength: 4
      }
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 1)
    })
    it('should return 1 (3)', () => {
      const tree = [2, 2]
      const forest = {
        trees: [[0, 0], [0, 2], [0, 4], [2, 0], [2, 2], [2, 4], [4, 0], [4, 2], [4, 4]],
        treeSet: new Set(['0,0', '0,2', '0,4', '2,0', '2,2', '2,4', '4,0', '4,2', '4,4']),
        rowLength: 5
      }
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 1)
    })

    it('should return 2', () => {
      const tree = [0, 0]
      const forest = {
        trees: [[0, 0], [0, 2], [0, 4], [2, 0], [2, 2], [2, 4], [4, 0], [4, 2], [4, 4]],
        treeSet: new Set(['0,0', '0,2', '0,4', '2,0', '2,2', '2,4', '4,0', '4,2', '4,4']),
        rowLength: 5
      }
      const result = day3.findSquares(tree, forest)
      assert.strictEqual(result, 2)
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
    it('should return 5 (hard)', () => {
      const input = '#.###\n.##.#\n##.##\n.#.#.\n.##.#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 5)
    })
    it('should return 6', () => {
      const input = '#.#.#\n.....\n#.#.#\n.....\n#.#.#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 6)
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
    it('should return 4', () => {
      const input = '#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 4)
    })
    it('should return 50', () => {
      const input = '#####\n#####\n#####\n#####\n#####'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 50)
    })
    it('should return 196', () => {
      const input = '#######\n#######\n#######\n#######\n#######\n#######\n#######'
      const result = day3.detectArtificialForest(input)
      assert.strictEqual(result, 196)
    })
    it('should return 912', () => {
      assert.strictEqual(day3.detectArtificialForest(treeMap), 912)
    })
  })

  describe('distance', () => {
    it('should return 4', () => {
      const a = [0, 0]
      const b = [0, 4]
      const distance = 4
      const actual = day3.isWithinDistance(a, b, distance)
      assert.strictEqual(actual, true)
    })
    it('should return < 4', () => {
      const a = [0, 1]
      const b = [1, 3]
      const actual = day3.isWithinDistance(a, b)
      assert.ok(actual < 4)
    })
  })

  describe('findSecondTree', () => {
    it('should retun 1,4', () => {
      const tree = [0, 1]
      const forest = {
        trees: [[0, 1], [1, 4], [3, 0], [4, 3]],
        rowLength: 5
      }
      const actual = day3.findSecondTrees(tree, forest)
      assert.strictEqual(actual.join(), [[1, 4]].join())
    })
    it('should retun 2,4', () => {
      const tree = [0, 2]
      const forest = {
        trees: [[0, 2], [2, 0], [2, 4], [4, 2]],
        rowLength: 5
      }
      const actual = day3.findSecondTrees(tree, forest)
      assert.strictEqual(actual.join(), [[2, 4]].join())
    })
    it('should retun 2,4', () => {
      const tree = [0, 2]
      const forest = {
        trees: [[0, 2], [2, 0], [2, 4], [4, 2]],
        rowLength: 5
      }
      const actual = day3.findSecondTrees(tree, forest)
      assert.strictEqual(actual.join(), [[2, 4]].join())
    })
    it('should retun 4,6', () => {
      const tree = [0, 4]
      const forest = {
        trees: [[0, 4], [2, 0], [4, 6], [6, 2]],
        rowLength: 7
      }
      const actual = day3.findSecondTrees(tree, forest)
      assert.strictEqual(actual.join(), [[4, 6]].join())
    })
    it('should retun 0,6 and 3,6', () => {
      const tree = [0, 3]
      const forest = {
        trees: [
          [0, 0], [0, 3], [0, 6],
          [3, 0], [3, 3], [3, 6],
          [6, 0], [6, 3], [6, 6]
        ],
        rowLength: 7
      }
      const actual = day3.findSecondTrees(tree, forest)
      assert.strictEqual(actual.join(), [[0, 6], [3, 6]].join())
    })
  })
})
