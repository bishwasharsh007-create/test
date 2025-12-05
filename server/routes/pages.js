const express = require('express');
const router = express.Router();
const Page = require('../models/Page');
const { verifyToken } = require('./auth');

// Get all pages
router.get('/', async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
        const { pages } = require('../mockDb');
        return res.json(pages);
    }
    const pages = await Page.find();
    res.json(pages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single page by slug
router.get('/:slug', async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
        const { pages } = require('../mockDb');
        const page = pages.find(p => p.slug === req.params.slug);
        if (!page) return res.status(404).json({ error: 'Page not found' });
        return res.json(page);
    }
    const page = await Page.findOne({ slug: req.params.slug });
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.json(page);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create Page (Protected)
router.post('/', verifyToken, async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
        const { pages } = require('../mockDb');
        const newPage = { ...req.body, _id: Date.now().toString(), createdAt: new Date() };
        pages.push(newPage);
        return res.json(newPage);
    }
    const page = new Page(req.body);
    const savedPage = await page.save();
    res.json(savedPage);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update Page (Protected)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
        const { pages } = require('../mockDb');
        const index = pages.findIndex(p => p._id === req.params.id);
        if (index === -1) return res.status(404).json({ error: 'Page not found' });
        pages[index] = { ...pages[index], ...req.body };
        return res.json(pages[index]);
    }
    const updatedPage = await Page.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedPage);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete Page (Protected)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
        const { pages } = require('../mockDb');
        const index = pages.findIndex(p => p._id === req.params.id);
        if (index !== -1) pages.splice(index, 1);
        return res.json({ message: 'Page deleted' });
    }
    await Page.findByIdAndDelete(req.params.id);
    res.json({ message: 'Page deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
