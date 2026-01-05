const express = require("express");
const router = express.Router();

const categoryRoutes = require("./Inventory/Category.routes");
const subcategoryRoutes = require("./Inventory/SubCategory.routes");
const brandRoutes = require("./Inventory/Brand.routes");
const unitRoutes = require("./Inventory/Unit.routes");
const attributeRoutes = require("./Inventory/Attribute.Routes");

router.use("/category", categoryRoutes);
router.use("/subcategory", subcategoryRoutes);
router.use("/brand", brandRoutes);
router.use("/unit", unitRoutes);
router.use("/attribute", attributeRoutes);

module.exports = router;
