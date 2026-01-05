const Category = require("./Inventory/CategoryModel");
const SubCategory = require("./Inventory/SubCategoryModel");
const Brand = require("./Inventory/BrandModel");
const Unit = require("./Inventory/UnitModel");
const Attribute = require("./Inventory/Attributemodel");
const AttributeValues = require("./Inventory/Attrubute_values");

Category.hasMany(SubCategory, {
  foreignKey: "categoryID",
  as: "subcategories",
});
SubCategory.belongsTo(Category, { foreignKey: "categoryID", as: "categories" });

Attribute.hasMany(AttributeValues, {
  foreignKey: "attributeID",
  as: "attributeValues",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
AttributeValues.belongsTo(Attribute, {
  foreignKey: "attributeID",
  as: "attribute",
});
module.exports = {
  Category,
  SubCategory,
  Brand,
  Unit,
  Attribute,
  AttributeValues,
};
