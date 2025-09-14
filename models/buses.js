const { DataTypes } = require("sequelize");

const sequelize = require("../utils/dbConnection");

const Buses = sequelize.define("buses", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  busnumber: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  totalseats: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  availableseats: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = Buses;
