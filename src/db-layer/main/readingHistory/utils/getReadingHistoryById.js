const { HttpServerError } = require("common");

let { ReadingHistory } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getReadingHistoryById = async (readingHistoryId) => {
  try {
    const readingHistory = Array.isArray(readingHistoryId)
      ? await ReadingHistory.findAll({
          where: {
            id: { [Op.in]: readingHistoryId },
            isActive: true,
          },
        })
      : await ReadingHistory.findOne({
          where: {
            id: readingHistoryId,
            isActive: true,
          },
        });

    if (!readingHistory) {
      return null;
    }
    return Array.isArray(readingHistoryId)
      ? readingHistory.map((item) => item.getData())
      : readingHistory.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingReadingHistoryById",
      err,
    );
  }
};

module.exports = getReadingHistoryById;
