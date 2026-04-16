const express = require('express');
const app = express();

const workHours = require('./Middlewares/workHours');
const user = require('./Middlewares/user');

app.use(workHours);
app.use(express.json());

app.get('/', (req, res) => {
    res.send('hello, you are within work hours');
});

app.post('/user', user, (req, res) => {
    const { name, email, password } = req.body;
    res.json({ name, email, password });
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});