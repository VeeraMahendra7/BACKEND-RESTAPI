const express = require('express')
const path = require('path')

const app = express()

app.use(express.urlencoded({ extended:true }))
app.use(express.json())

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
app.set(express.static(path.join(__dirname, "public")))


app.get('/', (req, res) => {
    res.send('Server Working well')
})


const port = 3000

app.listen(port, () => {
    console.log(`Server listening to port ${port}`)
})