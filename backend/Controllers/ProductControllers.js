const Product = require("../models/Product");
const { validationResult } = require("express-validator");
const cloudinary = require("../cloudinaryConfig");
const fs = require("fs");
const Category = require("../models/Category");

const create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log("Validation Errors:", errors.array());
    // Cleanup local file if validation fails early
    if (req.file) {
      fs.unlink(req.file.path, () => {});
    }
    return res.status(400).json({
      success: false,
      error: errors.array()[0].msg,
    });
  }

  const { name, description, price, discount, parentGroup, parentCategory, subCategory, brand, tags, isFeatured, variants } = req.body;

  try {
    // Look up categories
    const parentCatDoc = await Category.findOne({ name: parentCategory });
    if (!parentCatDoc) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ success: false, error: "Parent category not found" });
    }

    const subCatDoc = await Category.findOne({ name: subCategory, parentCategory: parentCatDoc._id });
    if (!subCatDoc) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ success: false, error: "Sub category not found" });
    }

    // Safely parse JSON strings
    let parsedTags = [];
    let parsedVariants = [];
    try {
      if (tags) parsedTags = JSON.parse(tags);
      if (variants) parsedVariants = JSON.parse(variants);
    } catch (parseError) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ success: false, error: "Invalid JSON format for tags or variants" });
    }

    const rec = {
      name,
      price,
      parentGroup,
      parentCategory: parentCatDoc._id,
      subCategory: subCatDoc._id,
      brand,
    };

    if (description) rec.description = description;
    if (discount) rec.discount = discount;
    if (tags) rec.tags = parsedTags;
    if (variants) rec.variants = parsedVariants;
    if (typeof isFeatured !== "undefined") rec.isFeatured = isFeatured;

    // Upload image if provided with safe cleanup
    if (req.file) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path);
        rec.images = [{ url: result.secure_url }];
      } catch (uploadError) {
        return res.status(500).json({ success: false, error: "Image upload failed" });
      } finally {
        fs.unlink(req.file.path, (err) => {
          if (err) console.error("Error deleting local file:", err);
        });
      }
    }

    const newProduct = new Product(rec);
    await newProduct.save();
    res.status(201).json({ success: true, product: newProduct });
  } catch (err) {
    console.error("Error while saving product:", err);
    res.status(500).json({
      success: false,
      error: "Internal server error while saving product",
    });
  }
};

const get = async (req, res) => {
  try {
    const { parentGroup, parentCategory, subCategory, brand, color, isFeatured, search, limit, page } = req.query;

    const filter = {};

    if (parentGroup) filter.parentGroup = parentGroup;

    if (color) {
      const colors = color.split(",").map((c) => new RegExp(`^${c.trim()}$`, "i"));
      filter["variants.color"] = { $in: colors };
    }

    if (parentCategory) {
      const cat = await Category.findOne({ name: { $regex: `^${parentCategory}$`, $options: "i" } });
      if (!cat) return res.status(400).json({ success: false, error: "Invalid parent category" });
      filter.parentCategory = cat._id;
    }

    if (subCategory) {
      const subNames = subCategory.split(",").map((s) => s.trim());
      const subCats = await Category.find({ name: { $in: subNames.map((n) => new RegExp(`^${n}$`, "i")) } });
      if (subCats.length === 0) return res.status(400).json({ success: false, error: "Invalid subcategory" });
      filter.subCategory = { $in: subCats.map((s) => s._id) };
    }

    if (brand) {
      filter.brand = { $in: brand.split(",").map((b) => b.trim()) };
    }

    if (typeof isFeatured !== "undefined") {
      filter.isFeatured = isFeatured === "true";
    }

    if (search) {
      const searchWords = search.split(/\s+/).map((word) => word.trim()).filter(Boolean);
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { tags: { $in: searchWords.map((word) => new RegExp(word, "i")) } },
      ];
    }

    const perPage = parseInt(limit, 10) || 20;
    const currentPage = parseInt(page, 10) || 1;
    const skip = (currentPage - 1) * perPage;

    const products = await Product.find(filter)
      .skip(skip)
      .limit(perPage)
      .populate("parentCategory", "name")
      .populate("subCategory", "name");

    const total = await Product.countDocuments(filter);

    const sidebarFilter = { ...filter };
    delete sidebarFilter["variants.color"];
    delete sidebarFilter.brand;

    const sidebarProducts = await Product.find(sidebarFilter)
      .select("brand variants.color parentCategory subCategory")
      .populate("parentCategory", "name")
      .populate("subCategory", "name");

    const brandsSet = new Set();
    const colorsSet = new Set();
    const categoriesSet = new Set();

    sidebarProducts.forEach((product) => {
      if (product.brand) brandsSet.add(product.brand);
      if (Array.isArray(product.variants)) {
        product.variants.forEach((variant) => {
          if (variant.color) colorsSet.add(variant.color.toLowerCase());
        });
      }
      if (search) {
        const subCat = product.subCategory;
        if (Array.isArray(subCat)) {
          subCat.forEach((sub) => { if (sub?.name) categoriesSet.add(sub.name); });
        } else if (subCat?.name) {
          categoriesSet.add(subCat.name);
        }
      }
    });

    const response = {
      success: true,
      products,
      total,
      currentPage,
      totalPages: Math.ceil(total / perPage),
      brands: Array.from(brandsSet),
      colors: Array.from(colorsSet),
    };

    if (search) response.categories = Array.from(categoriesSet);

    res.status(200).json(response);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

const getById = async (req, res) => {
  const { id } = req.params;
  try {
    const rec = await Product.findById(id);
    if (!rec) return res.status(404).json({ success: false, error: "Product not found" });
    return res.status(200).json({ success: true, product: rec });
  } catch (error) {
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

const edit = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, discount, parentGroup, parentCategory, subCategory, brand, tags, isFeatured, variants } = req.body;

  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = price;
    if (discount !== undefined) product.discount = discount;
    if (parentGroup !== undefined) product.parentGroup = parentGroup;
    if (brand !== undefined) product.brand = brand;
    if (isFeatured !== undefined) product.isFeatured = isFeatured;

    // Resolve category names to Object IDs to prevent breaking queries
    if (parentCategory !== undefined) {
      const pCat = await Category.findOne({ name: parentCategory });
      if (pCat) product.parentCategory = pCat._id;
    }
    if (subCategory !== undefined) {
      const sCat = await Category.findOne({ name: subCategory });
      if (sCat) product.subCategory = sCat._id;
    }

    // Safely parse JSON updates
    try {
      if (tags !== undefined) product.tags = typeof tags === 'string' ? JSON.parse(tags) : tags;
      if (variants !== undefined) product.variants = typeof variants === 'string' ? JSON.parse(variants) : variants;
    } catch (e) {
      return res.status(400).json({ success: false, error: "Invalid JSON format for tags or variants" });
    }

    await product.save();
    res.status(200).json({ success: true, data: product });
  } catch (err) {
    console.error("Product save error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// Added Delete Controller
const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ success: false, error: "Product not found" });
    
    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

module.exports = { create, edit, get, getById, deleteProduct };