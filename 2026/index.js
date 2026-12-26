import * as aocInput from './input.js'

export const Day01 = {
  MostCommon: function (input) {
    const cargoManifest = input.split(' ').reduce((acc, curr) => {
      acc[curr] ? acc[curr]++ : acc[curr] = 1
      return acc
    }, {})
    const cargoList = Array.from(Object.entries(cargoManifest))
    cargoList.sort((a, b) => a[0] - b[0])
    cargoList.sort((a, b) => b[1] - a[1])
    return cargoList.slice(0, 3).reduce((a, c) => a * c[0], 1)
  },

  LeastCommon: function (input) {
    const cargoManifest = input.split(' ').reduce((acc, curr) => {
      acc[curr] ? acc[curr]++ : acc[curr] = 1
      return acc
    }, {})
    const cargoList = Array.from(Object.entries(cargoManifest))
    cargoList.sort((a, b) => a[0] - b[0])
    cargoList.sort((a, b) => b[1] - a[1])
    return cargoList.slice(-3).reduce((a, c) => a * c[0], 1)
  }
}

// console.log('Day01.MostCommon: ', Day01.MostCommon(aocInput.day01))
// console.log('Day01.LeastCommon: ', Day01.LeastCommon(aocInput.day01))

export const Day02 = {
  RobotTravel: function (input) {
    const colors = 'roygbv'.split('')
    const waypoints = input.split('')
    let totalDistance = 0
    let currentPosition = 0

    waypoints.forEach((waypoint) => {
      const destination = colors.indexOf(waypoint)
      let travel = destination - currentPosition
      if (destination <= currentPosition) travel += 6

      totalDistance += travel
      currentPosition = destination
    })
    return totalDistance
  },
  FarthestTravel: function (input) {
    return 0
  }
}

console.log('Day02.RobotTravel:', Day02.RobotTravel(aocInput.day02))
