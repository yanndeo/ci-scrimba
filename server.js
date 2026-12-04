const app = require('./app');

const port = 3000;
app.listen(port, () => {
	// eslint-disable-next-line no-console
	console.log(`Hello world! I'm listening on port ${port}`);
});
