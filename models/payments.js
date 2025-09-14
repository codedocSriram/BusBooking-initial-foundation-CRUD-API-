const { DataTypes } = require("sequelize");

const sequelize = require("../utils/dbConnection");

const Payments = sequelize.define("payments", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false
  },

  amountpaid: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  paymentstatus: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Payments;
