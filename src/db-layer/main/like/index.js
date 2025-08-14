const utils = require("./utils");

module.exports = {
  dbGetLike: require("./dbGetLike"),
  dbCreateLike: require("./dbCreateLike"),
  dbDeleteLike: require("./dbDeleteLike"),
  dbListLikes: require("./dbListLikes"),
  createLike: utils.createLike,
  getIdListOfLikeByField: utils.getIdListOfLikeByField,
  getLikeById: utils.getLikeById,
  getLikeAggById: utils.getLikeAggById,
  getLikeListByQuery: utils.getLikeListByQuery,
  getLikeStatsByQuery: utils.getLikeStatsByQuery,
  getLikeByQuery: utils.getLikeByQuery,
  updateLikeById: utils.updateLikeById,
  updateLikeByIdList: utils.updateLikeByIdList,
  updateLikeByQuery: utils.updateLikeByQuery,
  deleteLikeById: utils.deleteLikeById,
  deleteLikeByQuery: utils.deleteLikeByQuery,
};
