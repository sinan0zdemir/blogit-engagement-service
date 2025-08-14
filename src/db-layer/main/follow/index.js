const utils = require("./utils");

module.exports = {
  dbGetFollow: require("./dbGetFollow"),
  dbCreateFollow: require("./dbCreateFollow"),
  dbDeleteFollow: require("./dbDeleteFollow"),
  dbListFollows: require("./dbListFollows"),
  createFollow: utils.createFollow,
  getIdListOfFollowByField: utils.getIdListOfFollowByField,
  getFollowById: utils.getFollowById,
  getFollowAggById: utils.getFollowAggById,
  getFollowListByQuery: utils.getFollowListByQuery,
  getFollowStatsByQuery: utils.getFollowStatsByQuery,
  getFollowByQuery: utils.getFollowByQuery,
  updateFollowById: utils.updateFollowById,
  updateFollowByIdList: utils.updateFollowByIdList,
  updateFollowByQuery: utils.updateFollowByQuery,
  deleteFollowById: utils.deleteFollowById,
  deleteFollowByQuery: utils.deleteFollowByQuery,
};
