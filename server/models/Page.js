const mongoose = require('mongoose');

const PageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true }, // HTML content from RTE
  meta_title: { type: String },
  meta_description: { type: String },
  type: { type: String, enum: ['service', 'blog', 'other'], default: 'other' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Page', PageSchema);
