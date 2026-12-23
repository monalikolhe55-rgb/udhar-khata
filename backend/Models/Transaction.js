const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    shopkeeper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shopkeeper",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    type: { type: String, enum: ["credit", "payment"], required: true },
    amount: { type: Number, required: true, min: 0.01 },
    note: { type: String, trim: true, default: "" },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

transactionSchema.index({ shopkeeper: 1, customer: 1, date: -1 });

module.exports = mongoose.model("Transaction", transactionSchema);