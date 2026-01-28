import mongoose, { Schema, Document } from 'mongoose';
import { GroupMatchStatus } from '@/types';

export interface IGroupMatch extends Document {
  creator: mongoose.Types.ObjectId;
  venue: mongoose.Types.ObjectId;
  date: Date;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  sport: string;
  requiredPlayers: number;
  currentPlayers: number;
  players: mongoose.Types.ObjectId[];
  status: GroupMatchStatus;
  totalAmount: number;
  amountPerPlayer: number;
  booking?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const groupMatchSchema = new Schema<IGroupMatch>(
  {
    creator: {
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
    sport: {
      type: String,
      required: true,
      trim: true
    },
    requiredPlayers: {
      type: Number,
      required: true,
      min: 2
    },
    currentPlayers: {
      type: Number,
      default: 1,
      min: 1
    },
    players: [{
      type: Schema.Types.ObjectId,
      ref: 'User'
    }],
    status: {
      type: String,
      enum: Object.values(GroupMatchStatus),
      default: GroupMatchStatus.PENDING
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    amountPerPlayer: {
      type: Number,
      required: true,
      min: 0
    },
    booking: {
      type: Schema.Types.ObjectId,
      ref: 'Booking'
    }
  },
  {
    timestamps: true
  }
);

groupMatchSchema.index({ creator: 1 });
groupMatchSchema.index({ venue: 1 });
groupMatchSchema.index({ date: 1 });
groupMatchSchema.index({ status: 1 });
groupMatchSchema.index({ sport: 1 });
groupMatchSchema.index({ createdAt: -1 });

export default mongoose.model<IGroupMatch>('GroupMatch', groupMatchSchema);
