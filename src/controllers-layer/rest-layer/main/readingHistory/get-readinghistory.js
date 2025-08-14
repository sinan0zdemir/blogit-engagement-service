const { GetReadingHistoryManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class GetReadingHistoryRestController extends EngagementRestController {
  constructor(req, res) {
    super("getReadingHistory", "getreadinghistory", req, res);
    this.dataName = "readingHistory";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetReadingHistoryManager(this._req, "rest");
  }
}

const getReadingHistory = async (req, res, next) => {
  const getReadingHistoryRestController = new GetReadingHistoryRestController(
    req,
    res,
  );
  try {
    await getReadingHistoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getReadingHistory;
