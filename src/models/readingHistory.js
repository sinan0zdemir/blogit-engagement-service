const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Tracks per-user reading activity on articles, including last read time and reading duration, for personalization and analytics.
const ReadingHistory = sequelize.define(
  "readingHistory",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    userId: {
      // User who read the article.
      type: DataTypes.UUID,
      allowNull: false,
    },
    articleId: {
      // ID of the article read by the user.
      type: DataTypes.UUID,
      allowNull: false,
    },
    lastReadAt: {
      // Date/time this user last read this article.
      type: DataTypes.DATE,
      allowNull: false,
    },
    readingSeconds: {
      // Total seconds spent reading the article.
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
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

module.exports = ReadingHistory;
