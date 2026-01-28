# Turf Booking Backend API

Backend API for Sports Venue Booking App built with Express.js, TypeScript, and MongoDB.

## Features

- 🔐 JWT Authentication
- 👥 Role-Based Access Control (RBAC)
- 🏟️ Venue Management
- 📅 Real-time Slot Booking
- 💳 Razorpay Payment Integration
- 👨‍👩‍👧‍👦 Group Match Creation
- ⭐ Reviews & Ratings
- 📍 Location-based Search
- 🔔 Real-time Updates (Socket.IO)
- 📧 Email Notifications
- 🖼️ Image Upload (Cloudinary)

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT
- **Payment**: Razorpay
- **Real-time**: Socket.IO
- **File Upload**: Multer + Cloudinary
- **Email**: Nodemailer
- **Logging**: Winston

## Project Structure

```
turf_booking_backend/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── services/        # Business logic services
│   ├── types/           # TypeScript types
│   ├── utils/           # Utility functions
│   └── server.ts        # Entry point
├── logs/                # Log files
├── dist/                # Compiled JavaScript
├── .env.example         # Environment variables template
├── package.json
├── tsconfig.json
└── README.md
```

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh-token` - Refresh JWT token
- `POST /api/v1/auth/logout` - Logout user

### Venues
- `GET /api/v1/venues` - Get all venues
- `GET /api/v1/venues/search` - Search venues
- `GET /api/v1/venues/:id` - Get venue by ID
- `GET /api/v1/venues/:id/availability` - Get venue availability

### Bookings
- `POST /api/v1/bookings` - Create booking
- `GET /api/v1/bookings/:id` - Get booking by ID
- `GET /api/v1/bookings/user/my-bookings` - Get user bookings
- `PUT /api/v1/bookings/:id/cancel` - Cancel booking

### Payments
- `POST /api/v1/payments/create-order` - Create Razorpay order
- `POST /api/v1/payments/verify` - Verify payment
- `GET /api/v1/payments/:id` - Get payment by ID

### Group Matches
- `POST /api/v1/group-matches` - Create group match
- `GET /api/v1/group-matches` - Get all group matches
- `POST /api/v1/group-matches/:id/join` - Join group match
- `POST /api/v1/group-matches/:id/leave` - Leave group match

### Reviews
- `POST /api/v1/reviews` - Create review
- `GET /api/v1/reviews/venue/:venueId` - Get venue reviews
- `PUT /api/v1/reviews/:id` - Update review
- `DELETE /api/v1/reviews/:id` - Delete review

### Admin
- `GET /api/v1/admin/dashboard/stats` - Get dashboard stats
- `GET /api/v1/admin/users` - Get all users
- `PUT /api/v1/admin/users/:id/status` - Update user status

### Owner
- `POST /api/v1/owner/venues` - Create venue
- `GET /api/v1/owner/venues` - Get owner venues
- `PUT /api/v1/owner/venues/:id` - Update venue
- `GET /api/v1/owner/venues/:id/bookings` - Get venue bookings

## User Roles

- **USER**: Regular users who can book venues and join matches
- **TURF_OWNER**: Venue owners who manage their facilities
- **MODERATOR**: Handle disputes and moderate content
- **ADMIN**: Full system access
- **SUB_ADMIN**: Limited admin access

## Database Models

- User
- Venue
- Booking
- Payment
- GroupMatch
- Review

## Security

- JWT authentication
- Password hashing with bcrypt
- Input validation with express-validator
- Rate limiting
- CORS configuration
- Helmet for security headers

## Development

- TypeScript for type safety
- ESLint for code quality
- Winston for logging
- Environment-based configuration

## License

ISC
