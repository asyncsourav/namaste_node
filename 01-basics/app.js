

// importing modules
const app = require('./xyz.js')
const sum = require('./calculate/sum.js')
const {multiplication} = require('./calculate/multiply.js')

const a = 10
const b = 20

// console.log(a + b)
sum.calculateSum(a, b)
console.log(`This file is made by ${sum.name}`)

// console.log(a * b)
multiplication(a, b)
