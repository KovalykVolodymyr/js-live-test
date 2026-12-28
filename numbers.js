// 1. Print every number between 20 and 100 (inclusive) that is divisible by 3.
//    Expected: 21, 24, 27 ... 99 (27 numbers)
const result = []
for (let i = 20; i <= 100; i++) {
  if (i % 3 === 0) {
    result.push(i)
  }
}
console.log(result.join(', '))

// 2. Find the class average of the following test scores, rounded to one decimal place.
//    Expected: 85.4
var scores = [88, 84, 100, 92, 70, 76, 76, 84, 86, 98]

let sum = 0
for (const score of scores) {
  sum += score
}
const average = sum / scores.length
console.log(average.toFixed(1))
