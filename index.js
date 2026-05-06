const express = require('express');
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;

// midleware
app.use(cors());
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello from users');
})

const users = [
    {id : 1, name: 'Tanjim', email : 'tanim@gmail.com'},
    {id : 2, name: 'Ahsan', email : 'tanim@gmail.com'},
    {id : 3, name: 'Kayes', email : 'tanim@gmail.com'},
]

app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res) =>{
    console.log('data in the request', req.body);

    const newUser = req.body;
    newUser.id = users.length +1;
    users.push(newUser);

    res.send({success : true, data: newUser, message: 'users added succusfully'})
})

app.get('/products', (req, res) => {
    res.send('Products are here')
})

app.get('/profile', (req, res) => {
    res.send('My profile')
})


app.listen(port, () => {
    console.log(`Server is running from port ${port}`)
})
