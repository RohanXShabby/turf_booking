import { Response } from 'express';
import Venue from '@models/Venue.model';
import User from '@models/User.model';
import Booking from '@models/Booking.model';
import Amenity from '@models/Amenity.model';
import crypto from 'crypto';
import { UserRole, VenueStatus, BookingStatus, AuthRequest, ApiResponse } from '@/types';
import { sendCredentialsEmail } from '@utils/email';

export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: 'Users fetched successfully',
      data: users
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    } as ApiResponse);
  }
};

export const addTeamMember = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, role, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ success: false, message: 'User with this email already exists' } as ApiResponse);
      return;
    }

    const password = crypto.randomBytes(4).toString('hex'); // 8 char password

    const user = await User.create({
      name,
      email,
      password,
      role: role || UserRole.USER,
      phone,
      isEmailVerified: true
    });

    // Send credentials email
    try {
      await sendCredentialsEmail(user.email, user.name, password, user.role);
      console.log(`\n--- TEAM MEMBER CREATED & EMAIL SENT ---\nEmail: ${email}\nRole: ${role}\n---------------------------\n`);
    } catch (emailError: any) {
      console.error(`Failed to send credentials email to ${email}:`, emailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Team member added successfully. Credentials sent to email.',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        tempPassword: password
      }
    } as ApiResponse);
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: 'Error adding team member',
      error: error.message
    } as ApiResponse);
  }
};

export const getUserById = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Get user by ID endpoint' } as ApiResponse);
};

export const updateTeamMember = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, email, role, phone, isActive } = req.body;

    const user = await User.findById(id);

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' } as ApiResponse);
      return;
    }

    // Update fields if provided
    if (name) user.name = name;
    if (email) user.email = email;
    if (role) user.role = role;
    if (phone) user.phone = phone;
    if (isActive !== undefined) user.isActive = isActive;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Team member updated successfully',
      data: user
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error updating team member',
      error: error.message
    } as ApiResponse);
  }
};

export const updateUserStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Update user status endpoint' } as ApiResponse);
};

export const getAllVenues = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userRole = req.user?.role;
    const userId = req.user?.id;
    const { ownerId } = req.query;

    let query: any = {};

    // If turf owner, only show their own venues
    if (userRole === UserRole.TURF_OWNER || userRole === UserRole.OWNER) {
      query = { owner: userId };
    } else if (ownerId && ownerId !== 'all') {
      query = { owner: ownerId };
    }

    const venues = await Venue.find(query).populate('owner', 'name email');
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
    const userRole = req.user?.role;

    // Default status logic for Turf Owners
    const isTurfOwner = userRole === UserRole.TURF_OWNER;

    if (venueId) {
      const { id: _, _id: __, ...updateData } = req.body;

      // If turf owner updates, force status back to pending
      if (isTurfOwner) {
        updateData.status = VenueStatus.PENDING;
      }

      const venue = await Venue.findByIdAndUpdate(
        venueId,
        { ...updateData },
        { new: true, runValidators: true }
      );

      if (!venue) {
        res.status(404).json({ success: false, message: 'Venue not found' } as ApiResponse);
        return;
      }

      res.status(200).json({
        success: true,
        message: isTurfOwner ? 'Venue updated and sent for approval' : 'Venue updated successfully',
        data: venue
      } as ApiResponse);
    } else {
      const venueData = {
        ...req.body,
        owner: req.user?.id,
        // Force pending if created by turf owner
        status: isTurfOwner ? VenueStatus.PENDING : (req.body.status || VenueStatus.ACTIVE)
      };

      const venue = await Venue.create(venueData);
      res.status(201).json({
        success: true,
        message: isTurfOwner ? 'Venue created and sent for approval' : 'Venue created successfully',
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

export const approveVenue = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body; // active or inactive

    if (req.user?.role !== UserRole.SUPER_ADMIN && req.user?.role !== UserRole.ADMIN) {
      res.status(403).json({ success: false, message: 'Only admins can approve venues' } as ApiResponse);
      return;
    }

    const venue = await Venue.findByIdAndUpdate(
      id,
      { status: status || VenueStatus.ACTIVE },
      { new: true }
    );

    if (!venue) {
      res.status(404).json({ success: false, message: 'Venue not found' } as ApiResponse);
      return;
    }

    res.status(200).json({
      success: true,
      message: `Venue ${status === VenueStatus.ACTIVE ? 'approved' : 'updated'} successfully`,
      data: venue
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error approving venue',
      error: error.message
    } as ApiResponse);
  }
};

export const deleteVenue = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    if (req.user?.role !== UserRole.SUPER_ADMIN) {
      res.status(403).json({ success: false, message: 'Only super admin can delete venues' } as ApiResponse);
      return;
    }

    const venue = await Venue.findByIdAndDelete(id);

    if (!venue) {
      res.status(404).json({ success: false, message: 'Venue not found' } as ApiResponse);
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Venue deleted successfully'
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error deleting venue',
      error: error.message
    } as ApiResponse);
  }
};

