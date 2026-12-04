const express = require('express');
const app = express();

app.get('/', (req, res) => {
	let message = 'Hello, World!';
	res.send(message);
});

module.exports = app;
