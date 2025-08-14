const { DeleteFollowManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class DeleteFollowRestController extends EngagementRestController {
  constructor(req, res) {
    super("deleteFollow", "deletefollow", req, res);
    this.dataName = "follow";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteFollowManager(this._req, "rest");
  }
}

const deleteFollow = async (req, res, next) => {
  const deleteFollowRestController = new DeleteFollowRestController(req, res);
  try {
    await deleteFollowRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteFollow;
