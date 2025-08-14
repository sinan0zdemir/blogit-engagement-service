const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//A comment on an article, which may be a direct comment or a reply to another comment. Supports moderation, visibility, editing, and nesting.
const Comment = sequelize.define(
  "comment",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    articleId: {
      // ID of the article being commented on.
      type: DataTypes.UUID,
      allowNull: false,
    },
    authorId: {
      // ID of the user who posted the comment.
      type: DataTypes.UUID,
      allowNull: false,
    },
    parentId: {
      // If set, this is a reply to another comment (nested). Otherwise, a top-level comment.
      type: DataTypes.UUID,
      allowNull: true,
    },
    content: {
      // Contents of the comment (may include markdown or limited HTML).
      type: DataTypes.TEXT,
      allowNull: false,
    },
    isEdited: {
      // True if the comment was edited after creation.
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    isVisible: {
      // Whether the comment is visible to others (can be toggled for moderation).
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    },
    moderationStatus: {
      // Moderation state for the comment: 0=pending, 1=approved, 2=blocked, 3=removed.
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "pending",
    },
    isActive: {
      // isActive property will be set to false when deleted
      // so that the document will be archived
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: true,
    },
  },
  {
    indexes: [
      {
        unique: false,
        fields: ["articleId"],
      },
      {
        unique: false,
        fields: ["moderationStatus"],
      },
    ],
  },
);

module.exports = Comment;
