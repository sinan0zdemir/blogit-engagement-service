const { HttpServerError, BadRequestError } = require("common");

const { Follow } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getFollowByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const follow = await Follow.findOne({
      where: { ...query, isActive: true },
    });

    if (!follow) return null;
    return follow.getData();
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenRequestingFollowByQuery", err);
  }
};

module.exports = getFollowByQuery;
