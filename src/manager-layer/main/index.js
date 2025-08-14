module.exports = {
  // main Database Crud Object Routes Manager Layer Classes
  // Comment Db Object
  GetCommentManager: require("./comment/get-comment"),
  CreateCommentManager: require("./comment/create-comment"),
  UpdateCommentManager: require("./comment/update-comment"),
  DeleteCommentManager: require("./comment/delete-comment"),
  ListCommentsManager: require("./comment/list-comments"),
  // Like Db Object
  GetLikeManager: require("./like/get-like"),
  CreateLikeManager: require("./like/create-like"),
  DeleteLikeManager: require("./like/delete-like"),
  ListLikesManager: require("./like/list-likes"),
  // Bookmark Db Object
  GetBookmarkManager: require("./bookmark/get-bookmark"),
  CreateBookmarkManager: require("./bookmark/create-bookmark"),
  DeleteBookmarkManager: require("./bookmark/delete-bookmark"),
  ListBookmarksManager: require("./bookmark/list-bookmarks"),
  // ReadingHistory Db Object
  GetReadingHistoryManager: require("./readingHistory/get-readinghistory"),
  CreateReadingHistoryManager: require("./readingHistory/create-readinghistory"),
  UpdateReadingHistoryManager: require("./readingHistory/update-readinghistory"),
  DeleteReadingHistoryManager: require("./readingHistory/delete-readinghistory"),
  ListReadingHistoryManager: require("./readingHistory/list-readinghistory"),
  // Follow Db Object
  GetFollowManager: require("./follow/get-follow"),
  CreateFollowManager: require("./follow/create-follow"),
  DeleteFollowManager: require("./follow/delete-follow"),
  ListFollowsManager: require("./follow/list-follows"),
};
