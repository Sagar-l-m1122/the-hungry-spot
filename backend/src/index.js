import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import mongoose from 'mongoose';

// Load routes
import authRoutes from './routes/authRoutes.js';
import menuRoutes from './routes/menuRoutes.js';
import offerRoutes from './routes/offerRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/orders', orderRoutes);

// Health check endpoint (for frontend dynamic detection)
app.get('/api/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  if (!isConnected) {
    return res.status(503).json({ status: 'offline', message: 'MongoDB is disconnected' });
  }
  res.json({ status: 'ok', time: new Date() });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('The Hungry Spot Café API is running...');
});

const PORT = process.env.PORT || 5000;

// Seed admin user
const seedAdminUser = async () => {
  try {
    const count = await User.countDocuments();
    if (count === 0) {
      const username = process.env.ADMIN_USERNAME || 'admin';
      const password = process.env.ADMIN_PASSWORD || 'adminpassword';
      const admin = new User({ username, password });
      await admin.save();
      console.log(`Default Admin Account Seeded: Username="${username}", Password="${password}"`);
    }
  } catch (error) {
    console.error('Error seeding default admin account:', error.message);
  }
};

// Start server
const startServer = async () => {
  await connectDB();
  await seedAdminUser();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
