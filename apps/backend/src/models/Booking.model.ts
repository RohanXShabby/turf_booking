import mongoose, { Schema, Document } from 'mongoose';
import { BookingStatus } from '@/types';

export interface IBooking extends Document {
  user: mongoose.Types.ObjectId;
  venue: mongoose.Types.ObjectId;
  date: Date;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  totalAmount: number;
  status: BookingStatus;
  payment: mongoose.Types.ObjectId;
  groupMatch?: mongoose.Types.ObjectId;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    venue: {
      type: Schema.Types.ObjectId,
      ref: 'Venue',
      required: true
    },
    date: {
      type: Date,
      required: true
    },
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
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    status: {
      type: String,
      enum: Object.values(BookingStatus),
      default: BookingStatus.PENDING
    },
    payment: {
      type: Schema.Types.ObjectId,
      ref: 'Payment'
    },
    groupMatch: {
      type: Schema.Types.ObjectId,
      ref: 'GroupMatch'
    },
    notes: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Compound index to prevent double booking
bookingSchema.index(
  { venue: 1, date: 1, startTime: 1, endTime: 1 },
  { unique: true, partialFilterExpression: { status: { $ne: BookingStatus.CANCELLED } } }
);

bookingSchema.index({ user: 1 });
bookingSchema.index({ venue: 1 });
bookingSchema.index({ date: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ createdAt: -1 });

export default mongoose.model<IBooking>('Booking', bookingSchema);
