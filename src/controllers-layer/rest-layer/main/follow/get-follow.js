const { GetFollowManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class GetFollowRestController extends EngagementRestController {
  constructor(req, res) {
    super("getFollow", "getfollow", req, res);
    this.dataName = "follow";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetFollowManager(this._req, "rest");
  }
}

const getFollow = async (req, res, next) => {
  const getFollowRestController = new GetFollowRestController(req, res);
  try {
    await getFollowRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getFollow;
