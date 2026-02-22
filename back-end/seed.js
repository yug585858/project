import mongoose from 'mongoose';
import Product from './models/products.model.js';
import { DB_URI } from './config/env.config.js';

const seedProducts = [
  {
    name: 'Premium Leather Jacket',
    description: 'High-quality leather jacket perfect for all seasons. Comfortable and durable.',
    price: 120,
    image: ['https://via.placeholder.com/300?text=Leather+Jacket'],
    category: 'Jackets',
    subCategory: 'Outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    bestseller: true
  },
  {
    name: 'Classic Cotton T-Shirt',
    description: 'Soft and breathable cotton t-shirt for everyday wear.',
    price: 25,
    image: ['https://via.placeholder.com/300?text=Cotton+T-Shirt'],
    category: 'T-Shirts',
    subCategory: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    bestseller: true
  },
  {
    name: 'Slim Fit Denim Jeans',
    description: 'Trendy slim fit denim jeans with great comfort and style.',
    price: 59,
    image: ['https://via.placeholder.com/300?text=Denim+Jeans'],
    category: 'Jeans',
    subCategory: 'Bottoms',
    sizes: ['28', '30', '32', '34', '36'],
    bestseller: false
  },
  {
    name: 'Elegant Summer Dress',
    description: 'Light and airy summer dress perfect for hot days.',
    price: 89,
    image: ['https://via.placeholder.com/300?text=Summer+Dress'],
    category: 'Dresses',
    subCategory: 'Womenswear',
    sizes: ['XS', 'S', 'M', 'L'],
    bestseller: true
  },
  {
    name: 'Wool Sweater',
    description: 'Cozy wool sweater ideal for cold weather.',
    price: 75,
    image: ['https://via.placeholder.com/300?text=Wool+Sweater'],
    category: 'Sweaters',
    subCategory: 'Tops',
    sizes: ['S', 'M', 'L', 'XL'],
    bestseller: false
  },
  {
    name: 'Casual Canvas Shoes',
    description: 'Comfortable and stylish canvas shoes for daily use.',
    price: 45,
    image: ['https://via.placeholder.com/300?text=Canvas+Shoes'],
    category: 'Shoes',
    subCategory: 'Footwear',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    bestseller: true
  },
  {
    name: 'Formal Business Shirt',
    description: 'Professional white business shirt perfect for work.',
    price: 65,
    image: ['https://via.placeholder.com/300?text=Business+Shirt'],
    category: 'Shirts',
    subCategory: 'Formal',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestseller: false
  },
  {
    name: 'Vintage Band T-Shirt',
    description: 'Retro band t-shirt with classic graphic design.',
    price: 35,
    image: ['https://via.placeholder.com/300?text=Band+T-Shirt'],
    category: 'Graphic Tees',
    subCategory: 'Tops',
    sizes: ['S', 'M', 'L', 'XL'],
    bestseller: true
  },
  {
    name: 'Athletic Sports Shorts',
    description: 'Breathable shorts designed for sports and fitness activities.',
    price: 40,
    image: ['https://via.placeholder.com/300?text=Sports+Shorts'],
    category: 'Shorts',
    subCategory: 'Sportswear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bestseller: false
  },
  {
    name: 'Designer Sunglasses',
    description: 'UV protection designer sunglasses for style and comfort.',
    price: 150,
    image: ['https://via.placeholder.com/300?text=Sunglasses'],
    category: 'Accessories',
    subCategory: 'Eyewear',
    sizes: ['One Size'],
    bestseller: true
  },
  {
    name: 'Comfortable Cargo Pants',
    description: 'Multi-pocket cargo pants with comfortable fit.',
    price: 70,
    image: ['https://via.placeholder.com/300?text=Cargo+Pants'],
    category: 'Pants',
    subCategory: 'Bottoms',
    sizes: ['28', '30', '32', '34', '36', '38'],
    bestseller: false
  },
  {
    name: 'Silk Evening Gown',
    description: 'Elegant silk gown perfect for special occasions.',
    price: 250,
    image: ['https://via.placeholder.com/300?text=Evening+Gown'],
    category: 'Gowns',
    subCategory: 'Formal Wear',
    sizes: ['XS', 'S', 'M', 'L'],
    bestseller: true
  },
  {
    name: 'Lightweight Hoodie',
    description: 'Perfect hoodie for layering and casual comfort.',
    price: 55,
    image: ['https://via.placeholder.com/300?text=Hoodie'],
    category: 'Hoodies',
    subCategory: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bestseller: false
  },
  {
    name: 'Premium Polo Shirt',
    description: 'Classic polo shirt in premium quality fabric.',
    price: 48,
    image: ['https://via.placeholder.com/300?text=Polo+Shirt'],
    category: 'Polos',
    subCategory: 'Tops',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bestseller: true
  },
  {
    name: 'Trendy Wind Breaker',
    description: 'Lightweight windbreaker for outdoor activities.',
    price: 85,
    image: ['https://via.placeholder.com/300?text=Wind+Breaker'],
    category: 'Jackets',
    subCategory: 'Outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    bestseller: false
  },
  {
    name: 'Thermal Leggings',
    description: 'Warm thermal leggings for cold weather comfort.',
    price: 42,
    image: ['https://via.placeholder.com/300?text=Thermal+Leggings'],
    category: 'Leggings',
    subCategory: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    bestseller: true
  },
  {
    name: 'Casual Linen Shirt',
    description: 'Breathable linen shirt perfect for summer style.',
    price: 58,
    image: ['https://via.placeholder.com/300?text=Linen+Shirt'],
    category: 'Linen',
    subCategory: 'Tops',
    sizes: ['S', 'M', 'L', 'XL'],
    bestseller: false
  },
  {
    name: 'Sports Running Shoes',
    description: 'High-performance running shoes with advanced cushioning.',
    price: 130,
    image: ['https://via.placeholder.com/300?text=Running+Shoes'],
    category: 'Athletic Shoes',
    subCategory: 'Footwear',
    sizes: ['6', '7', '8', '9', '10', '11', '12', '13'],
    bestseller: true
  },
  {
    name: 'Casual Chino Pants',
    description: 'Smart casual chino pants for any occasion.',
    price: 62,
    image: ['https://via.placeholder.com/300?text=Chino+Pants'],
    category: 'Chinos',
    subCategory: 'Bottoms',
    sizes: ['28', '30', '32', '34', '36'],
    bestseller: false
  },
  {
    name: 'Premium Leather Belt',
    description: 'Classic leather belt with quality buckle.',
    price: 38,
    image: ['https://via.placeholder.com/300?text=Leather+Belt'],
    category: 'Belts',
    subCategory: 'Accessories',
    sizes: ['One Size'],
    bestseller: true
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(DB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products (optional)
    // await Product.deleteMany({});
    // console.log('Cleared existing products');

    // Insert seed products
    const result = await Product.insertMany(seedProducts);
    console.log(`✅ Successfully added ${result.length} products to database`);

    result.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price} (${product.category})`);
    });

    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
