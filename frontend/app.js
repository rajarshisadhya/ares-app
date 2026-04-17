var express = require('express');
var app = express();

app.set('view engine', 'ejs');

const URL = process.env.BACKEND_URL || 'http://localhost:8000/api';

const fetch = (...args) =>
    import('node-fetch').then(({default: fetch}) => fetch(...args));

app.get('/', async function(req, res) {
    const options = {
        method: 'GET'
    };

    try {
        let response = await fetch(URL, options);
        response = await response.json();
        console.log('Backend response:', response); // 👈 for debugging
        res.render('index', response);
    } catch (err) {
        console.log('Error details:', err.message); // 👈 shows real error
        res.status(500).json({ msg: err.message });
    }
});

app.listen(3000, function() {
    console.log('Ares listening on port 3000!');
});