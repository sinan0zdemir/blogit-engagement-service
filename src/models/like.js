const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//A single user&#39;s &#39;like&#39; (recommendation) for a specific article. Only one like per user-article pair.
const Like = sequelize.define(
  "like",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    userId: {
      // ID of the user who liked the article.
      type: DataTypes.UUID,
      allowNull: false,
    },
    articleId: {
      // ID of the liked article.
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

module.exports = Like;
