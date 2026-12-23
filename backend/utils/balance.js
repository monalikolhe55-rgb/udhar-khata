const mongoose = require("mongoose");
const Transaction = require("../Models/Transaction");

// returns { customerId: balance } for one shopkeeper
const getBalanceMap = async (shopkeeperId, customerId = null) => {
  const match = { shopkeeper: new mongoose.Types.ObjectId(shopkeeperId) };
  if (customerId) match.customer = new mongoose.Types.ObjectId(customerId);

  const rows = await Transaction.aggregate([
    { $match: match },
    {
      $group: {
        _id: "$customer",
        balance: {
          $sum: {
            $cond: [
              { $eq: ["$type", "credit"] },
              "$amount",
              { $multiply: ["$amount", -1] },
            ],
          },
        },
      },
    },
  ]);

  const map = {};
  rows.forEach((r) => {
    map[r._id.toString()] = r.balance;
  });
  return map;
};

module.exports = { getBalanceMap };