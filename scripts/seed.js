// Run: node scripts/seed.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://rangila:Ajit12345@jyotigarments.kjesb8h.mongodb.net/jyoti-wholesale?retryWrites=true&w=majority&appName=jyotigarments';

const UserSchema = new mongoose.Schema({
  name: String, email: { type: String, unique: true, lowercase: true },
  password: String, role: { type: String, default: 'user' }, addresses: Array,
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  name: String, slug: { type: String, unique: true }, description: String,
  price: Number, discountPrice: Number, category: String,
  sizes: [String], colors: [String], stock: Number, moq: { type: Number, default: 12 },
  images: [String], featured: Boolean, newArrival: Boolean,
  ratings: { type: Number, default: 0 }, numReviews: { type: Number, default: 0 },
}, { timestamps: true });

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('✅ Connected to MongoDB');

  const User = mongoose.models.User || mongoose.model('User', UserSchema);
  const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

  // Admin user
  const adminEmail = 'ajit.singh4362@gmail.com';
  const adminPassword = 'Ajit@123';
  const hashed = await bcrypt.hash(adminPassword, 12);

  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    existing.role = 'admin';
    existing.password = hashed;
    await existing.save();
    console.log(`✅ Admin updated: ${adminEmail}`);
  } else {
    await User.create({ name: 'Ajit Singh', email: adminEmail, password: hashed, role: 'admin' });
    console.log(`✅ Admin created: ${adminEmail}`);
  }

  // Sample wholesale products
  const products = [
    { name: 'Premium Bomber Jacket', slug: 'premium-bomber-jacket-001', description: 'High quality bomber jacket with stripe collar and cuffs. Perfect for retail. Available in bulk.', price: 850, discountPrice: 699, category: 'Jackets', sizes: ['S','M','L','XL','XXL'], colors: ['Navy','Black','Olive','White'], stock: 500, moq: 12, images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600'], featured: true, newArrival: true, ratings: 4.8, numReviews: 34 },
    { name: 'Cotton Kurta Set', slug: 'cotton-kurta-set-001', description: 'Premium cotton kurta set. Breathable fabric, perfect for festive and casual wear.', price: 450, discountPrice: 380, category: 'Kurtas', sizes: ['S','M','L','XL','XXL'], colors: ['White','Beige','Blue','Pink'], stock: 800, moq: 12, images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600'], featured: true, newArrival: false, ratings: 4.6, numReviews: 58 },
    { name: 'Slim Fit Stretch Jeans', slug: 'slim-fit-stretch-jeans-001', description: 'Modern slim fit jeans with stretch fabric for comfort. Fast-moving wholesale item.', price: 650, discountPrice: 520, category: 'Jeans', sizes: ['28','30','32','34','36','38'], colors: ['Dark Blue','Black','Light Blue'], stock: 600, moq: 12, images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600'], featured: true, newArrival: false, ratings: 4.5, numReviews: 42 },
    { name: 'Kids Ethnic Sherwani', slug: 'kids-ethnic-sherwani-001', description: 'Adorable sherwani set for kids. Perfect for weddings and festivals. High demand item.', price: 350, discountPrice: 280, category: 'Kids', sizes: ['2Y','4Y','6Y','8Y','10Y','12Y'], colors: ['Cream','Peach','Golden'], stock: 300, moq: 12, images: ['https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600'], featured: true, newArrival: true, ratings: 4.7, numReviews: 29 },
    { name: 'Classic Formal Shirt', slug: 'classic-formal-shirt-001', description: '100% cotton formal shirt. Wrinkle resistant. Best seller for office and formal occasions.', price: 380, discountPrice: 299, category: 'Shirts', sizes: ['S','M','L','XL','XXL','2XL'], colors: ['White','Light Blue','Beige'], stock: 1000, moq: 24, images: ['https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600'], featured: false, newArrival: false, ratings: 4.4, numReviews: 67 },
    { name: 'Winter Quilted Jacket', slug: 'winter-quilted-jacket-001', description: 'Warm quilted winter jacket with premium insulation. High demand in North India.', price: 1200, discountPrice: 950, category: 'Winter Wear', sizes: ['S','M','L','XL','XXL'], colors: ['Black','Navy','Dark Green'], stock: 250, moq: 12, images: ['https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600'], featured: false, newArrival: true, ratings: 4.9, numReviews: 18 },
  ];

  for (const p of products) {
    const exists = await Product.findOne({ slug: p.slug });
    if (!exists) {
      await Product.create(p);
      console.log(`✅ Product: ${p.name}`);
    } else {
      console.log(`ℹ️  Exists: ${p.name}`);
    }
  }

  console.log('\n🎉 Seeding complete!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  process.exit(0);
}

seed().catch(err => { console.error('Error:', err.message); process.exit(1); });
