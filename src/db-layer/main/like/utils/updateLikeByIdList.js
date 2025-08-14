const { HttpServerError } = require("common");

const { Like } = require("models");
const { Op } = require("sequelize");

const updateLikeByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await Like.update(dataClause, options);
    const likeIdList = rows.map((item) => item.id);
    return likeIdList;
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenUpdatingLikeByIdList", err);
  }
};

module.exports = updateLikeByIdList;
