const { DataTypes } = require("sequelize");
const { getEnumValue } = require("serviceCommon");
const { ElasticIndexer } = require("serviceCommon");
const updateElasticIndexMappings = require("./elastic-index");
const { hexaLogger } = require("common");

const Comment = require("./comment");
const Like = require("./like");
const Bookmark = require("./bookmark");
const ReadingHistory = require("./readingHistory");
const Follow = require("./follow");

Comment.prototype.getData = function () {
  const data = this.dataValues;

  data.parentComment = this.parentComment
    ? this.parentComment.getData()
    : undefined;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const moderationStatusOptions = ["pending", "approved", "blocked", "removed"];
  const dataTypemoderationStatusComment = typeof data.moderationStatus;
  const enumIndexmoderationStatusComment =
    dataTypemoderationStatusComment === "string"
      ? moderationStatusOptions.indexOf(data.moderationStatus)
      : data.moderationStatus;
  data.moderationStatus_idx = enumIndexmoderationStatusComment;
  data.moderationStatus =
    enumIndexmoderationStatusComment > -1
      ? moderationStatusOptions[enumIndexmoderationStatusComment]
      : undefined;

  data._owner = data.authorId ?? undefined;
  return data;
};

Comment.belongsTo(Comment, {
  as: "parentComment",
  foreignKey: "parentId",
  targetKey: "id",
  constraints: false,
});

Like.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  data._owner = data.userId ?? undefined;
  return data;
};

Bookmark.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  data._owner = data.userId ?? undefined;
  return data;
};

ReadingHistory.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  data._owner = data.userId ?? undefined;
  return data;
};

Follow.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const targetTypeOptions = ["author", "domain"];
  const dataTypetargetTypeFollow = typeof data.targetType;
  const enumIndextargetTypeFollow =
    dataTypetargetTypeFollow === "string"
      ? targetTypeOptions.indexOf(data.targetType)
      : data.targetType;
  data.targetType_idx = enumIndextargetTypeFollow;
  data.targetType =
    enumIndextargetTypeFollow > -1
      ? targetTypeOptions[enumIndextargetTypeFollow]
      : undefined;

  data._owner = data.userId ?? undefined;
  return data;
};

module.exports = {
  Comment,
  Like,
  Bookmark,
  ReadingHistory,
  Follow,
  updateElasticIndexMappings,
};
