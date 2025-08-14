const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { ReadingHistory } = require("models");
const { Op } = require("sequelize");

const getIdListOfReadingHistoryByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const readingHistoryProperties = [
      "id",
      "userId",
      "articleId",
      "lastReadAt",
      "readingSeconds",
    ];

    isValidField = readingHistoryProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof ReadingHistory[fieldName];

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

    let readingHistoryIdList = await ReadingHistory.findAll(options);

    if (!readingHistoryIdList || readingHistoryIdList.length === 0) {
      throw new NotFoundError(
        `ReadingHistory with the specified criteria not found`,
      );
    }

    readingHistoryIdList = readingHistoryIdList.map((item) => item.id);
    return readingHistoryIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingReadingHistoryIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfReadingHistoryByField;
