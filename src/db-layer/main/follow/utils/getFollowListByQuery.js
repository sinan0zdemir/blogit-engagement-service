const { HttpServerError, BadRequestError } = require("common");

const { Follow } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getFollowListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const follow = await Follow.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!follow || follow.length === 0) return [];

    //      if (!follow || follow.length === 0) {
    //      throw new NotFoundError(
    //      `Follow with the specified criteria not found`
    //  );
    //}

    return follow.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingFollowListByQuery",
      err,
    );
  }
};

module.exports = getFollowListByQuery;
