const mongoose = require("mongoose");
const Customer = require("../Models/Customer");
const Transaction = require("../Models/Transaction");
const { getBalanceMap } = require("../utils/balance");

const getDashboard = async (req, res) => {
  try {
    const shopkeeperId = req.shopkeeperId;

    const customers = await Customer.find({ shopkeeper: shopkeeperId });
    const balanceMap = await getBalanceMap(shopkeeperId);

    const withBalance = customers.map((c) => ({
      _id: c._id,
      name: c.name,
      phone: c.phone,
      balance: balanceMap[c._id.toString()] || 0,
    }));

    const pending = withBalance.filter((c) => c.balance > 0);
    const totalPending = pending.reduce((sum, c) => sum + c.balance, 0);
    const topPending = [...pending]
      .sort((a, b) => b.balance - a.balance)
      .slice(0, 5);

    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const monthRows = await Transaction.aggregate([
      {
        $match: {
          shopkeeper: new mongoose.Types.ObjectId(shopkeeperId),
          date: { $gte: monthStart },
        },
      },
      { $group: { _id: "$type", total: { $sum: "$amount" } } },
    ]);

    let creditThisMonth = 0;
    let paymentThisMonth = 0;
    monthRows.forEach((r) => {
      if (r._id === "credit") creditThisMonth = r.total;
      else paymentThisMonth = r.total;
    });

    const recentTransactions = await Transaction.find({ shopkeeper: shopkeeperId })
      .sort({ date: -1, createdAt: -1 })
      .limit(5)
      .populate("customer", "name");

    res.status(200).json({
      success: true,
      totalCustomers: customers.length,
      pendingCustomers: pending.length,
      totalPending,
      creditThisMonth,
      paymentThisMonth,
      topPending,
      recentTransactions,
    });
  } catch (err) {
    console.error("Dashboard error:", err.message);
    res.status(500).json({ message: "Internal server error", success: false });
  }
};

module.exports = { getDashboard };