const { DeleteLikeManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class DeleteLikeRestController extends EngagementRestController {
  constructor(req, res) {
    super("deleteLike", "deletelike", req, res);
    this.dataName = "like";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteLikeManager(this._req, "rest");
  }
}

const deleteLike = async (req, res, next) => {
  const deleteLikeRestController = new DeleteLikeRestController(req, res);
  try {
    await deleteLikeRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteLike;
