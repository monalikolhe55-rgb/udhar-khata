const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Shopkeeper = require("../Models/Shopkeeper");

const signup = async (req, res) => {
  try {
    const { name, shopName, email, password } = req.body;

    const existing = await Shopkeeper.findOne({ email });
    if (existing) {
      return res
        .status(409)
        .json({ message: "User already exists, please login", success: false });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await Shopkeeper.create({ name, shopName, email, password: hashedPassword });

    res.status(201).json({ message: "Signup successful", success: true });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const shopkeeper = await Shopkeeper.findOne({ email });
    if (!shopkeeper) {
      return res
        .status(401)
        .json({ message: "Invalid email or password", success: false });
    }

    const isMatch = await bcrypt.compare(password, shopkeeper.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid email or password", success: false });
    }

    const token = jwt.sign({ id: shopkeeper._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: "Login successful",
      success: true,
      token,
      name: shopkeeper.name,
      shopName: shopkeeper.shopName,
    });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

module.exports = { signup, login };