const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const { Comment, Like, Bookmark, ReadingHistory, Follow } = require("models");
const { Op } = require("sequelize");

const getLikeAggById = async (likeId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const like = Array.isArray(likeId)
      ? await Like.findAll({
          where: {
            id: { [Op.in]: likeId },
            isActive: true,
          },
          include: includes,
        })
      : await Like.findOne({
          where: {
            id: likeId,
            isActive: true,
          },
          include: includes,
        });

    if (!like) {
      return null;
    }

    const likeData =
      Array.isArray(likeId) && likeId.length > 0
        ? like.map((item) => item.getData())
        : like.getData();
    await Like.getCqrsJoins(likeData);
    return likeData;
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenRequestingLikeAggById", err);
  }
};

module.exports = getLikeAggById;
