const utils = require("./utils");

module.exports = {
  dbGetReadinghistory: require("./dbGetReadinghistory"),
  dbCreateReadinghistory: require("./dbCreateReadinghistory"),
  dbUpdateReadinghistory: require("./dbUpdateReadinghistory"),
  dbDeleteReadinghistory: require("./dbDeleteReadinghistory"),
  dbListReadinghistory: require("./dbListReadinghistory"),
  createReadingHistory: utils.createReadingHistory,
  getIdListOfReadingHistoryByField: utils.getIdListOfReadingHistoryByField,
  getReadingHistoryById: utils.getReadingHistoryById,
  getReadingHistoryAggById: utils.getReadingHistoryAggById,
  getReadingHistoryListByQuery: utils.getReadingHistoryListByQuery,
  getReadingHistoryStatsByQuery: utils.getReadingHistoryStatsByQuery,
  getReadingHistoryByQuery: utils.getReadingHistoryByQuery,
  updateReadingHistoryById: utils.updateReadingHistoryById,
  updateReadingHistoryByIdList: utils.updateReadingHistoryByIdList,
  updateReadingHistoryByQuery: utils.updateReadingHistoryByQuery,
  deleteReadingHistoryById: utils.deleteReadingHistoryById,
  deleteReadingHistoryByQuery: utils.deleteReadingHistoryByQuery,
};
