export interface Location {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface Venue {
  _id: string;
  name: string;
  owner: string;
  description?: string;
  location: Location;
  sports: string[];
  amenities: string[];
  images: string[];
  pricing: {
    basePrice: number;
    peakPrice?: number;
    peakHours?: string[];
  };
  timeSlots: {
    startTime: string;
    endTime: string;
    price: number;
  }[];
  capacity: number;
  status: 'active' | 'inactive' | 'suspended';
  rating: number;
  totalReviews: number;
  createdAt: string;
  updatedAt: string;
  type: string;
}

export interface VenueSearchParams {
  latitude?: number;
  longitude?: number;
  radius?: number; // in km
  sport?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  page?: number;
  limit?: number;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  price: number;
  isAvailable: boolean;
}

export interface VenueAvailability {
  date: string;
  slots: TimeSlot[];
}
