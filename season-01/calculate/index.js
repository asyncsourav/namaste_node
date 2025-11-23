

// we are basically going to import the module of multipy and sum here and then export this one file 
const { multiplication } = require('./multiply')
const { calculateSum, name } = require('./sum')

// exporting both the functions 
module.exports = { multiplication, calculateSum, name }