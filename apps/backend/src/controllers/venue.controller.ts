import { Response } from 'express';
import { Request, ApiResponse } from '@/types';
import Venue from '@models/Venue.model';

export const getVenues = async (req: Request, res: Response): Promise<void> => {
  try {
    const venues = await Venue.find({ status: 'active' }).populate('owner', 'name email');
    res.status(200).json({
      success: true,
      message: 'Venues fetched successfully',
      data: venues
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error fetching venues',
      error: error.message
    } as ApiResponse);
  }
};

export const getVenueById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const venue = await Venue.findById(id).populate('owner', 'name email');
    if (venue) {
      res.status(200).json({ success: true, data: venue } as ApiResponse);
    } else {
      res.status(404).json({ success: false, message: 'Venue not found' } as ApiResponse);
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error fetching venue',
      error: error.message
    } as ApiResponse);
  }
};

export const searchVenues = async (req: Request, res: Response): Promise<void> => {
  try {
    const { query, city, sport } = req.query;
    const filter: any = { status: 'active' };
    
    if (query) {
      filter.name = { $regex: query, $options: 'i' };
    }
    if (city) {
      filter['location.city'] = { $regex: city, $options: 'i' };
    }
    if (sport) {
      filter.sports = { $in: [sport] };
    }

    const venues = await Venue.find(filter).populate('owner', 'name email');
    res.status(200).json({ success: true, data: venues } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error searching venues',
      error: error.message
    } as ApiResponse);
  }
};

export const getVenueAvailability = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const venue = await Venue.findById(id);
    if (!venue) {
      res.status(404).json({ success: false, message: 'Venue not found' } as ApiResponse);
      return;
    }
    res.status(200).json({
      success: true,
      data: venue.timeSlots
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error fetching availability',
      error: error.message
    } as ApiResponse);
  }
};

