const express = require("express");

// Bookmark Db Object Rest Api Router
const bookmarkRouter = express.Router();

// add Bookmark controllers

// getBookmark controller
bookmarkRouter.get("/bookmarks/:bookmarkId", require("./get-bookmark"));
// createBookmark controller
bookmarkRouter.post("/bookmarks", require("./create-bookmark"));
// deleteBookmark controller
bookmarkRouter.delete("/bookmarks/:bookmarkId", require("./delete-bookmark"));
// listBookmarks controller
bookmarkRouter.get("/bookmarks", require("./list-bookmarks"));

module.exports = bookmarkRouter;
