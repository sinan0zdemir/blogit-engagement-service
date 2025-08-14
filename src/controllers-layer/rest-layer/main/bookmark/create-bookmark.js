const { CreateBookmarkManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class CreateBookmarkRestController extends EngagementRestController {
  constructor(req, res) {
    super("createBookmark", "createbookmark", req, res);
    this.dataName = "bookmark";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateBookmarkManager(this._req, "rest");
  }
}

const createBookmark = async (req, res, next) => {
  const createBookmarkRestController = new CreateBookmarkRestController(
    req,
    res,
  );
  try {
    await createBookmarkRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createBookmark;
