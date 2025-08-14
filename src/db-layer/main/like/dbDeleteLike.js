const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Like } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { LikeQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteLikeCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, Like, instanceMode);
    this.commandName = "dbDeleteLike";
    this.nullResult = false;
    this.objectName = "like";
    this.serviceLabel = "blogit-engagement-service";
    this.dbEvent = "blogit-engagement-service-dbevent-like-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new LikeQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "like",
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

const dbDeleteLike = async (input) => {
  input.id = input.likeId;
  const dbDeleteCommand = new DbDeleteLikeCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteLike;
