const { HttpServerError, BadRequestError } = require("common");

const { Bookmark } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getBookmarkListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const bookmark = await Bookmark.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!bookmark || bookmark.length === 0) return [];

    //      if (!bookmark || bookmark.length === 0) {
    //      throw new NotFoundError(
    //      `Bookmark with the specified criteria not found`
    //  );
    //}

    return bookmark.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookmarkListByQuery",
      err,
    );
  }
};

module.exports = getBookmarkListByQuery;
