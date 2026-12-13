const express = require('express');
const app=express();
const ejsMate = require("ejs-mate");
const path = require('path');


app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')))
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.get('/', (req, res) => {
    res.render('index');
});



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});