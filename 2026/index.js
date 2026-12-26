import { day01Input } from './input.js'

export function day01MostCommon (input) {
  const cargoManifest = input.split(' ').reduce((acc, curr) => {
    acc[curr] ? acc[curr]++ : acc[curr] = 1
    return acc
  }, {})
  const cargoList = Array.from(Object.entries(cargoManifest))
  cargoList.sort((a, b) => a[0] - b[0])
  cargoList.sort((a, b) => b[1] - a[1])
  return cargoList.slice(0, 3).reduce((a, c) => a * c[0], 1)
}
export function day01LeastCommon (input) {
  const cargoManifest = input.split(' ').reduce((acc, curr) => {
    acc[curr] ? acc[curr]++ : acc[curr] = 1
    return acc
  }, {})
  const cargoList = Array.from(Object.entries(cargoManifest))
  cargoList.sort((a, b) => a[0] - b[0])
  cargoList.sort((a, b) => b[1] - a[1])
  return cargoList.slice(-3).reduce((a, c) => a * c[0], 1)
}

console.log('Day 01 Most:', day01MostCommon(day01Input))
console.log('Day 01 Least:', day01LeastCommon(day01Input))
