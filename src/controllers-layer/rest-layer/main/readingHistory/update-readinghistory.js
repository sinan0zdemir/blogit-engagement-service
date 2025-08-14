const { UpdateReadingHistoryManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class UpdateReadingHistoryRestController extends EngagementRestController {
  constructor(req, res) {
    super("updateReadingHistory", "updatereadinghistory", req, res);
    this.dataName = "readingHistory";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateReadingHistoryManager(this._req, "rest");
  }
}

const updateReadingHistory = async (req, res, next) => {
  const updateReadingHistoryRestController =
    new UpdateReadingHistoryRestController(req, res);
  try {
    await updateReadingHistoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateReadingHistory;
