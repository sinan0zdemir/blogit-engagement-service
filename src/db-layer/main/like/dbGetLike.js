const { sequelize } = require("common");
const { Op } = require("sequelize");
const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { hexaLogger } = require("common");

const { Comment, Like, Bookmark, ReadingHistory, Follow } = require("models");

const { DBGetSequelizeCommand } = require("dbCommand");

class DbGetLikeCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, Like);
    this.commandName = "dbGetLike";
    this.nullResult = false;
    this.objectName = "like";
    this.serviceLabel = "blogit-engagement-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (Like.getCqrsJoins) await Like.getCqrsJoins(data);
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async checkEntityOwnership(entity) {
    return true;
  }

  async transposeResult() {
    // transpose dbData
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbGetLike = (input) => {
  input.id = input.likeId;
  const dbGetCommand = new DbGetLikeCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetLike;
