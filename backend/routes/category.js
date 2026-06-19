const express = require('express');
const router = express.Router();
const upload = require("../multerConfig");
const { create, get } = require("../Controllers/CategoryController");
const { fetchuser } = require("../middleware/fetchuser"); // Imported authentication middleware

// Routes

// Add Category (Now secured with fetchuser)
router.post("/create", fetchuser, upload.single("image"), create);

// Get Categories (Left public so your frontend can display the store menu)
router.get("/get", get);

module.exports = router;