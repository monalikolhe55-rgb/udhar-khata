const router = require("express").Router();
const { protect } = require("../Middlewares/AuthMiddleware");
const { getDashboard } = require("../Controllers/DashboardController");

router.get("/", protect, getDashboard);

module.exports = router;