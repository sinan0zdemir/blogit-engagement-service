const { DeleteReadingHistoryManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class DeleteReadingHistoryRestController extends EngagementRestController {
  constructor(req, res) {
    super("deleteReadingHistory", "deletereadinghistory", req, res);
    this.dataName = "readingHistory";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteReadingHistoryManager(this._req, "rest");
  }
}

const deleteReadingHistory = async (req, res, next) => {
  const deleteReadingHistoryRestController =
    new DeleteReadingHistoryRestController(req, res);
  try {
    await deleteReadingHistoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteReadingHistory;
