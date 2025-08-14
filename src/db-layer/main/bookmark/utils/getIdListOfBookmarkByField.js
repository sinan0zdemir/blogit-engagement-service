const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { Bookmark } = require("models");
const { Op } = require("sequelize");

const getIdListOfBookmarkByField = async (fieldName, fieldValue, isArray) => {
  try {
    let isValidField = false;

    const bookmarkProperties = ["id", "userId", "articleId"];

    isValidField = bookmarkProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof Bookmark[fieldName];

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

    let bookmarkIdList = await Bookmark.findAll(options);

    if (!bookmarkIdList || bookmarkIdList.length === 0) {
      throw new NotFoundError(`Bookmark with the specified criteria not found`);
    }

    bookmarkIdList = bookmarkIdList.map((item) => item.id);
    return bookmarkIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingBookmarkIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfBookmarkByField;
