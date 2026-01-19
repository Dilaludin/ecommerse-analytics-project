const mongoose = require("mongoose");

const SalesSchema = new mongoose.Schema({
  orderId: String,
  productId: String,
  productName: String,
  category: String,
  paymentMethod: String,
  quantity: Number,
  unitPrice: Number,
  totalAmount: Number,
  customerId: String,
  transactionDate: Date
});

module.exports = mongoose.model("Sales", SalesSchema);
