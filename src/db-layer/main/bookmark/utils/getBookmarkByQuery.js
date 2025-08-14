const { HttpServerError, BadRequestError } = require("common");

const { Bookmark } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getBookmarkByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const bookmark = await Bookmark.findOne({
      where: { ...query, isActive: true },
    });

    if (!bookmark) return null;
    return bookmark.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookmarkByQuery",
      err,
    );
  }
};

module.exports = getBookmarkByQuery;
