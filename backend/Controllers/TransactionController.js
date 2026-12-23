const Customer = require("../Models/Customer");
const Transaction = require("../Models/Transaction");
const { getBalanceMap } = require("../utils/balance");

const addTransaction = async (req, res) => {
  try {
    const { customer, type, amount, note, date } = req.body;

    // the customer must belong to this shopkeeper
    const owned = await Customer.findOne({
      _id: customer,
      shopkeeper: req.shopkeeperId,
    });
    if (!owned) {
      return res.status(404).json({ message: "Customer not found", success: false });
    }

    const transaction = await Transaction.create({
      shopkeeper: req.shopkeeperId,
      customer,
      type,
      amount,
      note,
      date,
    });
    res
      .status(201)
      .json({ message: "Transaction added", success: true, transaction });
  } catch (err) {
    console.error("Add transaction error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const getCustomerTransactions = async (req, res) => {
  try {
    const { customerId } = req.params;

    const customer = await Customer.findOne({
      _id: customerId,
      shopkeeper: req.shopkeeperId,
    });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found", success: false });
    }

    const transactions = await Transaction.find({
      shopkeeper: req.shopkeeperId,
      customer: customerId,
    }).sort({ date: -1, createdAt: -1 });

    const balanceMap = await getBalanceMap(req.shopkeeperId, customerId);
    const balance = balanceMap[customerId] || 0;

    res.status(200).json({ success: true, customer, balance, transactions });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Customer not found", success: false });
    }
    console.error("Get transactions error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const updateTransaction = async (req, res) => {
  try {
    const { type, amount, note, date } = req.body;
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, shopkeeper: req.shopkeeperId },
      { type, amount, note, date },
      { new: true, runValidators: true }
    );
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found", success: false });
    }
    res
      .status(200)
      .json({ message: "Transaction updated", success: true, transaction });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Transaction not found", success: false });
    }
    console.error("Update transaction error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      shopkeeper: req.shopkeeperId,
    });
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found", success: false });
    }
    res.status(200).json({ message: "Transaction deleted", success: true });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Transaction not found", success: false });
    }
    console.error("Delete transaction error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

module.exports = {
  addTransaction,
  getCustomerTransactions,
  updateTransaction,
  deleteTransaction,
};