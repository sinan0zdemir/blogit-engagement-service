const { DeleteBookmarkManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class DeleteBookmarkRestController extends EngagementRestController {
  constructor(req, res) {
    super("deleteBookmark", "deletebookmark", req, res);
    this.dataName = "bookmark";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteBookmarkManager(this._req, "rest");
  }
}

const deleteBookmark = async (req, res, next) => {
  const deleteBookmarkRestController = new DeleteBookmarkRestController(
    req,
    res,
  );
  try {
    await deleteBookmarkRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteBookmark;
