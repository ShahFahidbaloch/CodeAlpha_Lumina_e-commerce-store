const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/lumina';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB successfully at:', MONGO_URI.split('@').pop()); // Hide credentials if present
    await seedProducts();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

async function seedProducts() {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('Seeding products database with Mongoose...');
      
      const sampleProducts = [
        {
          title: 'Artisan Ceramic Mug',
          price: 38.00,
          description: 'A meticulously crafted ceramic mug sitting on a raw linen cloth. The glaze is a speckled bone white with subtle texture. The overall composition breathes calm, warm minimalism.',
          category: 'home',
          image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80',
            'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&q=80'
          ],
          colors: ['Bone White', 'Natural Sand', 'Charcoal'],
          sizes: ['Standard', 'Large'],
          details: ['Capacity: 12 oz', 'Speckled stoneware clay', 'Dishwasher and microwave safe', 'Hand-thrown in Portland, OR']
        },
        {
          title: 'Hinoki Wood Candle',
          price: 28.00,
          description: 'A single, hand-poured soy candle in a minimal frosted glass jar. The scent is infused with pure Japanese hinoki wood essential oils, evoking the atmosphere of a quiet forest atelier.',
          category: 'skincare',
          image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&q=80',
            'https://images.unsplash.com/photo-1602872030268-f99a9a3b68f0?w=600&q=80'
          ],
          colors: ['Natural Sand'],
          sizes: ['8 oz', '12 oz'],
          details: ['Burn time: 50 hours', '100% natural soy wax', 'Eco-friendly wooden wick', 'Infused with organic hinoki essential oils']
        },
        {
          title: 'Komorebi Ceramic Vase',
          price: 85.00,
          description: 'Hand-thrown stoneware vase with a matte beige finish, designed to rest elegantly on a shelf or dining table. Perfect for single botanical stems or simple arrangements.',
          category: 'home',
          image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&q=80',
            'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&q=80'
          ],
          colors: ['Natural Sand', 'Stone Grey'],
          sizes: ['Standard'],
          details: ['Height: 9.5 inches', 'Stoneware with matte textured glaze', 'Waterproof interior coating', 'Individually unique markings']
        },
        {
          title: 'Dusk Linen Throw',
          price: 120.00,
          description: 'A softly textured natural linen throw blanket draped casually over a chair. Sourced from high-grade Belgian flax and pre-washed for exceptional tactility.',
          category: 'home',
          image: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1582966772680-860e372bb558?w=600&q=80',
            'https://images.unsplash.com/photo-1528938102132-4a9276b8e320?w=600&q=80'
          ],
          colors: ['Oatmeal', 'Sage', 'Charcoal'],
          sizes: ['Standard', 'Large'],
          details: ['Dimensions: 60" x 80"', '100% Belgian linen flax', 'Fringed hem detail', 'Breathable and hypoallergenic']
        },
        {
          title: 'Asari Oak Board',
          price: 65.00,
          description: 'An artisanal, hand-carved white oak serving board. Designed with organic, asymmetrical lines that highlight the wood grain and add raw texture to table presentations.',
          category: 'home',
          image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600&q=80'
          ],
          colors: ['Oak'],
          sizes: ['Standard'],
          details: ['Material: Sustainable white oak', 'Finished with organic food-safe oil', 'Integrated hanging loop', 'Length: 16 inches']
        },
        {
          title: 'Aura Brass Censer',
          price: 45.00,
          description: 'A sleek, circular brass incense holder. Elevates any space with a minimalist silhouette. Beautifully ages with a natural patina.',
          category: 'accessories',
          image: 'https://images.unsplash.com/photo-1540324155974-75228287a4c5?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1540324155974-75228287a4c5?w=600&q=80'
          ],
          colors: ['Brass'],
          sizes: ['Standard'],
          details: ['Solid cast brass construction', 'Catches falling ash cleanly', 'Accommodates standard stick incense', 'Dimensions: 3" diameter']
        },
        {
          title: 'Everyday Linen Shirt',
          price: 125.00,
          description: 'A perfectly tailored button-down shirt. Breathable, relaxed, and constructed with high-density linen stitching that grows softer with each wear.',
          category: 'apparel',
          image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
            'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80'
          ],
          colors: ['Bone White', 'Sage', 'Charcoal'],
          sizes: ['S', 'M', 'L', 'XL'],
          details: ['100% Organic certified linen', 'Natural shell buttons', 'Pre-shrunk fabric', 'Consciously made in Portugal']
        },
        {
          title: 'Botanical Night Oil',
          price: 68.00,
          description: 'A luxurious night serum formulated with cold-pressed rosehip seed, jojoba, and sandalwood oils to repair, hydrate, and restore skin elasticity overnight.',
          category: 'skincare',
          image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80'
          ],
          colors: ['Natural Sand'],
          sizes: ['30ml'],
          details: ['100% Organic certified botanicals', 'Cold-pressed extraction', 'No synthetic fragrances', 'Vegan and cruelty-free']
        },
        {
          title: 'Merino Wool Beanie',
          price: 48.00,
          description: 'A cozy knit beanie made from extrafine merino wool. Designed to shield you from the elements while providing a breathable and warm fit.',
          category: 'apparel',
          image: 'https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?w=600&q=80'
          ],
          colors: ['Charcoal', 'Oatmeal', 'Sage'],
          sizes: ['One Size'],
          details: ['100% Extrafine Merino wool', 'Ribbed knit pattern', 'Fold-over adjustable cuff', 'Made ethically in Italy']
        },
        {
          title: 'French Clay Face Mask',
          price: 35.00,
          description: 'A detoxifying green clay powder that draws out impurities and refines skin texture. Mix with water or floral mist for a spa-like self-care ritual.',
          category: 'skincare',
          image: 'https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=600&q=80'
          ],
          colors: ['Natural Sand'],
          sizes: ['60g'],
          details: ['Ingredients: 100% Sun-dried French green clay', 'Rich in natural silica and magnesium', 'Preservative-free powder', 'Yields 12-15 applications']
        },
        {
          title: 'Leather Cord Organizer',
          price: 22.00,
          description: 'A simple snap organizer to clean up charger cables. Crafted from vegetable-tanned leather scraps from our workshop to minimize waste.',
          category: 'accessories',
          image: 'https://images.unsplash.com/photo-1627124357773-41319db73456?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1627124357773-41319db73456?w=600&q=80'
          ],
          colors: ['Charcoal', 'Oatmeal'],
          sizes: ['Set of 3'],
          details: ['Vegetable-tanned full-grain leather', 'Solid brass heavy snap button', 'Keeps travel cords tangle-free', 'Hand-stitched burnished edges']
        },
        {
          title: 'Linen Market Tote',
          price: 58.00,
          description: 'An oversized, structural linen tote bag for daily errands, market visits, or beach escapes. Includes double-stitched straps for extra reinforcement.',
          category: 'accessories',
          image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80',
          images: [
            'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80'
          ],
          colors: ['Oatmeal', 'Charcoal'],
          sizes: ['Standard'],
          details: ['Dimensions: 18" W x 16" H x 6" D', 'Heavyweight pre-washed linen canvas', 'Interior pocket for keys/phone', 'Capacity: Up to 35 lbs']
        }
      ];

      await Product.insertMany(sampleProducts);
      console.log('Seeded products database successfully.');
    } else {
      console.log('Database already seeded with products.');
    }
  } catch (err) {
    console.error('Failed to seed products:', err);
  }
}

module.exports = mongoose.connection;
