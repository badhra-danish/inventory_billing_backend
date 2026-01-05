const { DataTypes } = require("sequelize");
const Sequelize = require("../../config/database");

const Attribute_values = Sequelize.define(
  "Attribute_values",
  {
    attribute_value_ID: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    value: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    attributeID: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "attributeID",
    },
  },
  {
    tableName: "attributeValues",
    timestamps: true,
    paranoid: true,
  }
);
module.exports = Attribute_values;
