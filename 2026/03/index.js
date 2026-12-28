// import { treeMap } from './input.js'

export function detectArtificialForest (input) {
  if (!input) throw new Error('Please provide the map')
  const forest = getTreeCoords(input)
  let squares = 0
  squares = findGridAlignedSquares(forest, squares)
  return squares
}

export function findGridAlignedSquares (forest, squares) {
  forest.trees.forEach((tree) => {
    const treeSquares = findSquares(tree, forest)
    squares += treeSquares
  })
  return squares
}

export function findSquares (tree1, forest) {
  let squareCount = 0
  const rowTrees = findSecondTrees(tree1, forest)
  for (let tree2 of rowTrees) {
    const vector = [tree2[0] - tree1[0], tree2[1] - tree1[1]]
    const perp = [vector[1], -vector[0]]
    const tree3 = [tree1[0] + perp[0], tree1[1] + perp[1]]
    const tree4 = [tree2[0] + perp[0], tree2[1] + perp[1]]
    if (
      forest.trees.find(
        (tree) => tree.join() === tree3.join()) &&
      forest.trees.find(
        (tree) => tree.join() === tree4.join())
    ) squareCount++
  }
  return squareCount
}

export function getRowTrees (tree, forest) {
  return forest.filter((elt) => {
    return elt[0] === tree[0] && elt[1] > tree[1]
  })
}

export function findSecondTrees (tree1, forest) {
  const secondTrees = forest.trees.filter((tree) => {
    return (
      tree[0] >= tree1[0] &&
      tree[1] > tree1[1] &&
      getDistance(tree, tree1) <= forest.rowLength - 1
    )
  })
  return secondTrees
}

export function getDistance (a, b) {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)
}

export function parseForest (input) {
  return input.split('\n').map((row) => row.split(''))

}

export function getTreeCoords (input) {
  const grid = parseForest(input)
  const rowLength = grid[0].length
  const labeledGrid = grid.map((row, i) => {
    const newRow = row.map((space, j) => {
      if (space === '#') return [i, j]
      return ''
    })
    return newRow
  })
  const coords = labeledGrid.flat().filter((elt) => elt)
  return { trees: coords, rowLength }
}
// console.log('Scanning for Artificial Forest:', detectArtificialForest(treeMap))
