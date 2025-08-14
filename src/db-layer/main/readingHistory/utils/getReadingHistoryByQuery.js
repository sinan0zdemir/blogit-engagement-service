const { HttpServerError, BadRequestError } = require("common");

const { ReadingHistory } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getReadingHistoryByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const readingHistory = await ReadingHistory.findOne({
      where: { ...query, isActive: true },
    });

    if (!readingHistory) return null;
    return readingHistory.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingReadingHistoryByQuery",
      err,
    );
  }
};

module.exports = getReadingHistoryByQuery;
