const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, default: 'Interior Design' },
    renderImage: { type: String, default: '' },   // 3D render
    executionImage: { type: String, default: '' }, // Completed photo
    description: { type: String, default: '' },
    location: { type: String, default: '' },
    completedAt: Date,
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);