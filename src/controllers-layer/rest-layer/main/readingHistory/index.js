const express = require("express");

// ReadingHistory Db Object Rest Api Router
const readingHistoryRouter = express.Router();

// add ReadingHistory controllers

// getReadingHistory controller
readingHistoryRouter.get(
  "/readinghistories/:readingHistoryId",
  require("./get-readinghistory"),
);
// createReadingHistory controller
readingHistoryRouter.post(
  "/readinghistories",
  require("./create-readinghistory"),
);
// updateReadingHistory controller
readingHistoryRouter.patch(
  "/readinghistories/:readingHistoryId",
  require("./update-readinghistory"),
);
// deleteReadingHistory controller
readingHistoryRouter.delete(
  "/readinghistories/:readingHistoryId",
  require("./delete-readinghistory"),
);
// listReadingHistory controller
readingHistoryRouter.get("/readinghistory", require("./list-readinghistory"));

module.exports = readingHistoryRouter;
