const Config = require('../models/Config');

const seedConfig = async () => {
  try {
    const configs = [
      {
        key: 'PRODUCT_CATEGORIES',
        value: [
          {
            id: 'veg',
            name: 'Vegetables',
            icon: '🥬',
            imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea',
            order: 1,
          },
          {
            id: 'fruit',
            name: 'Fruits',
            icon: '🍎',
            imageUrl: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb',
            order: 2,
          },
          {
            id: 'grain',
            name: 'Grains',
            icon: '🌾',
            imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c',
            order: 3,
          },
          {
            id: 'dairy',
            name: 'Dairy',
            icon: '🥛',
            imageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b',
            order: 4,
          },
        ],
        category: 'products',
        dataType: 'array',
        isPublic: true,
        description: 'Product categories',
      },
      {
        key: 'DELIVERY_CONFIG',
        value: {
          minimumCharge: 40,
          freeDeliveryAbove: 500,
          deliverySlots: ['9AM-12PM', '12PM-3PM', '3PM-6PM', '6PM-9PM'],
        },
        category: 'orders',
        dataType: 'object',
        isPublic: true,
        description: 'Delivery configuration',
      },
      {
        key: 'COMMISSION_RATES',
        value: {
          farmerProductSale: 20,
          jobPosting: 10,
          minCommission: 5,
          maxCommission: 1000,
        },
        category: 'platform',
        dataType: 'object',
        isPublic: false,
        description: 'Commission rates',
      },
      {
        key: 'WORK_TYPES',
        value: [
          { id: 'harvest', name: 'Harvesting', icon: '🌾' },
          { id: 'plow', name: 'Plowing', icon: '🚜' },
          { id: 'irrigation', name: 'Irrigation', icon: '💧' },
          { id: 'sowing', name: 'Sowing', icon: '🌱' },
          { id: 'pesticide', name: 'Pesticide Spraying', icon: '🧴' },
        ],
        category: 'jobs',
        dataType: 'array',
        isPublic: true,
        description: 'Work types for jobs',
      },
      {
        key: 'WALLET_CONFIG',
        value: {
          referralBonus: 50,
          minBalance: 0,
          maxBalance: 100000,
          enabled: true,
        },
        category: 'wallet',
        dataType: 'object',
        isPublic: true,
        description: 'Wallet configuration',
      },
      {
        key: 'KYC_CONFIG',
        value: {
          requiredForSelling: true,
          requiredForHiring: true,
          requiredForWorking: true,
          documentTypes: ['aadhar', 'pan', 'passport', 'driving_license'],
          autoApproval: false,
        },
        category: 'kyc',
        dataType: 'object',
        isPublic: true,
        description: 'KYC configuration',
      },
      {
        key: 'ORDER_STATUSES',
        value: [
          { key: 'pending', label: 'Pending', color: '#FFC107' },
          { key: 'confirmed', label: 'Confirmed', color: '#2196F3' },
          { key: 'out_for_delivery', label: 'Out for Delivery', color: '#FF9800' },
          { key: 'delivered', label: 'Delivered', color: '#4CAF50' },
          { key: 'cancelled', label: 'Cancelled', color: '#F44336' },
        ],
        category: 'orders',
        dataType: 'array',
        isPublic: true,
        description: 'Order statuses',
      },
    ];

    for (const configData of configs) {
      let config = await Config.findOne({ key: configData.key });
      if (!config) {
        config = new Config(configData);
        await config.save();
        console.log(`Config ${configData.key} created`);
      } else {
        console.log(`Config ${configData.key} already exists`);
      }
    }

    console.log('Configuration seeded successfully');
  } catch (error) {
    console.error('Error seeding config:', error);
    throw error;
  }
};

module.exports = seedConfig;

