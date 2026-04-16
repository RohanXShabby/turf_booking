import { Response } from 'express';
import { AuthRequest, ApiResponse } from '@/types';
import Venue from '@models/Venue.model';

export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Get all users endpoint' } as ApiResponse);
};

export const getUserById = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Get user by ID endpoint' } as ApiResponse);
};

export const updateUserStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Update user status endpoint' } as ApiResponse);
};

export const getAllVenues = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const venues = await Venue.find().populate('owner', 'name email');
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

export const createOrUpdateVenue = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const venueId = id || req.body._id || req.body.id;

    if (venueId) {
      // Update logic - remove id from body to avoid Mongoose errors
      const { id: _, _id: __, ...updateData } = req.body;
      const venue = await Venue.findByIdAndUpdate(
        venueId,
        { ...updateData },
        { new: true, runValidators: true }
      );

      if (!venue) {
        res.status(404).json({
          success: false,
          message: 'Venue not found'
        } as ApiResponse);
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Venue updated successfully',
        data: venue
      } as ApiResponse);
    } else {
      // Create logic
      const venueData = {
        ...req.body,
        owner: req.user?.id
      };

      const venue = await Venue.create(venueData);
      res.status(201).json({
        success: true,
        message: 'Venue created successfully',
        data: venue
      } as ApiResponse);
    }
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: 'Error processing venue',
      error: error.message
    } as ApiResponse);
  }
};

export const getAllBookings = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Get all bookings endpoint' } as ApiResponse);
};

export const getDashboardStats = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Get dashboard stats endpoint' } as ApiResponse);
};

export const updateSystemSettings = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Update system settings endpoint' } as ApiResponse);
};
