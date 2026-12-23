const router = require("express").Router();
const { protect } = require("../Middlewares/AuthMiddleware");
const {
  createTransactionValidation,
  updateTransactionValidation,
} = require("../Middlewares/TransactionValidation");
const {
  addTransaction,
  getCustomerTransactions,
  updateTransaction,
  deleteTransaction,
} = require("../Controllers/TransactionController");

router.use(protect);

router.post("/", createTransactionValidation, addTransaction);
router.get("/customer/:customerId", getCustomerTransactions);
router.put("/:id", updateTransactionValidation, updateTransaction);
router.delete("/:id", deleteTransaction);

module.exports = router;