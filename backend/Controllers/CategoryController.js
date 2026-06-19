const Category = require("../models/Category");
const cloudinary = require("../cloudinaryConfig");
const fs = require("fs");

// Create category method
const create = async (req, res) => {
  let { name, slug, parentGroup, parentCategory } = req.body;
  let result = null;

  try {
    // Validate all strictly required fields
    if (!name || !slug || !parentGroup) {
      // If validation fails but a file was uploaded, clean it up immediately
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) console.error("Error deleting local file:", err);
        });
      }
      return res
        .status(400)
        .json({ success: false, error: "Name, slug, and parentGroup are required" });
    }

    // Upload image to Cloudinary if file exists, with safe cleanup
    if (req.file) {
      try {
        result = await cloudinary.uploader.upload(req.file.path);
      } catch (uploadError) {
        return res.status(500).json({ success: false, error: "Image upload to Cloudinary failed" });
      } finally {
        // Delete local temp file regardless of upload success or failure
        fs.unlink(req.file.path, (err) => {
          if (err) {
            console.error("Error deleting local file:", err);
          } else {
            console.log("Local file deleted:", req.file.path);
          }
        });
      }
    }

    // Resolve parent category ID if parentCategory name was provided
    let resolvedParentCategory = null;
    if (parentCategory) {
      const rec = await Category.findOne({
        name: { $regex: parentCategory, $options: "i" },
      });
      
      // Strict check: if a parent was specified but not found, reject the request
      if (!rec) {
        return res
          .status(400)
          .json({ success: false, error: "Requested parentCategory does not exist" });
      }
      resolvedParentCategory = rec._id;
    }

    // Create new category
    const category = new Category({
      name,
      slug,
      parentGroup,
      parentCategory: resolvedParentCategory,
      imageUrl: result?.secure_url || null,
    });

    // Save to DB
    await category.save();

    res.status(201).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const get = async (req, res) => {
  try {
    const { parentGroup, parentCategory, name } = req.query;
    let filter = {};

    // Handle parentGroup filter
    if (parentGroup) {
      filter.parentGroup = parentGroup.toLowerCase();
    }

    // Handle parentCategory logic
    if (parentCategory === "null") {
      // Fetch top-level categories where parentCategory is null or doesn't exist
      filter.parentCategory = null;
    } else if (parentCategory) {
      const rec = await Category.findOne({
        name: { $regex: parentCategory, $options: "i" },
      });

      if (!rec) {
        return res
          .status(400)
          .json({ success: false, error: "ParentCategory does not exist" });
      }

      filter.parentCategory = rec.id;
    }

    // Handle name search
    if (name) {
      filter.name = { $regex: name, $options: "i" };
    }

    const categories = await Category.find(filter);

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { create, get };