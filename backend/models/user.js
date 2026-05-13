const { DataTypes } = require("sequelize");
const db = require("../config/db");

const User = db.sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false
  },

  role: {
    type: DataTypes.ENUM("student", "teacher", "admin"),
    defaultValue: "student"
  }
});

module.exports = User;