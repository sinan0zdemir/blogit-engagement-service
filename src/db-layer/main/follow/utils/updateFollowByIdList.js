const { HttpServerError } = require("common");

const { Follow } = require("models");
const { Op } = require("sequelize");

const updateFollowByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await Follow.update(dataClause, options);
    const followIdList = rows.map((item) => item.id);
    return followIdList;
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenUpdatingFollowByIdList", err);
  }
};

module.exports = updateFollowByIdList;
