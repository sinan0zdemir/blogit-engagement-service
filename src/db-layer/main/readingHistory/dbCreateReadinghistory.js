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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  ReadingHistoryQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getReadingHistoryById = require("./utils/getReadingHistoryById");

class DbCreateReadinghistoryCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateReadinghistory";
    this.objectName = "readingHistory";
    this.serviceLabel = "blogit-engagement-service";
    this.dbEvent = "blogit-engagement-service-dbevent-readinghistory-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let readingHistory = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        userId: this.dataClause.userId,
        articleId: this.dataClause.articleId,
      };

      readingHistory =
        readingHistory ||
        (await ReadingHistory.findOne({ where: whereClause }));

      if (readingHistory) {
        delete this.dataClause.id;
        this.dataClause.isActive = true;
        if (!updated) await readingHistory.update(this.dataClause);
        updated = true;
      }

      if (!updated && this.dataClause.id && !exists) {
        readingHistory =
          readingHistory || (await ReadingHistory.findByPk(this.dataClause.id));
        if (readingHistory) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await readingHistory.update(this.dataClause);
          updated = true;
        }
      }
    } catch (error) {
      const eDetail = {
        whereClause: this.normalizeSequalizeOps(whereClause),
        dataClause: this.dataClause,
        errorStack: error.stack,
        checkoutResult: this.input.checkoutResult,
      };
      throw new HttpServerError(
        "Error in checking unique index when creating ReadingHistory",
        eDetail,
      );
    }

    if (!updated && !exists) {
      readingHistory = await ReadingHistory.create(this.dataClause);
    }

    this.dbData = readingHistory.getData();
    this.input.readingHistory = this.dbData;
    await this.create_childs();
  }
}

const dbCreateReadinghistory = async (input) => {
  const dbCreateCommand = new DbCreateReadinghistoryCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateReadinghistory;
