const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');
const userRoutes = require('./routes/users.routes');
const { error } = require('node:console');
const app = express();

app.use(bodyParser.json());

db.connect((error) => {
    if (error) {
        console.error('Connection failed.');
    } else {
        console.log('Connection initiated.');
    }
});

app.use('/user', userRoutes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});