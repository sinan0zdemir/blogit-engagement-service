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

class DbGetReadinghistoryCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, ReadingHistory);
    this.commandName = "dbGetReadinghistory";
    this.nullResult = false;
    this.objectName = "readingHistory";
    this.serviceLabel = "blogit-engagement-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (ReadingHistory.getCqrsJoins) await ReadingHistory.getCqrsJoins(data);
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

const dbGetReadinghistory = (input) => {
  input.id = input.readingHistoryId;
  const dbGetCommand = new DbGetReadinghistoryCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetReadinghistory;
