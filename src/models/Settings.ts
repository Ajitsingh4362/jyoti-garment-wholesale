import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  globalMoq: number;
  siteName: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  announcement: string;
  showAnnouncement: boolean;
}

const SettingsSchema = new Schema<ISettings>({
  globalMoq: { type: Number, default: 12 },
  siteName: { type: String, default: 'JYOTI GARMENTS' },
  whatsapp: { type: String, default: '917870863410' },
  phone: { type: String, default: '+91 78708 63410' },
  email: { type: String, default: 'jyotigarment@gmail.com' },
  address: { type: String, default: 'House No. 2154, Street No. 3, Kuldeep Nagar, Basti Jodhewal, Ludhiana, Punjab - 141007' },
  announcement: { type: String, default: 'Minimum Order: 1 Dozen | Factory Direct Pricing | Pan India Delivery' },
  showAnnouncement: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
