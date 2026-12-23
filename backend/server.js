require("dotenv").config();
const express = require("express");
const cors = require("cors");
const AuthRouter = require("./Routes/AuthRouter");
const connectDB = require("./Models/db");
const { protect } = require("./Middlewares/AuthMiddleware");
const CustomerRouter = require("./Routes/CustomerRouter");
const TransactionRouter = require("./Routes/TransactionRouter");
const DashboardRouter = require("./Routes/DashboardRouter");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/customers", CustomerRouter);
app.use("/transactions", TransactionRouter);
app.use("/dashboard", DashboardRouter);
app.use("/auth", AuthRouter);
//for testing valid token
// app.get("/api/test", protect, (req, res) => {
//   res.json({ message: "You are logged in", shopkeeperId: req.shopkeeperId });
// });



app.get("/", (req, res) => {
  res.send("Udhaar Khata API running");
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});