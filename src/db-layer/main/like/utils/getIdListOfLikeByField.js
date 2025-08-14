const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { Like } = require("models");
const { Op } = require("sequelize");

const getIdListOfLikeByField = async (fieldName, fieldValue, isArray) => {
  try {
    let isValidField = false;

    const likeProperties = ["id", "userId", "articleId"];

    isValidField = likeProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof Like[fieldName];

    if (typeof fieldValue !== expectedType) {
      throw new BadRequestError(
        `Invalid field value type for ${fieldName}. Expected ${expectedType}.`,
      );
    }

    const options = {
      where: isArray
        ? { [fieldName]: { [Op.contains]: [fieldValue] }, isActive: true }
        : { [fieldName]: fieldValue, isActive: true },
      attributes: ["id"],
    };

    let likeIdList = await Like.findAll(options);

    if (!likeIdList || likeIdList.length === 0) {
      throw new NotFoundError(`Like with the specified criteria not found`);
    }

    likeIdList = likeIdList.map((item) => item.id);
    return likeIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingLikeIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfLikeByField;
