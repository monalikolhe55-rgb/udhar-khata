const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Not authorized, no token", success: false });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.shopkeeperId = decoded.id;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Token invalid or expired", success: false });
  }
};

module.exports = { protect };