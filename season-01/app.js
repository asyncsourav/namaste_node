

// importing modules
const app = require('./extras/xyz.js')
const {multiplication , calculateSum, name } = require('./calculate/index.js')
const data = require('./data.json')

const a = 10
const b = 20


// console.log(a + b)
calculateSum(a, b)
console.log(`This file is made by ${name}`)
console.log(data)

// console.log(a * b)
multiplication(a, b)

