const { HttpServerError, BadRequestError } = require("common");

const { Like } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getLikeListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const like = await Like.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!like || like.length === 0) return [];

    //      if (!like || like.length === 0) {
    //      throw new NotFoundError(
    //      `Like with the specified criteria not found`
    //  );
    //}

    return like.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingLikeListByQuery",
      err,
    );
  }
};

module.exports = getLikeListByQuery;
