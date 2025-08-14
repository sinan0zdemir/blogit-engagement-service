const { CreateFollowManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class CreateFollowRestController extends EngagementRestController {
  constructor(req, res) {
    super("createFollow", "createfollow", req, res);
    this.dataName = "follow";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateFollowManager(this._req, "rest");
  }
}

const createFollow = async (req, res, next) => {
  const createFollowRestController = new CreateFollowRestController(req, res);
  try {
    await createFollowRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createFollow;
