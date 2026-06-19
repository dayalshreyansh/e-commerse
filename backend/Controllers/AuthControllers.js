const jwt = require("jsonwebtoken");
const jwt_sec = process.env.JWT_SEC;
const { validationResult } = require("express-validator");
const User = require("../models/User");

//Create User if Does not exsits;
const register = async (req, res) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    console.log("Validation Errors:", error.array());
    return res
      .status(400)
      .json({ success: false, error: error.array()[0].msg });
  }
  const { name, email, password } = req.body;
  try {
    //Checks is there exist a user with the same email
    const existing = await User.findOne({ email });
    if (existing) {
      //if yes then show message
      return res
        .status(400)
        .json({ success: false, error: "User Already exists" });
    }
    //else create a user
    const newUser = new User({ name, email, password });
    //save(hashing is done is user.pre());
    await newUser.save();
    //Generate Jwt (authToken)
    const data = { user: { id: newUser.id } };
    const authToken = jwt.sign(data, jwt_sec, { expiresIn: "1d" });
    //Send auth token
    res.status(201).json({ success: true, authToken });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

//Login
const login = async (req, res) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    console.log("Validation Errors:", error.array());
    return res
      .status(400)
      .json({ success: false, error: error.array()[0].msg });
  }
  //Get name ,Email,Password from req.body
  const { email, password } = req.body;
  try {
    //Check if a user exist with that email
    const user = await User.findOne({ email });
    if (!user) {
      //If does not exists
      return res.status(400).json({ success: false, error: "User Does not exist" }); // Added return
    }
    //isMatch define in a metho of user model
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: "Wrong Credentials" }); // Added return
    }
    //JWT(authToken)
    const data = { user: { id: user.id } };
    const authToken = jwt.sign(data, jwt_sec, { expiresIn: "1d" });
    res.status(201).json({ success: true, authToken });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getuser = async (req, res) => {
  try {
    const userid = req.user.id;
    const user = await User.findById(userid)
      .select("-password")
      .populate("wishlist")
      .populate({
        path: "cart.product",
      });
    res.json(user);
  } catch (error) {
    res.status(500).json({
      success: false,
      error,
    });
  }
};

const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    // Default size to null if not provided
    const { productId, quantity = 1, size = null } = req.body;

    if (!productId) {
      return res
        .status(400)
        .json({ success: false, message: "productId is required." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    const existingItem = user.cart.find(
      (item) => item.product.toString() === productId && item.size === size
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      user.markModified("cart");
    } else {
      user.cart.push({ product: productId, quantity, size });
    }

    await user.save();

    const populatedUser = await User.findById(userId).populate("cart.product");

    res.json({ success: true, cart: populatedUser.cart });
  } catch (error) {
    console.error("Add to Cart Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const decreaseCartQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, size = null } = req.body;

    if (!productId) {
      return res
        .status(400)
        .json({ success: false, message: "productId is required." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    const cartItem = user.cart.find(
      (item) => item.product.toString() === productId && item.size === size
    );

    if (!cartItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in cart." });
    }

    if (cartItem.quantity > 1) {
      cartItem.quantity -= 1;
    } else {
      user.cart = user.cart.filter(
        (item) => !(item.product.toString() === productId && item.size === size)
      );
    }

    user.markModified("cart");
    await user.save();

    const populatedUser = await User.findById(userId).populate("cart.product");

    res.json({ success: true, cart: populatedUser.cart });
  } catch (error) {
    console.error("Decrease Cart Quantity Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    user.cart = [];
    user.markModified("cart");
    await user.save();

    res.json({
      success: true,
      message: "Cart cleared successfully.",
      cart: user.cart,
    });
  } catch (error) {
    console.error("Clear Cart Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const delItem = async (req, res) => {
  try {
    const userid = req.user.id;
    const { productId, size = null } = req.body;

    const user = await User.findById(userid);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    user.cart = user.cart.filter(
      (item) => !(item.product.toString() === productId && item.size === size)
    );

    user.markModified("cart");
    await user.save();

    res.json({
      success: true,
      message: "Item removed from cart.",
      cart: user.cart,
    });
  } catch (error) {
    console.error("Delete Item Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const addToWishList = async (req, res) => {
  try {
    const userid = req.user.id;
    const { productId } = req.body;
    const user = await User.findById(userid);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }
    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      user.markModified("wishlist");
      await user.save();
    }
    res.json({
      success: true,
      message: "Product added to wishlist.",
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.error("Add to Wishlist Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getWishlist = async (req, res) => {
  try {
    const userid = req.user.id;

    const user = await User.findById(userid).populate("wishlist");

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    res.json({ success: true, wishlist: user.wishlist });
  } catch (error) {
    console.error("Get Wishlist Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const removeWishlist = async (req, res) => {
  try {
    const userid = req.user.id;
    const { productId } = req.body;

    const user = await User.findById(userid);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    user.wishlist = user.wishlist.filter(
      (item) => item.toString() !== productId
    );

    user.markModified("wishlist");
    await user.save();

    res.json({
      success: true,
      message: "Product removed from wishlist",
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.error("Remove Wishlist Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

module.exports = {
  register,
  login,
  getuser,
  addToCart,
  decreaseCartQuantity,
  clearCart,
  delItem,
  addToWishList,
  getWishlist,
  removeWishlist,
};