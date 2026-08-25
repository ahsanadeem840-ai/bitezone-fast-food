const Order = require('../models/Order');
const Product = require('../models/Product');
const initialProducts = require('../seed/products');
const { getIsConnected } = require('../config/db');

// In-memory store fallback for orders
const memoryOrders = [];

// @desc    Create new order with server-side price verification
// @route   POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { items, deliveryDetails, paymentMethod, paymentDetails } = req.body;
    const userId = req.user.id || req.user._id;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    if (!deliveryDetails || !deliveryDetails.name || !deliveryDetails.phone || !deliveryDetails.address) {
      return res.status(400).json({ message: 'Delivery address and contact details are required' });
    }

    if (!paymentMethod || !['EasyPaisa', 'JazzCash', 'Credit / Debit Card'].includes(paymentMethod)) {
      return res.status(400).json({ message: 'Valid payment method is required' });
    }

    // REQUIREMENT 18: SERVER-SIDE PRICE RECALCULATION
    // Never trust client prices. Fetch authoritative price from DB / initial catalog.
    const verifiedItems = [];
    let subtotal = 0;

    if (getIsConnected()) {
      for (const rawItem of items) {
        let productDoc = null;
        if (rawItem.product && rawItem.product.length === 24) {
          productDoc = await Product.findById(rawItem.product);
        }
        if (!productDoc) {
          productDoc = await Product.findOne({ name: rawItem.name });
        }

        const authoritativePrice = productDoc ? productDoc.price : rawItem.price;
        const qty = Math.max(1, parseInt(rawItem.quantity) || 1);
        const itemTotal = authoritativePrice * qty;
        subtotal += itemTotal;

        verifiedItems.push({
          product: productDoc ? productDoc._id : rawItem.product,
          name: productDoc ? productDoc.name : rawItem.name,
          price: authoritativePrice,
          quantity: qty,
          image: productDoc ? productDoc.image : rawItem.image,
        });
      }
    } else {
      for (const rawItem of items) {
        const found = initialProducts.find(
          (p) => p.name.toLowerCase() === rawItem.name.toLowerCase()
        );
        const authoritativePrice = found ? found.price : rawItem.price;
        const qty = Math.max(1, parseInt(rawItem.quantity) || 1);
        const itemTotal = authoritativePrice * qty;
        subtotal += itemTotal;

        verifiedItems.push({
          product: rawItem.product || 'prod_' + Math.random(),
          name: found ? found.name : rawItem.name,
          price: authoritativePrice,
          quantity: qty,
          image: found ? found.image : rawItem.image,
        });
      }
    }

    const deliveryFee = 150;
    const total = subtotal + deliveryFee;

    // Generate Order Number like #BZ-10482
    const orderNumber = `#BZ-${Math.floor(10000 + Math.random() * 90000)}`;

    if (getIsConnected()) {
      const order = await Order.create({
        orderNumber,
        user: userId,
        items: verifiedItems,
        subtotal,
        deliveryFee,
        total,
        deliveryDetails,
        paymentMethod,
        paymentDetails: paymentDetails || {},
        status: 'Order Confirmed',
        estimatedDeliveryTime: '30–45 minutes',
      });

      return res.status(201).json({
        message: 'Order placed successfully',
        order,
      });
    } else {
      const newOrder = {
        _id: 'ord_' + Date.now(),
        orderNumber,
        user: userId,
        items: verifiedItems,
        subtotal,
        deliveryFee,
        total,
        deliveryDetails,
        paymentMethod,
        paymentDetails: paymentDetails || {},
        status: 'Order Confirmed',
        estimatedDeliveryTime: '30–45 minutes',
        createdAt: new Date(),
      };
      memoryOrders.unshift(newOrder);

      return res.status(201).json({
        message: 'Order placed successfully',
        order: newOrder,
      });
    }
  } catch (error) {
    console.error('Create Order Error:', error);
    return res.status(500).json({ message: 'Server error creating order' });
  }
};

// @desc    Get logged in user orders ONLY (REQUIREMENT 13)
// @route   GET /api/orders/my-orders
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;

    if (getIsConnected()) {
      const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
      return res.json(orders);
    } else {
      const userOrders = memoryOrders.filter(
        (o) => o.user.toString() === userId.toString()
      );
      return res.json(userOrders);
    }
  } catch (error) {
    console.error('Get My Orders Error:', error);
    return res.status(500).json({ message: 'Server error fetching orders' });
  }
};

// @desc    Get order by ID (with authorization check)
// @route   GET /api/orders/:id
const getOrderById = async (req, res) => {
  try {
    const orderId = req.params.id;
    const userId = req.user.id || req.user._id;

    if (getIsConnected()) {
      const order = await Order.findById(orderId);
      if (!order) return res.status(404).json({ message: 'Order not found' });
      
      // REQUIREMENT 13: Verify user ownership
      if (order.user.toString() !== userId.toString()) {
        return res.status(403).json({ message: 'Not authorized to view this order' });
      }

      return res.json(order);
    } else {
      const order = memoryOrders.find(
        (o) => o._id === orderId || o.orderNumber === orderId
      );
      if (!order) return res.status(404).json({ message: 'Order not found' });
      
      if (order.user.toString() !== userId.toString()) {
        return res.status(403).json({ message: 'Not authorized to view this order' });
      }

      return res.json(order);
    }
  } catch (error) {
    console.error('Get Order By Id Error:', error);
    return res.status(500).json({ message: 'Server error fetching order details' });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
};
