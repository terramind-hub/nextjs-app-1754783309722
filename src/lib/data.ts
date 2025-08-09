import { Product } from '@/types/product';
import { Order } from '@/types/order';
import { User } from '@/types/auth';

// Categories
export const categories = [
  { id: '1', name: 'Electronics', slug: 'electronics' },
  { id: '2', name: 'Clothing', slug: 'clothing' },
  { id: '3', name: 'Books', slug: 'books' },
  { id: '4', name: 'Home & Garden', slug: 'home-garden' },
  { id: '5', name: 'Sports', slug: 'sports' },
  { id: '6', name: 'Beauty', slug: 'beauty' },
];

// Products
export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life.',
    price: 199.99,
    originalPrice: 249.99,
    category: 'Electronics',
    categoryId: '1',
    image: '/images/headphones.jpg',
    images: ['/images/headphones.jpg', '/images/headphones-2.jpg'],
    inStock: true,
    stock: 25,
    rating: 4.5,
    reviewCount: 128,
    tags: ['wireless', 'bluetooth', 'noise-cancelling'],
    features: ['30-hour battery', 'Active noise cancellation', 'Quick charge', 'Wireless'],
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Weight': '250g',
      'Warranty': '2 years'
    }
  },
  {
    id: '2',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt in various colors.',
    price: 29.99,
    originalPrice: 39.99,
    category: 'Clothing',
    categoryId: '2',
    image: '/images/tshirt.jpg',
    images: ['/images/tshirt.jpg', '/images/tshirt-blue.jpg', '/images/tshirt-black.jpg'],
    inStock: true,
    stock: 50,
    rating: 4.2,
    reviewCount: 89,
    tags: ['organic', 'cotton', 'sustainable'],
    features: ['100% organic cotton', 'Pre-shrunk', 'Machine washable', 'Eco-friendly'],
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Regular',
      'Care': 'Machine wash cold',
      'Origin': 'Fair Trade Certified'
    }
  },
  {
    id: '3',
    name: 'JavaScript: The Complete Guide',
    description: 'Comprehensive guide to modern JavaScript programming with practical examples.',
    price: 49.99,
    originalPrice: 59.99,
    category: 'Books',
    categoryId: '3',
    image: '/images/js-book.jpg',
    images: ['/images/js-book.jpg'],
    inStock: true,
    stock: 15,
    rating: 4.8,
    reviewCount: 234,
    tags: ['programming', 'javascript', 'web-development'],
    features: ['800+ pages', 'Modern ES6+', 'Practical examples', 'Online resources'],
    specifications: {
      'Pages': '856',
      'Publisher': 'Tech Books Publishing',
      'Edition': '3rd Edition',
      'Language': 'English'
    }
  },
  {
    id: '4',
    name: 'Smart Garden Watering System',
    description: 'Automated watering system with smartphone app control and weather monitoring.',
    price: 149.99,
    originalPrice: 199.99,
    category: 'Home & Garden',
    categoryId: '4',
    image: '/images/watering-system.jpg',
    images: ['/images/watering-system.jpg', '/images/watering-app.jpg'],
    inStock: true,
    stock: 8,
    rating: 4.3,
    reviewCount: 67,
    tags: ['smart-home', 'gardening', 'automation'],
    features: ['App control', 'Weather monitoring', 'Timer scheduling', 'Water-efficient'],
    specifications: {
      'Coverage': 'Up to 20 plants',
      'Connectivity': 'WiFi',
      'Battery': 'Rechargeable lithium',
      'Compatibility': 'iOS/Android'
    }
  },
  {
    id: '5',
    name: 'Professional Yoga Mat',
    description: 'Non-slip yoga mat with superior grip and cushioning for all yoga practices.',
    price: 79.99,
    originalPrice: 99.99,
    category: 'Sports',
    categoryId: '5',
    image: '/images/yoga-mat.jpg',
    images: ['/images/yoga-mat.jpg', '/images/yoga-mat-purple.jpg'],
    inStock: true,
    stock: 32,
    rating: 4.6,
    reviewCount: 156,
    tags: ['yoga', 'fitness', 'non-slip'],
    features: ['6mm thickness', 'Non-slip surface', 'Eco-friendly', 'Carrying strap'],
    specifications: {
      'Dimensions': '183cm x 61cm x 6mm',
      'Material': 'Natural rubber',
      'Weight': '2.5kg',
      'Care': 'Wipe clean'
    }
  },
  {
    id: '6',
    name: 'Vitamin C Serum',
    description: 'Brightening vitamin C serum with hyaluronic acid for radiant skin.',
    price: 34.99,
    originalPrice: 44.99,
    category: 'Beauty',
    categoryId: '6',
    image: '/images/vitamin-c-serum.jpg',
    images: ['/images/vitamin-c-serum.jpg'],
    inStock: true,
    stock: 18,
    rating: 4.4,
    reviewCount: 203,
    tags: ['skincare', 'vitamin-c', 'anti-aging'],
    features: ['20% Vitamin C', 'Hyaluronic acid', 'Antioxidant protection', 'Dermatologist tested'],
    specifications: {
      'Volume': '30ml',
      'Key Ingredients': 'Vitamin C, Hyaluronic Acid',
      'Skin Type': 'All skin types',
      'Usage': 'Morning application'
    }
  }
];

