// import { treeMap } from './input.js'

export function detectArtificialForest (input) {
  if (!input) throw new Error('Please provide the map')
  const coords = getTreeCoords(input)
  let squares = 0
  coords.forEach((tree, i, forest) => {
    squares += findSquares(tree, forest)
  })
  return squares
}

export function findSquares (tree1, forest) {
  let squareCount = 0
  const rowTrees = getRowTrees(tree1, forest)
  for (let tree2 of rowTrees) {
    const tree3 = [tree2[1], tree1[1]]
    const tree4 = [tree2[1], tree2[1]]
    if (
      tree2[1] > tree1[0] &&
      forest.find(
        (tree) => tree.join() === tree3.join()) &&
      forest.find(
        (tree) => tree.join() === tree4.join())
    ) squareCount++
  }
  return squareCount
}

function getRowTrees (tree, forest) {
  return forest.filter((elt) => {
    return elt[0] === tree[0] && elt[1] > tree[1]
  })
}

export function parseForest (input) {
  return input.split('\n').map((row) => row.split(''))

}

export function getTreeCoords (input) {
  const grid = parseForest(input)
  const labeledGrid = grid.map((row, i) => {
    const newRow = row.map((space, j) => {
      if (space === '#') return [i, j]
      return ''
    })
    return newRow
  })
  const coords = labeledGrid.flat().filter((elt) => elt)
  return coords
}
// console.log('Scanning for Artificial Forest:', detectArtificialForest(treeMap))
