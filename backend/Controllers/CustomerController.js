const Customer = require("../Models/Customer");
const Transaction = require("../Models/Transaction");
const { getBalanceMap } = require("../utils/balance");

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const addCustomer = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const customer = await Customer.create({
      shopkeeper: req.shopkeeperId,
      name,
      phone,
      address,
    });
    res.status(201).json({ message: "Customer added", success: true, customer });
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "Customer with this phone already exists", success: false });
    }
    console.error("Add customer error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const getCustomers = async (req, res) => {
  try {
    const filter = { shopkeeper: req.shopkeeperId };

    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), "i");
      filter.$or = [{ name: regex }, { phone: regex }];
    }

    const customers = await Customer.find(filter).sort({ createdAt: -1 });
    const balanceMap = await getBalanceMap(req.shopkeeperId);

    const withBalance = customers.map((c) => ({
      ...c.toObject(),
      balance: balanceMap[c._id.toString()] || 0,
    }));

    res.status(200).json({ success: true, customers: withBalance });
  } catch (err) {
    console.error("Get customers error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findOne({
      _id: req.params.id,
      shopkeeper: req.shopkeeperId,
    });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found", success: false });
    }
    res.status(200).json({ success: true, customer });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Customer not found", success: false });
    }
    console.error("Get customer error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const updateCustomer = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const customer = await Customer.findOneAndUpdate(
      { _id: req.params.id, shopkeeper: req.shopkeeperId },
      { name, phone, address },
      { new: true, runValidators: true }
    );
    if (!customer) {
      return res.status(404).json({ message: "Customer not found", success: false });
    }
    res.status(200).json({ message: "Customer updated", success: true, customer });
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "Customer with this phone already exists", success: false });
    }
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Customer not found", success: false });
    }
    console.error("Update customer error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findOneAndDelete({
      _id: req.params.id,
      shopkeeper: req.shopkeeperId,
    });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found", success: false });
    }

    await Transaction.deleteMany({
      customer: req.params.id,
      shopkeeper: req.shopkeeperId,
    });

    res.status(200).json({ message: "Customer deleted", success: true });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Customer not found", success: false });
    }
    console.error("Delete customer error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

module.exports = {
  addCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};