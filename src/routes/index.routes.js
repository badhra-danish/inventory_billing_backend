const express = require("express");
const router = express.Router();

const categoryRoutes = require("./Inventory/Category.routes");

router.use("/category", categoryRoutes);

module.exports = router;
