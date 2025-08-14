module.exports = (headers) => {
  // main Database Crud Object Mcp Api Routers
  return {
    commentMcpRouter: require("./comment")(headers),
    likeMcpRouter: require("./like")(headers),
    bookmarkMcpRouter: require("./bookmark")(headers),
    readingHistoryMcpRouter: require("./readingHistory")(headers),
    followMcpRouter: require("./follow")(headers),
  };
};
