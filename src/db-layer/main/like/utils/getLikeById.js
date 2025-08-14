const { HttpServerError } = require("common");

let { Like } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getLikeById = async (likeId) => {
  try {
    const like = Array.isArray(likeId)
      ? await Like.findAll({
          where: {
            id: { [Op.in]: likeId },
            isActive: true,
          },
        })
      : await Like.findOne({
          where: {
            id: likeId,
            isActive: true,
          },
        });

    if (!like) {
      return null;
    }
    return Array.isArray(likeId)
      ? like.map((item) => item.getData())
      : like.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError("errMsg_dbErrorWhenRequestingLikeById", err);
  }
};

module.exports = getLikeById;
