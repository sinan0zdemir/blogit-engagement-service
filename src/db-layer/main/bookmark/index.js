const utils = require("./utils");

module.exports = {
  dbGetBookmark: require("./dbGetBookmark"),
  dbCreateBookmark: require("./dbCreateBookmark"),
  dbDeleteBookmark: require("./dbDeleteBookmark"),
  dbListBookmarks: require("./dbListBookmarks"),
  createBookmark: utils.createBookmark,
  getIdListOfBookmarkByField: utils.getIdListOfBookmarkByField,
  getBookmarkById: utils.getBookmarkById,
  getBookmarkAggById: utils.getBookmarkAggById,
  getBookmarkListByQuery: utils.getBookmarkListByQuery,
  getBookmarkStatsByQuery: utils.getBookmarkStatsByQuery,
  getBookmarkByQuery: utils.getBookmarkByQuery,
  updateBookmarkById: utils.updateBookmarkById,
  updateBookmarkByIdList: utils.updateBookmarkByIdList,
  updateBookmarkByQuery: utils.updateBookmarkByQuery,
  deleteBookmarkById: utils.deleteBookmarkById,
  deleteBookmarkByQuery: utils.deleteBookmarkByQuery,
};
