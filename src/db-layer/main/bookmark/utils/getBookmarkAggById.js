const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const { Comment, Like, Bookmark, ReadingHistory, Follow } = require("models");
const { Op } = require("sequelize");

const getBookmarkAggById = async (bookmarkId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const bookmark = Array.isArray(bookmarkId)
      ? await Bookmark.findAll({
          where: {
            id: { [Op.in]: bookmarkId },
            isActive: true,
          },
          include: includes,
        })
      : await Bookmark.findOne({
          where: {
            id: bookmarkId,
            isActive: true,
          },
          include: includes,
        });

    if (!bookmark) {
      return null;
    }

    const bookmarkData =
      Array.isArray(bookmarkId) && bookmarkId.length > 0
        ? bookmark.map((item) => item.getData())
        : bookmark.getData();
    await Bookmark.getCqrsJoins(bookmarkData);
    return bookmarkData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookmarkAggById",
      err,
    );
  }
};

module.exports = getBookmarkAggById;
