import { treeMap } from './input.js'

export function detectArtificialForest (input) {
  if (!input) throw new Error('Please provide the map')
  const coords = getTreeCoords(input)
  let squares = 0
  coords.forEach((tree, i, forest) => {
    squares += findSquares(tree, forest)
  })
  return squares
}

export function findSquares (tree, forest) {
  let squareCount = 0
  const [x, y] = tree.split(',')
  const rowTrees = forest.filter((elt) => {
    const coords = elt.split(',')
    return coords[0] === x && coords[1] > y
  })
  rowTrees.forEach((tree) => {
    const tree2 = tree.split(',')
    const tree3 = forest.find((elt) => elt.split(',')[0] > x && elt === `${tree2[1]},${y}`)
    const tree4 = forest.find((elt) => elt.split(',')[0] > x && elt === `${tree2[1]},${tree2[1]}`)
    if (tree3 && tree4) squareCount++
  })
  return squareCount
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
  const coords = labeledGrid.flat().filter((elt) => elt).map((elt) => elt.join())
  return coords
}
console.log('Scanning for Artificial Forest:', detectArtificialForest(treeMap))
