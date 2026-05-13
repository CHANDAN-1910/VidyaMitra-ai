const { DataTypes } = require("sequelize");
const db = require("../config/db");

// =======================
// CHAT MODEL
// =======================
const Chat = db.sequelize.define(
  "Chat",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    message: {
      type: DataTypes.TEXT,
      allowNull: false
    },

    response: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  },
  {
    tableName: "chats",

    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

module.exports = Chat;