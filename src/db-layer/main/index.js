const commentFunctions = require("./comment");
const likeFunctions = require("./like");
const bookmarkFunctions = require("./bookmark");
const readingHistoryFunctions = require("./readingHistory");
const followFunctions = require("./follow");

module.exports = {
  // main Database
  // Comment Db Object
  dbGetComment: commentFunctions.dbGetComment,
  dbCreateComment: commentFunctions.dbCreateComment,
  dbUpdateComment: commentFunctions.dbUpdateComment,
  dbDeleteComment: commentFunctions.dbDeleteComment,
  dbListComments: commentFunctions.dbListComments,
  createComment: commentFunctions.createComment,
  getIdListOfCommentByField: commentFunctions.getIdListOfCommentByField,
  getCommentById: commentFunctions.getCommentById,
  getCommentAggById: commentFunctions.getCommentAggById,
  getCommentListByQuery: commentFunctions.getCommentListByQuery,
  getCommentStatsByQuery: commentFunctions.getCommentStatsByQuery,
  getCommentByQuery: commentFunctions.getCommentByQuery,
  updateCommentById: commentFunctions.updateCommentById,
  updateCommentByIdList: commentFunctions.updateCommentByIdList,
  updateCommentByQuery: commentFunctions.updateCommentByQuery,
  deleteCommentById: commentFunctions.deleteCommentById,
  deleteCommentByQuery: commentFunctions.deleteCommentByQuery,
  // Like Db Object
  dbGetLike: likeFunctions.dbGetLike,
  dbCreateLike: likeFunctions.dbCreateLike,
  dbDeleteLike: likeFunctions.dbDeleteLike,
  dbListLikes: likeFunctions.dbListLikes,
  createLike: likeFunctions.createLike,
  getIdListOfLikeByField: likeFunctions.getIdListOfLikeByField,
  getLikeById: likeFunctions.getLikeById,
  getLikeAggById: likeFunctions.getLikeAggById,
  getLikeListByQuery: likeFunctions.getLikeListByQuery,
  getLikeStatsByQuery: likeFunctions.getLikeStatsByQuery,
  getLikeByQuery: likeFunctions.getLikeByQuery,
  updateLikeById: likeFunctions.updateLikeById,
  updateLikeByIdList: likeFunctions.updateLikeByIdList,
  updateLikeByQuery: likeFunctions.updateLikeByQuery,
  deleteLikeById: likeFunctions.deleteLikeById,
  deleteLikeByQuery: likeFunctions.deleteLikeByQuery,
  // Bookmark Db Object
  dbGetBookmark: bookmarkFunctions.dbGetBookmark,
  dbCreateBookmark: bookmarkFunctions.dbCreateBookmark,
  dbDeleteBookmark: bookmarkFunctions.dbDeleteBookmark,
  dbListBookmarks: bookmarkFunctions.dbListBookmarks,
  createBookmark: bookmarkFunctions.createBookmark,
  getIdListOfBookmarkByField: bookmarkFunctions.getIdListOfBookmarkByField,
  getBookmarkById: bookmarkFunctions.getBookmarkById,
  getBookmarkAggById: bookmarkFunctions.getBookmarkAggById,
  getBookmarkListByQuery: bookmarkFunctions.getBookmarkListByQuery,
  getBookmarkStatsByQuery: bookmarkFunctions.getBookmarkStatsByQuery,
  getBookmarkByQuery: bookmarkFunctions.getBookmarkByQuery,
  updateBookmarkById: bookmarkFunctions.updateBookmarkById,
  updateBookmarkByIdList: bookmarkFunctions.updateBookmarkByIdList,
  updateBookmarkByQuery: bookmarkFunctions.updateBookmarkByQuery,
  deleteBookmarkById: bookmarkFunctions.deleteBookmarkById,
  deleteBookmarkByQuery: bookmarkFunctions.deleteBookmarkByQuery,
  // ReadingHistory Db Object
  dbGetReadinghistory: readingHistoryFunctions.dbGetReadinghistory,
  dbCreateReadinghistory: readingHistoryFunctions.dbCreateReadinghistory,
  dbUpdateReadinghistory: readingHistoryFunctions.dbUpdateReadinghistory,
  dbDeleteReadinghistory: readingHistoryFunctions.dbDeleteReadinghistory,
  dbListReadinghistory: readingHistoryFunctions.dbListReadinghistory,
  createReadingHistory: readingHistoryFunctions.createReadingHistory,
  getIdListOfReadingHistoryByField:
    readingHistoryFunctions.getIdListOfReadingHistoryByField,
  getReadingHistoryById: readingHistoryFunctions.getReadingHistoryById,
  getReadingHistoryAggById: readingHistoryFunctions.getReadingHistoryAggById,
  getReadingHistoryListByQuery:
    readingHistoryFunctions.getReadingHistoryListByQuery,
  getReadingHistoryStatsByQuery:
    readingHistoryFunctions.getReadingHistoryStatsByQuery,
  getReadingHistoryByQuery: readingHistoryFunctions.getReadingHistoryByQuery,
  updateReadingHistoryById: readingHistoryFunctions.updateReadingHistoryById,
  updateReadingHistoryByIdList:
    readingHistoryFunctions.updateReadingHistoryByIdList,
  updateReadingHistoryByQuery:
    readingHistoryFunctions.updateReadingHistoryByQuery,
  deleteReadingHistoryById: readingHistoryFunctions.deleteReadingHistoryById,
  deleteReadingHistoryByQuery:
    readingHistoryFunctions.deleteReadingHistoryByQuery,
  // Follow Db Object
  dbGetFollow: followFunctions.dbGetFollow,
  dbCreateFollow: followFunctions.dbCreateFollow,
  dbDeleteFollow: followFunctions.dbDeleteFollow,
  dbListFollows: followFunctions.dbListFollows,
  createFollow: followFunctions.createFollow,
  getIdListOfFollowByField: followFunctions.getIdListOfFollowByField,
  getFollowById: followFunctions.getFollowById,
  getFollowAggById: followFunctions.getFollowAggById,
  getFollowListByQuery: followFunctions.getFollowListByQuery,
  getFollowStatsByQuery: followFunctions.getFollowStatsByQuery,
  getFollowByQuery: followFunctions.getFollowByQuery,
  updateFollowById: followFunctions.updateFollowById,
  updateFollowByIdList: followFunctions.updateFollowByIdList,
  updateFollowByQuery: followFunctions.updateFollowByQuery,
  deleteFollowById: followFunctions.deleteFollowById,
  deleteFollowByQuery: followFunctions.deleteFollowByQuery,
};
