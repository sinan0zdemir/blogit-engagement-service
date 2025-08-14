const { HttpServerError, BadRequestError } = require("common");

const { ReadingHistory } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getReadingHistoryListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const readingHistory = await ReadingHistory.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!readingHistory || readingHistory.length === 0) return [];

    //      if (!readingHistory || readingHistory.length === 0) {
    //      throw new NotFoundError(
    //      `ReadingHistory with the specified criteria not found`
    //  );
    //}

    return readingHistory.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingReadingHistoryListByQuery",
      err,
    );
  }
};

module.exports = getReadingHistoryListByQuery;
