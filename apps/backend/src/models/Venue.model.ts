import mongoose, { Schema, Document } from 'mongoose';
import { VenueStatus, Location } from '@/types';

export interface IVenue extends Document {
  name: string;
  owner: mongoose.Types.ObjectId;
  description?: string;
  location: Location;
  sports: string[]; // ['football', 'basketball', etc.]
  amenities: string[]; // ['parking', 'changing_room', etc.]
  images: string[];
  pricing: {
    basePrice: number;
    peakPrice?: number;
    peakHours?: string[]; // ['18:00-22:00']
  };
  timeSlots: {
    startTime: string; // HH:mm
    endTime: string; // HH:mm
    price: number;
  }[];
  capacity: number;
  status: VenueStatus;
  rating: number;
  totalReviews: number;
  createdAt: Date;
  updatedAt: Date;
}

const locationSchema = new Schema({
  type: {
    type: String,
    enum: ['Point'],
    default: 'Point'
  },
  coordinates: {
    type: [Number],
    required: true,
    validate: {
      validator: (coords: number[]) => coords.length === 2,
      message: 'Coordinates must be [longitude, latitude]'
    }
  },
  address: String,
  city: String,
  state: String,
  zipCode: String,
  googleMapsUrl: String
}, { _id: false });

const venueSchema = new Schema<IVenue>(
  {
    name: {
      type: String,
      required: [true, 'Venue name is required'],
      trim: true
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    description: {
      type: String,
      trim: true
    },
    location: {
      type: locationSchema,
      required: true
    },
    sports: [{
      type: String,
      trim: true
    }],
    amenities: [{
      type: String,
      trim: true
    }],
    images: [{
      type: String
    }],
    pricing: {
      basePrice: {
        type: Number,
        required: true,
        min: 0
      },
      peakPrice: {
        type: Number,
        min: 0
      },
      peakHours: [String]
    },
    timeSlots: [{
      startTime: {
        type: String,
        required: true,
        match: /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/
      },
      endTime: {
        type: String,
        required: true,
        match: /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/
      },
      price: {
        type: Number,
        required: true,
        min: 0
      }
    }],
    capacity: {
      type: Number,
      required: true,
      min: 1
    },
    status: {
      type: String,
      enum: Object.values(VenueStatus),
      default: VenueStatus.ACTIVE
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    totalReviews: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// Geospatial index for location-based queries
venueSchema.index({ 'location': '2dsphere' });
venueSchema.index({ owner: 1 });
venueSchema.index({ status: 1 });
venueSchema.index({ sports: 1 });
venueSchema.index({ rating: -1 });

export default mongoose.model<IVenue>('Venue', venueSchema);
