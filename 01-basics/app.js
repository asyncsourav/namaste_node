

// importing modules
const app = require('./xyz.js')
const {multiplication , calculateSum, name } = require('./calculate/index.js')

const a = 10
const b = 20

// console.log(a + b)
calculateSum(a, b)
console.log(`This file is made by ${name}`)

// console.log(a * b)
multiplication(a, b)
