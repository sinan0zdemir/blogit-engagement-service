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

const { DBCreateSequelizeCommand } = require("dbCommand");

const { FollowQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getFollowById = require("./utils/getFollowById");

class DbCreateFollowCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateFollow";
    this.objectName = "follow";
    this.serviceLabel = "blogit-engagement-service";
    this.dbEvent = "blogit-engagement-service-dbevent-follow-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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
    const dbData = await getFollowById(this.dbData.id);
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

    let follow = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        userId: this.dataClause.userId,
        targetId: this.dataClause.targetId,
        targetType: this.dataClause.targetType,
      };

      follow = follow || (await Follow.findOne({ where: whereClause }));

      if (follow) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" +
            "userId-targetId-targetType",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        follow = follow || (await Follow.findByPk(this.dataClause.id));
        if (follow) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await follow.update(this.dataClause);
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
        "Error in checking unique index when creating Follow",
        eDetail,
      );
    }

    if (!updated && !exists) {
      follow = await Follow.create(this.dataClause);
    }

    this.dbData = follow.getData();
    this.input.follow = this.dbData;
    await this.create_childs();
  }
}

const dbCreateFollow = async (input) => {
  const dbCreateCommand = new DbCreateFollowCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateFollow;
