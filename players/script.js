const express = require("express");

const router = express.Router();

let players = [];

router.get("/", (req, res) => {
	res.sendFile("index.html", {
		root: __dirname,
	});
});

router.get("/id/:id", (req, res) => {
	res.render("get", {
		id: req.params.id,
	});
});

router.delete("/id/:id", (req, res) => {
	res.render("delete", {
		id: req.params.id,
	});
});

module.exports = router;