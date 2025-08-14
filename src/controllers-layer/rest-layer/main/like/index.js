const express = require("express");

// Like Db Object Rest Api Router
const likeRouter = express.Router();

// add Like controllers

// getLike controller
likeRouter.get("/likes/:likeId", require("./get-like"));
// createLike controller
likeRouter.post("/likes", require("./create-like"));
// deleteLike controller
likeRouter.delete("/likes/:likeId", require("./delete-like"));
// listLikes controller
likeRouter.get("/likes", require("./list-likes"));

module.exports = likeRouter;
