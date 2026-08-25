const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: false,
  },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: { type: String, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [orderItemSchema],
    subtotal: {
      type: Number,
      required: true,
    },
    deliveryFee: {
      type: Number,
      required: true,
      default: 150,
    },
    total: {
      type: Number,
      required: true,
    },
    deliveryDetails: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, default: 'Karachi' },
      postalCode: { type: String, default: '75500' },
      instructions: { type: String, default: '' },
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ['EasyPaisa', 'JazzCash', 'Credit / Debit Card'],
    },
    paymentDetails: {
      accountPhone: { type: String },
      cardHolder: { type: String },
      cardNumberMasked: { type: String },
    },
    status: {
      type: String,
      enum: ['Order Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'],
      default: 'Order Confirmed',
    },
    estimatedDeliveryTime: {
      type: String,
      default: '30–45 minutes',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
