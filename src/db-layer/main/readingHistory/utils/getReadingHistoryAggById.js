const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const { Comment, Like, Bookmark, ReadingHistory, Follow } = require("models");
const { Op } = require("sequelize");

const getReadingHistoryAggById = async (readingHistoryId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const readingHistory = Array.isArray(readingHistoryId)
      ? await ReadingHistory.findAll({
          where: {
            id: { [Op.in]: readingHistoryId },
            isActive: true,
          },
          include: includes,
        })
      : await ReadingHistory.findOne({
          where: {
            id: readingHistoryId,
            isActive: true,
          },
          include: includes,
        });

    if (!readingHistory) {
      return null;
    }

    const readingHistoryData =
      Array.isArray(readingHistoryId) && readingHistoryId.length > 0
        ? readingHistory.map((item) => item.getData())
        : readingHistory.getData();
    await ReadingHistory.getCqrsJoins(readingHistoryData);
    return readingHistoryData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingReadingHistoryAggById",
      err,
    );
  }
};

module.exports = getReadingHistoryAggById;
