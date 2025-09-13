const { User, Employee, Service, SafetyZone } = require('../models');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password',
      role: 'ADMIN',
      phone: '+91 98765 43210',
      emergency_contact: '+91 98765 43211'
    });

    // Create sample employees
    const employees = await Employee.bulkCreate([
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@safetripguardian.com',
        phone: '+91 98765 43210',
        experience_years: 5,
        specializations: ['Wildlife', 'Nature Photography', 'Local Culture'],
        rating: 4.8,
        active_cases: 2,
        total_cases: 45,
        is_available: true
      },
      {
        name: 'Priya Sharma',
        email: 'priya@safetripguardian.com',
        phone: '+91 98765 43211',
        experience_years: 3,
        specializations: ['Heritage', 'Cultural Tours', 'History'],
        rating: 4.6,
        active_cases: 1,
        total_cases: 32,
        is_available: true
      },
      {
        name: 'Amit Singh',
        email: 'amit@safetripguardian.com',
        phone: '+91 98765 43212',
        experience_years: 7,
        specializations: ['Adventure', 'Trekking', 'Mountain Climbing'],
        rating: 4.9,
        active_cases: 1,
        total_cases: 58,
        is_available: true
      }
    ]);

    // Create sample services
    const services = await Service.bulkCreate([
      {
        name: 'Jharkhand Wildlife Tour',
        service_type: 'wildlife',
        description: 'Explore the rich wildlife and natural beauty of Jharkhand\'s national parks and sanctuaries',
        duration_days: 4,
        base_price: 15000.00,
        is_active: true
      },
      {
        name: 'City Heritage Walk',
        service_type: 'heritage',
        description: 'Discover the historical monuments, temples, and cultural heritage sites of Jharkhand',
        duration_days: 2,
        base_price: 5000.00,
        is_active: true
      },
      {
        name: 'Adventure Trekking',
        service_type: 'adventure',
        description: 'Experience thrilling outdoor activities and mountain treks in Jharkhand\'s scenic landscapes',
        duration_days: 3,
        base_price: 12000.00,
        is_active: true
      },
      {
        name: 'Spiritual & Religious Tour',
        service_type: 'spiritual',
        description: 'Visit sacred places, temples, and spiritual destinations in Jharkhand',
        duration_days: 2,
        base_price: 4000.00,
        is_active: true
      },
      {
        name: 'Custom Package',
        service_type: 'custom',
        description: 'Personalized itinerary based on your preferences and requirements',
        duration_days: 1,
        base_price: 3000.00,
        is_active: true
      }
    ]);

    // Create sample safety zones
    const safetyZones = await SafetyZone.bulkCreate([
      {
        name: 'Safe Zone - Betla National Park',
        center_latitude: 23.6102,
        center_longitude: 85.2799,
        radius_meters: 2000,
        zone_type: 'SAFE',
        is_active: true
      },
      {
        name: 'Warning Zone - Ranchi City',
        center_latitude: 23.3500,
        center_longitude: 85.3300,
        radius_meters: 1500,
        zone_type: 'WARNING',
        is_active: true
      },
      {
        name: 'Danger Zone - Hazaribagh Forest',
        center_latitude: 23.8000,
        center_longitude: 86.2000,
        radius_meters: 500,
        zone_type: 'DANGER',
        is_active: true
      }
    ]);

    console.log('✅ Database seeded successfully!');
    console.log(`👤 Created ${1} admin user`);
    console.log(`👨‍💼 Created ${employees.length} employees`);
    console.log(`🎯 Created ${services.length} services`);
    console.log(`🛡️ Created ${safetyZones.length} safety zones`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

module.exports = { seedDatabase };
