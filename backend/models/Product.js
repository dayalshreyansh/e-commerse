const mongoose = require("mongoose");
const slugify = require("slugify");

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users", 
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  description: String,
  price: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number,
    default: 0,
  },
  images: [
    {
      url: String,
      alt: String,
    },
  ],
  parentGroup: {
    type: String,
    required: true,
  },
  parentCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category",
    required: true,
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category",
    required: true,
  },
  brand: {
    type: String,
    required: true,
  },
  tags: [String],
  isFeatured: {
    type: Boolean,
    default: false,
  },
  variants: [
    {
      color: { type: String, default: null },
      size: { type: String, default: null },
      stock: { type: Number, default: 0 },
    },
  ],
  reviews: [reviewSchema],
  averageRating: {
    type: Number,
    default: 0,
  },
}, { timestamps: true }); // Automatically manages createdAt and updatedAt

// Slug generation
ProductSchema.pre("save", function (next) {
  if (!this.slug || this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

const Product = mongoose.model("Product", ProductSchema);
module.exports = Product;