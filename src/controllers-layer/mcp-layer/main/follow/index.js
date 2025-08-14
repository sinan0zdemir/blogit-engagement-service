module.exports = (headers) => {
  // Follow Db Object Rest Api Router
  const followMcpRouter = [];
  // getFollow controller
  followMcpRouter.push(require("./get-follow")(headers));
  // createFollow controller
  followMcpRouter.push(require("./create-follow")(headers));
  // deleteFollow controller
  followMcpRouter.push(require("./delete-follow")(headers));
  // listFollows controller
  followMcpRouter.push(require("./list-follows")(headers));
  return followMcpRouter;
};
