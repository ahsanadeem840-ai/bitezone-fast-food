const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const Product = require('./models/Product');
const initialProducts = require('./seed/products');

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'BiteZone API is running smoothly!', brand: 'BiteZone - Your Cravings. Our Zone.' });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'API Route Not Found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  const isDbConnected = await connectDB();
  if (isDbConnected) {
    try {
      const count = await Product.countDocuments();
      if (count === 0) {
        console.log('Seeding initial fast food & drinks catalog...');
        await Product.insertMany(initialProducts);
        console.log('Catalog seeded successfully!');
      }
    } catch (err) {
      console.error('Product Auto-Seed Error:', err.message);
    }
  }

  app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🍔 BiteZone Backend Running on http://localhost:${PORT}`);
    console.log(`Tagline: "Your Cravings. Our Zone."`);
    console.log(`==================================================`);
  });
};

startServer();
