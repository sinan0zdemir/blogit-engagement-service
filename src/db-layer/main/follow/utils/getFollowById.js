const { HttpServerError } = require("common");

let { Follow } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getFollowById = async (followId) => {
  try {
    const follow = Array.isArray(followId)
      ? await Follow.findAll({
          where: {
            id: { [Op.in]: followId },
            isActive: true,
          },
        })
      : await Follow.findOne({
          where: {
            id: followId,
            isActive: true,
          },
        });

    if (!follow) {
      return null;
    }
    return Array.isArray(followId)
      ? follow.map((item) => item.getData())
      : follow.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError("errMsg_dbErrorWhenRequestingFollowById", err);
  }
};

module.exports = getFollowById;
