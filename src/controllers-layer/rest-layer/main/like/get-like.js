const { GetLikeManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class GetLikeRestController extends EngagementRestController {
  constructor(req, res) {
    super("getLike", "getlike", req, res);
    this.dataName = "like";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetLikeManager(this._req, "rest");
  }
}

const getLike = async (req, res, next) => {
  const getLikeRestController = new GetLikeRestController(req, res);
  try {
    await getLikeRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getLike;
