const Product = require('../models/Product');
const User = require('../models/User');

const seedProducts = async () => {
  try {
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      throw new Error('Admin user not found. Run admin seeder first.');
    }

    const products = [
      {
        title: 'Fresh Tomatoes',
        description: 'Organic farm-fresh tomatoes, perfect for cooking and salads',
        category: 'veg',
        price: 40,
        unit: 'kg',
        stock: 100,
        imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea',
        images: [
          'https://images.unsplash.com/photo-1592924357228-91a4daadcfea',
          'https://images.unsplash.com/photo-1546470427-e26264be0b01',
        ],
        imageSource: 'unsplash',
        seller: admin._id,
        status: 'approved',
        isPublished: true,
        harvestDate: new Date('2025-11-10'),
        commissionRate: 20,
        tags: ['organic', 'fresh', 'vegetable'],
      },
      {
        title: 'Fresh Apples',
        description: 'Crispy Kashmiri apples, sweet and juicy',
        category: 'fruit',
        price: 150,
        unit: 'kg',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb',
        images: ['https://images.unsplash.com/photo-1568702846914-96b305d2aaeb'],
        imageSource: 'unsplash',
        seller: admin._id,
        status: 'approved',
        isPublished: true,
        commissionRate: 20,
        tags: ['fresh', 'fruit', 'sweet'],
      },
      {
        title: 'Basmati Rice',
        description: 'Premium aged basmati rice, long grain and aromatic',
        category: 'grain',
        price: 120,
        unit: 'kg',
        stock: 200,
        imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c',
        images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c'],
        imageSource: 'unsplash',
        seller: admin._id,
        status: 'approved',
        isPublished: true,
        commissionRate: 20,
        tags: ['premium', 'grain', 'basmati'],
      },
      {
        title: 'Fresh Milk',
        description: 'Pure cow milk from local dairy, fresh and nutritious',
        category: 'dairy',
        price: 60,
        unit: 'liter',
        stock: 80,
        imageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b',
        images: ['https://images.unsplash.com/photo-1563636619-e9143da7973b'],
        imageSource: 'unsplash',
        seller: admin._id,
        status: 'approved',
        isPublished: true,
        commissionRate: 20,
        tags: ['fresh', 'dairy', 'pure'],
      },
      {
        title: 'Fresh Onions',
        description: 'Farm-fresh onions, perfect for daily cooking',
        category: 'veg',
        price: 30,
        unit: 'kg',
        stock: 150,
        imageUrl: 'https://images.unsplash.com/photo-1518977822534-7049a61ee0c2',
        images: ['https://images.unsplash.com/photo-1518977822534-7049a61ee0c2'],
        imageSource: 'unsplash',
        seller: admin._id,
        status: 'approved',
        isPublished: true,
        commissionRate: 20,
        tags: ['fresh', 'vegetable'],
      },
    ];

    for (const productData of products) {
      const existingProduct = await Product.findOne({ title: productData.title });
      if (!existingProduct) {
        const product = new Product(productData);
        await product.save();
        console.log(`Product "${productData.title}" created`);
      } else {
        console.log(`Product "${productData.title}" already exists`);
      }
    }

    console.log('Products seeded successfully');
  } catch (error) {
    console.error('Error seeding products:', error);
    throw error;
  }
};

module.exports = seedProducts;