export const getAllBookings = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Get all bookings endpoint' } as ApiResponse);
};

export const getDashboardStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userRole = req.user?.role;
    const userId = req.user?.id;

    let venueQuery = {};
    let bookingQuery = {};

    if (userRole === UserRole.TURF_OWNER || userRole === UserRole.OWNER) {
      venueQuery = { owner: userId };

      const userVenues = await Venue.find({ owner: userId }).select('_id');
      const venueIds = userVenues.map(v => v._id);
      bookingQuery = { venue: { $in: venueIds } };
    }

    const [
      totalVenues,
      activeVenues,
      pendingVenues,
      totalBookings,
      recentBookings,
      revenueData
    ] = await Promise.all([
      Venue.countDocuments(venueQuery),
      Venue.countDocuments({ ...venueQuery, status: VenueStatus.ACTIVE }),
      Venue.countDocuments({ ...venueQuery, status: VenueStatus.PENDING }),
      Booking.countDocuments(bookingQuery),
      Booking.find(bookingQuery)
        .populate('user', 'name')
        .populate('venue', 'name')
        .sort({ createdAt: -1 })
        .limit(5),
      Booking.aggregate([
        { $match: { ...bookingQuery, status: BookingStatus.COMPLETED } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalVenues,
        activeVenues,
        pendingVenues,
        totalBookings,
        recentBookings,
        totalRevenue: revenueData[0]?.total || 0,
        role: userRole
      }
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard stats',
      error: error.message
    } as ApiResponse);
  }
};

// Amenity Management
export const getAllAmenities = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const amenities = await Amenity.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      message: 'Amenities fetched successfully',
      data: amenities
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error fetching amenities', error: error.message } as ApiResponse);
  }
};

export const createOrUpdateAmenity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, icon, category, isActive } = req.body;

    if (id) {
      const amenity = await Amenity.findByIdAndUpdate(
        id,
        { name, icon, category, isActive },
        { new: true, runValidators: true }
      );
      if (!amenity) {
        res.status(404).json({ success: false, message: 'Amenity not found' } as ApiResponse);
        return;
      }
      res.status(200).json({ success: true, message: 'Amenity updated successfully', data: amenity } as ApiResponse);
    } else {
      const amenity = await Amenity.create({ name, icon, category, isActive });
      res.status(201).json({ success: true, message: 'Amenity created successfully', data: amenity } as ApiResponse);
    }
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error processing amenity', error: error.message } as ApiResponse);
  }
};

export const deleteAmenity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const amenity = await Amenity.findByIdAndDelete(id);
    if (!amenity) {
      res.status(404).json({ success: false, message: 'Amenity not found' } as ApiResponse);
      return;
    }
    res.status(200).json({ success: true, message: 'Amenity deleted successfully' } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error deleting amenity', error: error.message } as ApiResponse);
  }
};

export const updateSystemSettings = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Update system settings endpoint' } as ApiResponse);
};
