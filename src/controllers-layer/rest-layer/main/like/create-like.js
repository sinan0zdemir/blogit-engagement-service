const { CreateLikeManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class CreateLikeRestController extends EngagementRestController {
  constructor(req, res) {
    super("createLike", "createlike", req, res);
    this.dataName = "like";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateLikeManager(this._req, "rest");
  }
}

const createLike = async (req, res, next) => {
  const createLikeRestController = new CreateLikeRestController(req, res);
  try {
    await createLikeRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createLike;
