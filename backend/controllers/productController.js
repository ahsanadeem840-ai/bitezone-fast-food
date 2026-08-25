const Product = require('../models/Product');
const initialProducts = require('../seed/products');
const { getIsConnected } = require('../config/db');

// @desc    Get all products or filter by category/subcategory/search
// @route   GET /api/products
const getProducts = async (req, res) => {
  try {
    const { category, subcategory, search } = req.query;

    if (getIsConnected()) {
      // Ensure DB has initial catalog seeded
      const totalCount = await Product.countDocuments();
      if (totalCount === 0) {
        await Product.insertMany(initialProducts);
      }

      let query = {};
      if (category) {
        query.category = category.toLowerCase();
      }
      if (subcategory) {
        query.subcategory = { $regex: new RegExp(`^${subcategory}$`, 'i') };
      }
      if (search) {
        query.name = { $regex: search, $options: 'i' };
      }

      const products = await Product.find(query);
      return res.json(products);
    } else {
      // Memory Store Mode
      let filtered = [...initialProducts].map((p, idx) => ({
        _id: 'prod_' + (idx + 1),
        ...p,
      }));

      if (category) {
        filtered = filtered.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase()
        );
      }
      if (subcategory) {
        filtered = filtered.filter(
          (p) => p.subcategory.toLowerCase() === subcategory.toLowerCase()
        );
      }
      if (search) {
        filtered = filtered.filter((p) =>
          p.name.toLowerCase().includes(search.toLowerCase())
        );
      }

      return res.json(filtered);
    }
  } catch (error) {
    console.error('Get Products Error:', error);
    return res.status(500).json({ message: 'Server error fetching products' });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;

    if (getIsConnected()) {
      const product = await Product.findById(productId);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      return res.json(product);
    } else {
      const items = initialProducts.map((p, idx) => ({
        _id: 'prod_' + (idx + 1),
        ...p,
      }));
      const product = items.find((p) => p._id === productId);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      return res.json(product);
    }
  } catch (error) {
    console.error('Get Product By Id Error:', error);
    return res.status(500).json({ message: 'Server error fetching product' });
  }
};

// @desc    Seed products manually via endpoint
// @route   POST /api/products/seed
const seedProducts = async (req, res) => {
  try {
    if (getIsConnected()) {
      await Product.deleteMany({});
      const seeded = await Product.insertMany(initialProducts);
      return res.json({ message: 'Products seeded successfully', count: seeded.length });
    } else {
      return res.json({ message: 'Running in memory mode, seed active', count: initialProducts.length });
    }
  } catch (error) {
    console.error('Seed Products Error:', error);
    return res.status(500).json({ message: 'Server error seeding products' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  seedProducts,
};
