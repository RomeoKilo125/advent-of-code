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
  colors: 'roygbv'.split(''),
  robotTravel: function (input) {
    const waypoints = input.split('')
    let totalDistance = 0
    let currentPosition = 0

    waypoints.forEach((waypoint) => {
      const destination = this.colors.indexOf(waypoint)
      let travel = destination - currentPosition
      if (destination <= currentPosition) travel += 6

      totalDistance += travel
      currentPosition = destination
    })
    return totalDistance
  },
  farthestTravel: function (input) {
    const newProgram = this.stretchProgram(input)
    return this.robotTravel(newProgram)
  },
  stretchProgram: function (input) {
    const waypoints = input.split('')
    waypoints.sort((a, b) => this.colors.indexOf(b) - this.colors.indexOf(a))
    const cutoff = waypoints.findIndex((waypoint) => /r/.test(waypoint))
    const reds = waypoints.slice(cutoff)
    waypoints.splice(cutoff)
    waypoints.unshift(...reds)
    return waypoints.join('')
  }
}

console.log('Day02.RobotTravel:', Day02.robotTravel(aocInput.day02))
console.log('Day02.farthestTravel:', Day02.farthestTravel(aocInput.day02))
