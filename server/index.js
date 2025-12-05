const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const { router: authRoutes } = require('./routes/auth');
const pageRoutes = require('./routes/pages');
const contactRoutes = require('./routes/contact');

app.use('/api/auth', authRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/contact', contactRoutes);

// MongoDB Connection
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.log('MongoDB connection failed. Using Mock DB for testing.');
    process.env.USE_MOCK_DB = 'true';

    // Initialize Mock Admin
    const bcrypt = require('bcryptjs');
    const { users } = require('./mockDb');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    users.push({
      _id: '1',
      email: 'admin@example.com',
      password: hashedPassword
    });
    console.log('Mock Admin created: admin@example.com / admin123');
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
