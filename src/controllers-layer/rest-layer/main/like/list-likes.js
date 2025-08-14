const { ListLikesManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class ListLikesRestController extends EngagementRestController {
  constructor(req, res) {
    super("listLikes", "listlikes", req, res);
    this.dataName = "likes";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListLikesManager(this._req, "rest");
  }
}

const listLikes = async (req, res, next) => {
  const listLikesRestController = new ListLikesRestController(req, res);
  try {
    await listLikesRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listLikes;