// Users
export const users: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    role: 'customer',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    role: 'customer',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: '3',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];

// Orders
export const orders: Order[] = [
  {
    id: '1',
    userId: '1',
    status: 'delivered',
    total: 229.98,
    subtotal: 229.98,
    tax: 0,
    shipping: 0,
    items: [
      {
        id: '1',
        productId: '1',
        name: 'Wireless Bluetooth Headphones',
        price: 199.99,
        quantity: 1,
        image: '/images/headphones.jpg'
      },
      {
        id: '2',
        productId: '2',
        name: 'Organic Cotton T-Shirt',
        price: 29.99,
        quantity: 1,
        image: '/images/tshirt.jpg'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'US'
    },
    paymentMethod: 'card',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '2',
    userId: '2',
    status: 'processing',
    total: 149.99,
    subtotal: 149.99,
    tax: 0,
    shipping: 0,
    items: [
      {
        id: '3',
        productId: '4',
        name: 'Smart Garden Watering System',
        price: 149.99,
        quantity: 1,
        image: '/images/watering-system.jpg'
      }
    ],
    shippingAddress: {
      name: 'Jane Smith',
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'US'
    },
    paymentMethod: 'card',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  }
];

// Reviews
export const reviews = [
  {
    id: '1',
    productId: '1',
    userId: '1',
    userName: 'John Doe',
    rating: 5,
    title: 'Excellent sound quality!',
    comment: 'These headphones exceeded my expectations. The noise cancellation is fantastic and the battery life is as advertised.',
    createdAt: new Date('2024-01-25'),
    verified: true
  },
  {
    id: '2',
    productId: '1',
    userId: '2',
    userName: 'Jane Smith',
    rating: 4,
    title: 'Great headphones, minor issues',
    comment: 'Overall very happy with the purchase. Sound quality is great, but the fit could be more comfortable for long sessions.',
    createdAt: new Date('2024-02-01'),
    verified: true
  },
  {
    id: '3',
    productId: '2',
    userId: '1',
    userName: 'John Doe',
    rating: 4,
    title: 'Comfortable and sustainable',
    comment: 'Love the organic cotton material. Very comfortable to wear and feels good knowing it\'s environmentally friendly.',
    createdAt: new Date('2024-01-30'),
    verified: true
  }
];

// Inventory
export const inventory = [
  { productId: '1', stock: 25, reserved: 2, available: 23 },
  { productId: '2', stock: 50, reserved: 5, available: 45 },
  { productId: '3', stock: 15, reserved: 1, available: 14 },
  { productId: '4', stock: 8, reserved: 1, available: 7 },
  { productId: '5', stock: 32, reserved: 3, available: 29 },
  { productId: '6', stock: 18, reserved: 2, available: 16 }
];

// Export aliases to avoid import name conflicts
export { categories as seedCategories };
export { products as seedProducts };
export { users as seedUsers };
export { orders as seedOrders };
export { reviews as seedReviews };
export { inventory as seedInventory };