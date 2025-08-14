const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//A user&#39;s bookmark of an article for quick access and persistent personal library. Only one per user-article pair.
const Bookmark = sequelize.define(
  "bookmark",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    userId: {
      // User who bookmarked the article.
      type: DataTypes.UUID,
      allowNull: false,
    },
    articleId: {
      // ID of the bookmarked article.
      type: DataTypes.UUID,
      allowNull: false,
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
        fields: ["userId"],
      },
      {
        unique: false,
        fields: ["articleId"],
      },

      {
        unique: true,
        fields: ["userId", "articleId"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = Bookmark;
