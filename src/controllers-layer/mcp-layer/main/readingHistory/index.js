module.exports = (headers) => {
  // ReadingHistory Db Object Rest Api Router
  const readingHistoryMcpRouter = [];
  // getReadingHistory controller
  readingHistoryMcpRouter.push(require("./get-readinghistory")(headers));
  // createReadingHistory controller
  readingHistoryMcpRouter.push(require("./create-readinghistory")(headers));
  // updateReadingHistory controller
  readingHistoryMcpRouter.push(require("./update-readinghistory")(headers));
  // deleteReadingHistory controller
  readingHistoryMcpRouter.push(require("./delete-readinghistory")(headers));
  // listReadingHistory controller
  readingHistoryMcpRouter.push(require("./list-readinghistory")(headers));
  return readingHistoryMcpRouter;
};
