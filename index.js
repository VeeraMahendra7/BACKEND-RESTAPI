const express = require('express')
const path = require('path')
const { v4: uuidv4 } = require('uuid')
const methodOverride = require('method-override') 
 
const app = express()

app.use(express.urlencoded({ extended:true }))
app.use(express.json())
app.use(methodOverride("_method"))

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))

let posts = [
    {
        id: uuidv4(),
        username: "Mahendra",
        content: "Hard work is important to achieve success."
    },
    {
        id: uuidv4(),
        username: "Guna",
        content: "I love Coding!"
    },
    {
        id: uuidv4(),
        username: "Vamsi",
        content: "I love Development"
    },

];
app.get('/posts', (req, res) => {
    res.render("home.ejs", {posts})
})

app.get('/posts/new', (req, res) => {
    res.render("form.ejs")
})

app.post('/posts', (req, res) => {
    let { username, content } = req.body
    let id = uuidv4();
    posts.push({ id, username, content })
    res.redirect('/posts');
})

app.get('/posts/:id', (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id === id)
    res.render("show.ejs", {post})
})

app.patch('/posts/:id', (req, res) => {
    let {id} = req.params
    let newContent = req.body.content
    let post = posts.find(p => p.id === id)
    post.content = newContent;
    res.redirect('/posts');

})

app.get('/posts/:id/edit', (req, res) => {
    let {id} = req.params
    let post = posts.find(p => p.id === id)
    res.render("edit.ejs", {post})
})

app.delete('/posts/:id', (req, res) => {
    let {id} = req.params
    posts = posts.filter(p => p.id !== id)
    res.redirect("/posts")
})


const port = 3000

app.listen(port, () => {
    console.log(`Server listening to port ${port}`)
})