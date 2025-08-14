const express = require("express");

// Follow Db Object Rest Api Router
const followRouter = express.Router();

// add Follow controllers

// getFollow controller
followRouter.get("/follows/:followId", require("./get-follow"));
// createFollow controller
followRouter.post("/follows", require("./create-follow"));
// deleteFollow controller
followRouter.delete("/follows/:followId", require("./delete-follow"));
// listFollows controller
followRouter.get("/follows", require("./list-follows"));

module.exports = followRouter;
