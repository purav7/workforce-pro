const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const TimeOffRequest = sequelize.define(
  "TimeOffRequest",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    reason: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("pending", "approved", "denied"),
      defaultValue: "pending",
    },
    managerNote: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "time_off_requests",
    timestamps: true,
  }
);

module.exports = TimeOffRequest;