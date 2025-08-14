const { GetBookmarkManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class GetBookmarkRestController extends EngagementRestController {
  constructor(req, res) {
    super("getBookmark", "getbookmark", req, res);
    this.dataName = "bookmark";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetBookmarkManager(this._req, "rest");
  }
}

const getBookmark = async (req, res, next) => {
  const getBookmarkRestController = new GetBookmarkRestController(req, res);
  try {
    await getBookmarkRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getBookmark;
