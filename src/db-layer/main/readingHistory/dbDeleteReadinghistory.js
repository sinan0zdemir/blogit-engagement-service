const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { ReadingHistory } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  ReadingHistoryQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteReadinghistoryCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, ReadingHistory, instanceMode);
    this.commandName = "dbDeleteReadinghistory";
    this.nullResult = false;
    this.objectName = "readingHistory";
    this.serviceLabel = "blogit-engagement-service";
    this.dbEvent = "blogit-engagement-service-dbevent-readinghistory-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new ReadingHistoryQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "readingHistory",
      this.session,
      this.requestId,
    );
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteReadinghistory = async (input) => {
  input.id = input.readingHistoryId;
  const dbDeleteCommand = new DbDeleteReadinghistoryCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteReadinghistory;
