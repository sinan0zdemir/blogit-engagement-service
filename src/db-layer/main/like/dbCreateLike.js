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

const { DBCreateSequelizeCommand } = require("dbCommand");

const { LikeQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getLikeById = require("./utils/getLikeById");

class DbCreateLikeCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateLike";
    this.objectName = "like";
    this.serviceLabel = "blogit-engagement-service";
    this.dbEvent = "blogit-engagement-service-dbevent-like-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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
    const dbData = await getLikeById(this.dbData.id);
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

    let like = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        userId: this.dataClause.userId,
        articleId: this.dataClause.articleId,
      };

      like = like || (await Like.findOne({ where: whereClause }));

      if (like) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "userId-articleId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        like = like || (await Like.findByPk(this.dataClause.id));
        if (like) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await like.update(this.dataClause);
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
        "Error in checking unique index when creating Like",
        eDetail,
      );
    }

    if (!updated && !exists) {
      like = await Like.create(this.dataClause);
    }

    this.dbData = like.getData();
    this.input.like = this.dbData;
    await this.create_childs();
  }
}

const dbCreateLike = async (input) => {
  const dbCreateCommand = new DbCreateLikeCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateLike;
