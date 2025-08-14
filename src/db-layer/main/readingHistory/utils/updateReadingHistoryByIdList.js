const { HttpServerError } = require("common");

const { ReadingHistory } = require("models");
const { Op } = require("sequelize");

const updateReadingHistoryByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await ReadingHistory.update(dataClause, options);
    const readingHistoryIdList = rows.map((item) => item.id);
    return readingHistoryIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingReadingHistoryByIdList",
      err,
    );
  }
};

module.exports = updateReadingHistoryByIdList;
