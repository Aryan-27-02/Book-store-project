const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  phone: String,

  email: {
    type: String,
    required: true
  },

  address: String,

  books: [
    {
      title: String,
      price: Number,
      quantity: Number
    }
  ],

  totalAmount: Number,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Orders = mongoose.model("Order", orderSchema);

module.exports = Orders;