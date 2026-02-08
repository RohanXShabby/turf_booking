import { Response } from 'express';
import { Request, ApiResponse } from '@/types';

// Sample data for initial integration
const SAMPLE_VENUES = [
  {
    id: '1',
    name: 'Green Field Arena',
    location: { address: 'Sector 62, Noida', city: 'Noida' },
    sports: ['Football', 'Cricket'],
    rating: 4.5,
    pricing: { basePrice: 1200 },
    images: ['https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=500']
  },
  {
    id: '2',
    name: 'Blue Sky Turf',
    location: { address: 'Indirapuram, Ghaziabad', city: 'Ghaziabad' },
    sports: ['Football'],
    rating: 4.2,
    pricing: { basePrice: 1000 },
    images: ['https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&q=80&w=500']
  }
];

export const getVenues = async (req: Request, res: Response): Promise<void> => {
  res.status(200).json({
    success: true,
    message: 'Venues fetched successfully',
    data: SAMPLE_VENUES
  } as ApiResponse);
};

export const getVenueById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const venue = SAMPLE_VENUES.find(v => v.id === id);
  if (venue) {
    res.status(200).json({ success: true, data: venue } as ApiResponse);
  } else {
    res.status(404).json({ success: false, message: 'Venue not found' } as ApiResponse);
  }
};

export const searchVenues = async (req: Request, res: Response): Promise<void> => {
  res.status(200).json({ success: true, data: SAMPLE_VENUES } as ApiResponse);
};

export const getVenueAvailability = async (req: Request, res: Response): Promise<void> => {
  res.status(200).json({
    success: true,
    data: [
      { startTime: '06:00', endTime: '07:00', isAvailable: true, price: 1000 },
      { startTime: '07:00', endTime: '08:00', isAvailable: false, price: 1000 }
    ]
  } as ApiResponse);
};
