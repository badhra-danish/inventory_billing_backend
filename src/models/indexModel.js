const Category = require("./Inventory/CategoryModel");
const SubCategory = require("./Inventory/SubCategoryModel");

Category.hasMany(SubCategory, {
  foreignKey: "categoryID",
  as: "subcategories",
});
SubCategory.belongsTo(Category, { foreignKey: "categoryID", as: "categories" });

module.exports = { Category, SubCategory };
