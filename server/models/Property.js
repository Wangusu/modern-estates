const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, sparse: true },
    type: {
      type: String,
      enum: ['Apartment', 'Villa', 'Commercial', 'Land', 'Office'],
      required: true,
    },
    status: {
      type: String,
      enum: ['For Rent', 'For Sale', 'Rented', 'Sold'],
      default: 'For Sale',
    },
    price: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    location: { type: String, required: true },
    bedrooms: { type: Number, default: 0 },
    bathrooms: { type: Number, default: 0 },
    area: { type: Number, default: 0 },
    description: { type: String, default: '' },
    features: [{ type: String }],
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Auto-generate slug before save
propertySchema.pre('save', function () {
  if (this.isModified('title') || !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
});

module.exports = mongoose.model('Property', propertySchema);