const mongoose = require("mongoose");
const { Schema } = mongoose;

const CategorySchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  slug:{
    type:String,
    required:true,
    lowercase:true,
  },
  parentGroup:{
    type:String,
    required:true,
  },
  parentCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category", // self-reference
    default: null     // null means it's a top-level category
  },
  imageUrl: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

CategorySchema.index(
  { slug: 1, parentGroup: 1, parentCategory: 1 },
  { unique: true }
);
const Category = mongoose.model("category", CategorySchema);
module.exports = Category;
