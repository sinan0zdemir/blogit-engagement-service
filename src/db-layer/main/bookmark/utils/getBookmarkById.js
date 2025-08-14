const { HttpServerError } = require("common");

let { Bookmark } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getBookmarkById = async (bookmarkId) => {
  try {
    const bookmark = Array.isArray(bookmarkId)
      ? await Bookmark.findAll({
          where: {
            id: { [Op.in]: bookmarkId },
            isActive: true,
          },
        })
      : await Bookmark.findOne({
          where: {
            id: bookmarkId,
            isActive: true,
          },
        });

    if (!bookmark) {
      return null;
    }
    return Array.isArray(bookmarkId)
      ? bookmark.map((item) => item.getData())
      : bookmark.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError("errMsg_dbErrorWhenRequestingBookmarkById", err);
  }
};

module.exports = getBookmarkById;
