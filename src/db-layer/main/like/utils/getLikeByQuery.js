const { HttpServerError, BadRequestError } = require("common");

const { Like } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getLikeByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const like = await Like.findOne({
      where: { ...query, isActive: true },
    });

    if (!like) return null;
    return like.getData();
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenRequestingLikeByQuery", err);
  }
};

module.exports = getLikeByQuery;
