import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  sizes: string[];
  colors: string[];
  stock: number;
  moq: number; // Minimum Order Quantity
  images: string[];
  featured: boolean;
  newArrival: boolean;
  ratings: number;
  numReviews: number;
  reviews: {
    user: mongoose.Types.ObjectId;
    name: string;
    rating: number;
    comment: string;
    createdAt: Date;
  }[];
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0 },
    category: {
      type: String,
      required: true,
      // Wholesale categories — NO ladies items
      enum: ['Men', 'Kids', 'Jackets', 'Shirts', 'T-Shirts', 'Jeans', 'Kurtas', 'Ethnic Wear', 'Casual Wear', 'Winter Wear', 'Sportswear'],
    },
    sizes: [String],
    colors: [String],
    stock: { type: Number, required: true, default: 0 },
    moq: { type: Number, default: 12 }, // Default MOQ = 1 dozen
    images: [String],
    featured: { type: Boolean, default: false },
    newArrival: { type: Boolean, default: false },
    ratings: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    reviews: [{
      user: { type: Schema.Types.ObjectId, ref: 'User' },
      name: String,
      rating: { type: Number, required: true },
      comment: String,
      createdAt: { type: Date, default: Date.now },
    }],
  },
  { timestamps: true }
);

ProductSchema.index({ name: 'text', description: 'text', category: 'text' });
export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
