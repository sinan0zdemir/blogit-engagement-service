const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Comment, Like, Bookmark, ReadingHistory, Follow } = require("models");
const { Op } = require("sequelize");
const { sequelize } = require("common");

const { DBUpdateSequelizeCommand } = require("dbCommand");

const {
  ReadingHistoryQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getReadingHistoryById = require("./utils/getReadingHistoryById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateReadinghistoryCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, ReadingHistory, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateReadinghistory";
    this.nullResult = false;
    this.objectName = "readingHistory";
    this.serviceLabel = "blogit-engagement-service";
    this.joinedCriteria = false;
    this.dbEvent = "blogit-engagement-service-dbevent-readinghistory-updated";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async transposeResult() {
    // transpose dbData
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
    const dbData = await getReadingHistoryById(this.dbData.id);
    await elasticIndexer.indexData(dbData);
  }

  // ask about this should i rename the whereClause to dataClause???

  async setCalculatedFieldsAfterInstance(data) {
    const input = this.input;
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbUpdateReadinghistory = async (input) => {
  input.id = input.readingHistoryId;
  const dbUpdateCommand = new DbUpdateReadinghistoryCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateReadinghistory;
