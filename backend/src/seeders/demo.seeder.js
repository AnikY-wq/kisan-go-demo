const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

const seedDemoUsers = async () => {
  try {
    const demoUsers = [
      {
        phone: '+919876543210',
        name: 'John Consumer',
        email: 'consumer@example.com',
        role: 'consumer',
        kycStatus: 'not_started',
      },
      {
        phone: '+919876543211',
        name: 'Farmer Raj',
        email: 'farmer@example.com',
        role: 'farmer',
        kycStatus: 'approved',
        kycVerified: true,
      },
      {
        phone: '+919876543212',
        name: 'Worker Kumar',
        email: 'worker@example.com',
        role: 'worker',
        kycStatus: 'approved',
        kycVerified: true,
      },
    ];

    for (const userData of demoUsers) {
      let user = await User.findOne({ phone: userData.phone });
      if (!user) {
        user = new User(userData);
        await user.save();
        console.log(`Demo user "${userData.name}" created`);
      }
    }

    console.log('Demo users seeded successfully');
  } catch (error) {
    console.error('Error seeding demo users:', error);
    throw error;
  }
};

const seedDemoOrders = async () => {
  try {
    const consumer = await User.findOne({ role: 'consumer' });
    const products = await Product.find({ isPublished: true }).limit(3);

    if (!consumer || products.length === 0) {
      console.log('Skipping demo orders - consumer or products not found');
      return;
    }

    const orderStatuses = ['pending', 'confirmed', 'out_for_delivery', 'delivered', 'cancelled'];

    for (let i = 0; i < 10; i++) {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      const subtotal = randomProduct.price * quantity;
      const deliveryCharge = subtotal >= 500 ? 0 : 40;
      const total = subtotal + deliveryCharge;

      // Generate orderId before creating the order
      const timestamp = Date.now().toString(36).toUpperCase();
      const random = Math.random().toString(36).substr(2, 5).toUpperCase();
      const orderId = `KG${timestamp}${random}`;

      const order = new Order({
        orderId,
        user: consumer._id,
        items: [
          {
            product: randomProduct._id,
            productSnapshot: {
              title: randomProduct.title,
              imageUrl: randomProduct.imageUrl,
              category: randomProduct.category,
            },
            quantity,
            price: randomProduct.price,
            seller: randomProduct.seller,
            commission: {
              rate: randomProduct.commissionRate,
              amount: (subtotal * randomProduct.commissionRate) / 100,
            },
          },
        ],
        subtotal,
        deliveryCharge,
        total,
        deliveryAddress: {
          name: 'John Consumer',
          phone: consumer.phone,
          addressLine1: '123 Demo Street',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
        },
        paymentMethod: i % 2 === 0 ? 'COD' : 'ONLINE',
        paymentStatus: i % 2 === 0 ? 'pending' : 'completed',
        status: orderStatuses[i % orderStatuses.length],
      });

      order.calculateCommissions();
      await order.save();
    }

    console.log('Demo orders seeded successfully');
  } catch (error) {
    console.error('Error seeding demo orders:', error);
    throw error;
  }
};

module.exports = { seedDemoUsers, seedDemoOrders };

