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

class DbGetFollowCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, Follow);
    this.commandName = "dbGetFollow";
    this.nullResult = false;
    this.objectName = "follow";
    this.serviceLabel = "blogit-engagement-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (Follow.getCqrsJoins) await Follow.getCqrsJoins(data);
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

const dbGetFollow = (input) => {
  input.id = input.followId;
  const dbGetCommand = new DbGetFollowCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetFollow;
