const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Represents a user subscribing/following either an author or a domain. One per (userId, targetId, type) tuple.
const Follow = sequelize.define(
  "follow",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    userId: {
      // ID of the follower.
      type: DataTypes.UUID,
      allowNull: false,
    },
    targetId: {
      // ID of the entity being followed/subscribed. (Could be domainId or authorId)
      type: DataTypes.UUID,
      allowNull: false,
    },
    targetType: {
      // Type of the follow/subscribe. 0=author (user), 1=domain.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "author",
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
        fields: ["targetId"],
      },
      {
        unique: false,
        fields: ["targetType"],
      },

      {
        unique: true,
        fields: ["userId", "targetId", "targetType"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = Follow;
