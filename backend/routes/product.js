const express = require("express");
const Category = require("../models/Category");
const router = express.Router();
const { body } = require("express-validator");
const upload = require("../multerConfig");
const { create, edit, get, getById, deleteProduct } = require("../Controllers/ProductControllers");
const { fetchuser } = require("../middleware/fetchuser"); // Imported authentication middleware

const createProductValidator = [
  body("name").notEmpty().withMessage("Name is Required"),
  body("price").notEmpty().withMessage("Price is Required"),
  body("parentGroup")
    .exists()
    .withMessage("Parent Group is Required")
    .isIn(["men", "women", "kids", "home"])
    .withMessage("Parent Group should be Valid"),
  body("parentCategory")
    .exists()
    .withMessage("Parent Category Should be present")
    .custom(async (value) => {
      const category = await Category.findOne({ name: value });
      if (!category) {
        throw new Error("Parent Category does not exist");
      }
      return true;
    }),
  body("subCategory")
    .exists()
    .withMessage("Sub Category Should be Present") // Fixed typo
    .custom(async (value) => {
      const category = await Category.findOne({ name: value });
      if (!category) {
        throw new Error("Category does not exist"); // Fixed typo
      }
      return true;
    }),
  body("brand").exists().withMessage("Brand should exist"),
];

// Routes

// Route-1: Add new product (Secured)
router.post("/create", fetchuser, upload.single("image"), createProductValidator, create);

// Route-2: Edit a product detail (Secured)
router.post("/edit/:id", fetchuser, edit);

// Route-3: Delete Product (Added & Secured)
router.delete("/delete/:id", fetchuser, deleteProduct);

// Route-4: Get products (Public so users can browse)
router.get("/get", get);
router.get("/getById/:id", getById);

module.exports = router;