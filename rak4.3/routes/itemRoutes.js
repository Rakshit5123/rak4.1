const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.post("/", productController.createProduct);
router.get("/", productController.getAllProducts);
router.get("/category/:category", productController.getByCategory);
router.get("/variants", productController.getVariantDetails);

module.exports = router;
