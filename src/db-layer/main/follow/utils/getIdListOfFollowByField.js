const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { Follow } = require("models");
const { Op } = require("sequelize");

const getIdListOfFollowByField = async (fieldName, fieldValue, isArray) => {
  try {
    let isValidField = false;

    const followProperties = ["id", "userId", "targetId", "targetType"];

    isValidField = followProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof Follow[fieldName];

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

    let followIdList = await Follow.findAll(options);

    if (!followIdList || followIdList.length === 0) {
      throw new NotFoundError(`Follow with the specified criteria not found`);
    }

    followIdList = followIdList.map((item) => item.id);
    return followIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingFollowIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfFollowByField;
