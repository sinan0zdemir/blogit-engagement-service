const { ListBookmarksManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class ListBookmarksRestController extends EngagementRestController {
  constructor(req, res) {
    super("listBookmarks", "listbookmarks", req, res);
    this.dataName = "bookmarks";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListBookmarksManager(this._req, "rest");
  }
}

const listBookmarks = async (req, res, next) => {
  const listBookmarksRestController = new ListBookmarksRestController(req, res);
  try {
    await listBookmarksRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listBookmarks;
