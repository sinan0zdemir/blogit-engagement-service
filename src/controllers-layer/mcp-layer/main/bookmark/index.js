module.exports = (headers) => {
  // Bookmark Db Object Rest Api Router
  const bookmarkMcpRouter = [];
  // getBookmark controller
  bookmarkMcpRouter.push(require("./get-bookmark")(headers));
  // createBookmark controller
  bookmarkMcpRouter.push(require("./create-bookmark")(headers));
  // deleteBookmark controller
  bookmarkMcpRouter.push(require("./delete-bookmark")(headers));
  // listBookmarks controller
  bookmarkMcpRouter.push(require("./list-bookmarks")(headers));
  return bookmarkMcpRouter;
};
