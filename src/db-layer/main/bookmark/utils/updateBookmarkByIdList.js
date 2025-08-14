const { HttpServerError } = require("common");

const { Bookmark } = require("models");
const { Op } = require("sequelize");

const updateBookmarkByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await Bookmark.update(dataClause, options);
    const bookmarkIdList = rows.map((item) => item.id);
    return bookmarkIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingBookmarkByIdList",
      err,
    );
  }
};

module.exports = updateBookmarkByIdList;
