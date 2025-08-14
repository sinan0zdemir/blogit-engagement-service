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

class DbGetBookmarkCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, Bookmark);
    this.commandName = "dbGetBookmark";
    this.nullResult = false;
    this.objectName = "bookmark";
    this.serviceLabel = "blogit-engagement-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (Bookmark.getCqrsJoins) await Bookmark.getCqrsJoins(data);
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

const dbGetBookmark = (input) => {
  input.id = input.bookmarkId;
  const dbGetCommand = new DbGetBookmarkCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetBookmark;
