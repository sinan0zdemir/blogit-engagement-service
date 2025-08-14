const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const { Comment, Like, Bookmark, ReadingHistory, Follow } = require("models");
const { Op } = require("sequelize");

const getFollowAggById = async (followId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const follow = Array.isArray(followId)
      ? await Follow.findAll({
          where: {
            id: { [Op.in]: followId },
            isActive: true,
          },
          include: includes,
        })
      : await Follow.findOne({
          where: {
            id: followId,
            isActive: true,
          },
          include: includes,
        });

    if (!follow) {
      return null;
    }

    const followData =
      Array.isArray(followId) && followId.length > 0
        ? follow.map((item) => item.getData())
        : follow.getData();
    await Follow.getCqrsJoins(followData);
    return followData;
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenRequestingFollowAggById", err);
  }
};

module.exports = getFollowAggById;
