const mongoose = require("mongoose");

const orderSchema = mongoose.Schema(
{
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  orderItems: [],

  shippingAddress: {},

  paymentMethod: String,

  totalPrice: Number,

  isPaid: Boolean,

  paidAt: Date

},
{
  timestamps: true
}
);

module.exports = mongoose.model(
"Order",
orderSchema
);