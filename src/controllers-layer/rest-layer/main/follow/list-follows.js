const { ListFollowsManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class ListFollowsRestController extends EngagementRestController {
  constructor(req, res) {
    super("listFollows", "listfollows", req, res);
    this.dataName = "follows";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListFollowsManager(this._req, "rest");
  }
}

const listFollows = async (req, res, next) => {
  const listFollowsRestController = new ListFollowsRestController(req, res);
  try {
    await listFollowsRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listFollows;
