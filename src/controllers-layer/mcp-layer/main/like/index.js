module.exports = (headers) => {
  // Like Db Object Rest Api Router
  const likeMcpRouter = [];
  // getLike controller
  likeMcpRouter.push(require("./get-like")(headers));
  // createLike controller
  likeMcpRouter.push(require("./create-like")(headers));
  // deleteLike controller
  likeMcpRouter.push(require("./delete-like")(headers));
  // listLikes controller
  likeMcpRouter.push(require("./list-likes")(headers));
  return likeMcpRouter;
};
