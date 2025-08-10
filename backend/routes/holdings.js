const express = require("express");
const router = express.Router();
const data = require("../data/holdings.json");

router.get("/", (req, res) => {
  res.status(200).json(data);
});

module.exports = router;
