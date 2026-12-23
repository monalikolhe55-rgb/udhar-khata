const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    shopkeeper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shopkeeper",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

// one shop cannot add the same phone number twice
customerSchema.index({ shopkeeper: 1, phone: 1 }, { unique: true });

module.exports = mongoose.model("Customer", customerSchema);