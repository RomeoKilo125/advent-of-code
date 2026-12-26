// import { treeMap } from './input.js'

export function detectArtificialForest (input) {
  if (!input) throw new Error('Please provide the map')
  return 0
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
// console.log('Scanning for Artificial Forest:', Day03.detectArtificialForest(treeMap))
