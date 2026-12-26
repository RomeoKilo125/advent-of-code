// import { treeMap } from './input.js'

function detectArtificialForest (input) {
  const grid = input.split('\n').map((row) => row.split(''))
  const treeCoords = getTreeCoords(grid)
  return 0
}

function getTreeCoords (grid) {
  return grid.map((row) => {
    row.filter((space) => {
      if (space === '.') return false
    })
  })
}
// console.log('Scanning for Artificial Forest:', Day03.detectArtificialForest(treeMap))

export {
  detectArtificialForest,
  getTreeCoords
}
