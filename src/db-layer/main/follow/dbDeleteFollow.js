const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Follow } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { FollowQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteFollowCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, Follow, instanceMode);
    this.commandName = "dbDeleteFollow";
    this.nullResult = false;
    this.objectName = "follow";
    this.serviceLabel = "blogit-engagement-service";
    this.dbEvent = "blogit-engagement-service-dbevent-follow-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new FollowQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "follow",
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

const dbDeleteFollow = async (input) => {
  input.id = input.followId;
  const dbDeleteCommand = new DbDeleteFollowCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteFollow;
