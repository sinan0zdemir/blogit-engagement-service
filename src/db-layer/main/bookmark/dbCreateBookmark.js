const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Bookmark } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { DBCreateSequelizeCommand } = require("dbCommand");

const { BookmarkQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getBookmarkById = require("./utils/getBookmarkById");

class DbCreateBookmarkCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateBookmark";
    this.objectName = "bookmark";
    this.serviceLabel = "blogit-engagement-service";
    this.dbEvent = "blogit-engagement-service-dbevent-bookmark-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new BookmarkQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "bookmark",
      this.session,
      this.requestId,
    );
    const dbData = await getBookmarkById(this.dbData.id);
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

    let bookmark = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        userId: this.dataClause.userId,
        articleId: this.dataClause.articleId,
      };

      bookmark = bookmark || (await Bookmark.findOne({ where: whereClause }));

      if (bookmark) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "userId-articleId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        bookmark = bookmark || (await Bookmark.findByPk(this.dataClause.id));
        if (bookmark) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await bookmark.update(this.dataClause);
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
        "Error in checking unique index when creating Bookmark",
        eDetail,
      );
    }

    if (!updated && !exists) {
      bookmark = await Bookmark.create(this.dataClause);
    }

    this.dbData = bookmark.getData();
    this.input.bookmark = this.dbData;
    await this.create_childs();
  }
}

const dbCreateBookmark = async (input) => {
  const dbCreateCommand = new DbCreateBookmarkCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateBookmark;
