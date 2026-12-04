const express = require('express');
const app = express();

app.get('/', '0.0.0.0', (req, res) => {
	const message = 'Hello, World!';
	res.send(message);
});

module.exports = app;
