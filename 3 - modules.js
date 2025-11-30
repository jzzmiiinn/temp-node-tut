const names = require('./names')
const app = require("./exports")
const data = require('./4 - alternative flavour')
require('./mind-grenade')

app.SayHi("Yasmin")
app.SayHi(names.john)
app.SayHi(names.peter)

console.log(app.add(10,20))
console.log(app.multiply(30,10))