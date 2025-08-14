const { ListReadingHistoryManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class ListReadingHistoryRestController extends EngagementRestController {
  constructor(req, res) {
    super("listReadingHistory", "listreadinghistory", req, res);
    this.dataName = "readingHistories";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListReadingHistoryManager(this._req, "rest");
  }
}

const listReadingHistory = async (req, res, next) => {
  const listReadingHistoryRestController = new ListReadingHistoryRestController(
    req,
    res,
  );
  try {
    await listReadingHistoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listReadingHistory;
