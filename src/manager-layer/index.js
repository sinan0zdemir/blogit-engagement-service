module.exports = {
  EngagementServiceManager: require("./service-manager/EngagementServiceManager"),
  // main Database Crud Object Routes Manager Layer Classes
  // Comment Db Object
  GetCommentManager: require("./main/comment/get-comment"),
  CreateCommentManager: require("./main/comment/create-comment"),
  UpdateCommentManager: require("./main/comment/update-comment"),
  DeleteCommentManager: require("./main/comment/delete-comment"),
  ListCommentsManager: require("./main/comment/list-comments"),
  // Like Db Object
  GetLikeManager: require("./main/like/get-like"),
  CreateLikeManager: require("./main/like/create-like"),
  DeleteLikeManager: require("./main/like/delete-like"),
  ListLikesManager: require("./main/like/list-likes"),
  // Bookmark Db Object
  GetBookmarkManager: require("./main/bookmark/get-bookmark"),
  CreateBookmarkManager: require("./main/bookmark/create-bookmark"),
  DeleteBookmarkManager: require("./main/bookmark/delete-bookmark"),
  ListBookmarksManager: require("./main/bookmark/list-bookmarks"),
  // ReadingHistory Db Object
  GetReadingHistoryManager: require("./main/readingHistory/get-readinghistory"),
  CreateReadingHistoryManager: require("./main/readingHistory/create-readinghistory"),
  UpdateReadingHistoryManager: require("./main/readingHistory/update-readinghistory"),
  DeleteReadingHistoryManager: require("./main/readingHistory/delete-readinghistory"),
  ListReadingHistoryManager: require("./main/readingHistory/list-readinghistory"),
  // Follow Db Object
  GetFollowManager: require("./main/follow/get-follow"),
  CreateFollowManager: require("./main/follow/create-follow"),
  DeleteFollowManager: require("./main/follow/delete-follow"),
  ListFollowsManager: require("./main/follow/list-follows"),
};
