import mongoose, { Schema, Document } from 'mongoose';

export interface IAmenity extends Document {
  name: string;
  icon: string; // Icon name from lucide-react or similar
  category?: string;
  isActive: boolean;
}

const AmenitySchema: Schema = new Schema({
  name: { type: String, required: true, unique: true },
  icon: { type: String, required: true },
  category: { type: String },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.models.Amenity || mongoose.model<IAmenity>('Amenity', AmenitySchema);
