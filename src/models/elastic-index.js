const { ElasticIndexer } = require("serviceCommon");
const { hexaLogger } = require("common");

const commentMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  articleId: { type: "keyword", index: true },
  authorId: { type: "keyword", index: true },
  parentId: { type: "keyword", index: true },
  content: { type: "text", index: false },
  isEdited: { type: "boolean", null_value: false },
  isVisible: { type: "boolean", null_value: false },
  moderationStatus: { type: "keyword", index: false },
  moderationStatus_: { type: "keyword" },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const likeMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  userId: { type: "keyword", index: true },
  articleId: { type: "keyword", index: true },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const bookmarkMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  userId: { type: "keyword", index: true },
  articleId: { type: "keyword", index: true },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const readingHistoryMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  userId: { type: "keyword", index: true },
  articleId: { type: "keyword", index: true },
  lastReadAt: { type: "date", index: false },
  readingSeconds: { type: "integer", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const followMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  userId: { type: "keyword", index: true },
  targetId: { type: "keyword", index: true },
  targetType: { type: "keyword", index: true },
  targetType_: { type: "keyword" },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};

const updateElasticIndexMappings = async () => {
  try {
    ElasticIndexer.addMapping("comment", commentMapping);
    await new ElasticIndexer("comment").updateMapping(commentMapping);
    ElasticIndexer.addMapping("like", likeMapping);
    await new ElasticIndexer("like").updateMapping(likeMapping);
    ElasticIndexer.addMapping("bookmark", bookmarkMapping);
    await new ElasticIndexer("bookmark").updateMapping(bookmarkMapping);
    ElasticIndexer.addMapping("readingHistory", readingHistoryMapping);
    await new ElasticIndexer("readingHistory").updateMapping(
      readingHistoryMapping,
    );
    ElasticIndexer.addMapping("follow", followMapping);
    await new ElasticIndexer("follow").updateMapping(followMapping);
  } catch (err) {
    hexaLogger.insertError(
      "UpdateElasticIndexMappingsError",
      { function: "updateElasticIndexMappings" },
      "elastic-index.js->updateElasticIndexMappings",
      err,
    );
  }
};

module.exports = updateElasticIndexMappings;
