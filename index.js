require('dotenv').config()

const express  = require("express")
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send("Hello world")
})

app.get('/here', (req, res) => {
    console.log("here we are at the port:", port)
    res.send("here we are at the port:", port)
})

app.get('/login', (req, res)  => {
    res.send("<h1>Here we are at the login page")
})

app.listen(port, () => {
    console.log("This is the example", port)
})