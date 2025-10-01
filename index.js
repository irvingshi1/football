const express = require("express");

const gamesRouter = require("./games/script.js");

const teamsRouter = require("./teams/script.js");

const playersRouter = require("./players/script.js");

const app = express();

const port = 3000;

app.use("/games", gamesRouter);

app.use("/teams", teamsRouter);

app.use("/players", playersRouter);

app.get("/", (req, res) => {
	res.sendFile("index.html", {
		root: __dirname,
	});
});

app.get("/style.css", (req, res) => {
	res.sendFile("style.css", {
		root: __dirname,
	});
});

app.listen(port, () => {
	console.log(`Now listening on port ${port}.`);
});
