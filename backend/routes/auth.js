const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { register, login, getuser, addToCart, decreaseCartQuantity, clearCart, delItem, addToWishList, getWishlist, removeWishlist } = require("../Controllers/AuthControllers");
const { fetchuser } = require("../middleware/fetchuser");

const registerValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
];

const loginValidator = [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
];

//Route-1(register)
router.post("/register", registerValidator, register);
//Route-2(Login)
router.post("/login", loginValidator, login);
//Route-3(Get User)
router.post("/getuser", fetchuser, getuser);

//Cart
router.post("/addToCart", fetchuser, addToCart);
router.post("/decreaseCartQyt", fetchuser, decreaseCartQuantity);
router.post("/clearCart", fetchuser, clearCart);
router.post("/delItemCart", fetchuser, delItem);

//Wishlist
router.post("/addToWishList", fetchuser, addToWishList);
router.get("/getWishList", fetchuser, getWishlist);
router.post("/delItemWishlist", fetchuser, removeWishlist); // Fixed endpoint spelling

module.exports = router;