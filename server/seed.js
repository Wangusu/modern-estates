require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Service = require('./models/Service');
const Project = require('./models/Project');
const Property = require('./models/Property');

// ─────────────────────────────────────────────
// DATA FROM THE FLYER
// ─────────────────────────────────────────────

const services = [
  {
    title: '3D Design & Visualization',
    description: 'Realistic 3D renderings that help you visualize your space before execution.',
    order: 1,
  },
  {
    title: 'Design & Build Execution',
    description: 'From concept to completion, we bring designs to life with precision and quality.',
    order: 2,
  },
  {
    title: 'Construction & Development',
    description: 'End-to-end construction and development solutions with structured project management.',
    order: 3,
  },
  {
    title: 'Renovations & Refurbishments',
    description: 'Upgrading rooms, bathrooms, and common areas with modern finishes.',
    order: 4,
  },
  {
    title: 'Interior Design',
    description: 'Creative interior solutions that reflect your style and enhance functionality.',
    order: 5,
  },
  {
    title: 'Property Management',
    description: 'Comprehensive management of properties including rentals, maintenance, and tenant relations.',
    order: 6,
  },
  {
    title: 'Maintenance Services',
    description: 'Electrical, plumbing, and general maintenance for long-term performance.',
    order: 7,
  },
  {
    title: 'Custom Furniture & Joinery',
    description: 'Bespoke furniture and fine woodwork tailored to your design.',
    order: 8,
  },
  {
    title: 'Aluminium, Glass & UPVC',
    description: 'Windows, doors, partitions, mirrors, and modern façade solutions.',
    order: 9,
  },
];

const projects = [
  {
    title: 'Beachfront Villa — Nungwi',
    category: 'Interior Design',
    description: 'Complete interior renovation of a beachfront villa, from 3D concept to full execution. Ceiling fan, modern furnishing, ocean view.',
    location: 'Nungwi, Zanzibar',
    featured: true,
    renderImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200',
    executionImage: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200',
  },
  {
    title: 'Modern Bathroom Refurbishment',
    category: 'Renovation',
    description: 'Full bathroom upgrade with new tiles, LED mirror lighting, and premium fixtures.',
    location: 'Stone Town, Zanzibar',
    featured: true,
    renderImage: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200',
    executionImage: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200',
  },
  {
    title: 'Luxury Suite Renovation',
    category: 'Hospitality',
    description: 'Low-season hotel room refurbishment completed with minimal guest disruption.',
    location: 'Paje, Zanzibar',
    featured: true,
    renderImage: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200',
    executionImage: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200',
  },
];

const properties = [
  {
    title: 'Luxury Beachfront Villa',
    type: 'Villa',
    status: 'For Sale',
    price: 850000,
    currency: 'USD',
    location: 'Nungwi, Zanzibar',
    bedrooms: 4,
    bathrooms: 4,
    area: 420,
    description: 'Stunning beachfront villa with a private pool and panoramic ocean views. Fully furnished with modern interiors.',
    features: ['Private Pool', 'Sea View', 'Air Conditioning', 'Furnished', 'Tropical Garden', '24/7 Security'],
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200'],
    featured: true,
  },
  {
    title: 'Modern 2-Bedroom Apartment',
    type: 'Apartment',
    status: 'For Rent',
    price: 1200,
    currency: 'USD',
    location: 'Stone Town, Zanzibar',
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    description: 'Fully furnished modern apartment in the heart of Stone Town, walking distance to the seafront.',
    features: ['Air Conditioning', 'Furnished', 'Wi-Fi', 'Parking', 'Balcony'],
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200'],
    featured: true,
  },
  {
    title: 'Prime Commercial Office Space',
    type: 'Office',
    status: 'For Rent',
    price: 3500,
    currency: 'USD',
    location: 'Darajani, Zanzibar',
    bedrooms: 0,
    bathrooms: 2,
    area: 250,
    description: 'Central commercial office space ideal for consultancies, agencies, or corporate offices.',
    features: ['Parking', 'Air Conditioning', '24/7 Security', 'Fibre Internet', 'Backup Generator'],
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200'],
    featured: false,
  },
  {
    title: 'Spacious Family Home',
    type: 'Villa',
    status: 'For Sale',
    price: 320000,
    currency: 'USD',
    location: 'Mbweni, Zanzibar',
    bedrooms: 3,
    bathrooms: 3,
    area: 280,
    description: 'Family home in a quiet residential area with a large garden and covered parking.',
    features: ['Garden', 'Parking', 'Air Conditioning', 'Water Tank', 'Solar Ready'],
    images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200'],
    featured: false,
  },
  {
    title: 'Beach Plot — 1 Acre',
    type: 'Land',
    status: 'For Sale',
    price: 180000,
    currency: 'USD',
    location: 'Kiwengwa, Zanzibar',
    bedrooms: 0,
    bathrooms: 0,
    area: 4000,
    description: 'Rare beachfront plot ideal for a boutique hotel, villa development, or private retreat.',
    features: ['Beachfront', 'Road Access', 'Utilities Nearby', 'Title Deed Ready'],
    images: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200'],
    featured: true,
  },
];

// ─────────────────────────────────────────────
// SEED RUNNER
// ─────────────────────────────────────────────

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // 1. Admin user
    const email = process.env.ADMIN_EMAIL || 'admin@modernestates.co.tz';
    const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
    const existing = await User.findOne({ email });
    if (!existing) {
      await User.create({ email, password, name: 'Administrator' });
      console.log(`👤 Admin created → ${email} / ${password}`);
    } else {
      console.log(`👤 Admin already exists → ${email}`);
    }

    // 2. Services
    await Service.deleteMany();
    await Service.insertMany(services);
    console.log(`📋 ${services.length} services seeded`);

    // 3. Projects
    await Project.deleteMany();
    await Project.insertMany(projects);
    console.log(`🏗️  ${projects.length} projects seeded`);

    // 4. Properties
    await Property.deleteMany();
    await Property.insertMany(properties);
    console.log(`🏠 ${properties.length} properties seeded`);

    console.log('\n🎉 Seed complete! You can now test the API.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
})();