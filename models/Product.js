const mongoose = require("mongoose");

const productSchema = mongoose.Schema(
{
  name: String,

  image: String,

  brand: String,

  category: String,

  description: String,

  price: Number,

  countInStock: Number,

  rating: Number,

  numReviews: Number

},
{
  timestamps: true
}
);

module.exports = mongoose.model(
"Product",
productSchema
);