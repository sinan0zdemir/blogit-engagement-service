const { CreateReadingHistoryManager } = require("managers");

const EngagementRestController = require("../../EngagementServiceRestController");

class CreateReadingHistoryRestController extends EngagementRestController {
  constructor(req, res) {
    super("createReadingHistory", "createreadinghistory", req, res);
    this.dataName = "readingHistory";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateReadingHistoryManager(this._req, "rest");
  }
}

const createReadingHistory = async (req, res, next) => {
  const createReadingHistoryRestController =
    new CreateReadingHistoryRestController(req, res);
  try {
    await createReadingHistoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createReadingHistory;
