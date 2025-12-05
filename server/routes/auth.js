const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ error: 'Access denied' });

  try {
    const verified = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    let user;
    if (process.env.USE_MOCK_DB === 'true') {
        const { users } = require('../mockDb');
        user = users.find(u => u.email === email);
    } else {
        user = await User.findOne({ email });
    }

    if (!user) return res.status(400).json({ error: 'User not found' });

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).json({ error: 'Invalid password' });

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create initial admin (Dev utility)
// router.post('/register-initial', async (req, res) => {
//     const { email, password } = req.body;
//     // In production, you'd protect this route
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = new User({ email, password: hashedPassword });
//     try {
//         await user.save();
//         res.send("Admin created");
//     } catch (err) {
//         res.status(400).send(err);
//     }
// });

module.exports = { router, verifyToken };
