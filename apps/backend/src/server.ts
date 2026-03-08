import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';

import connectDB from '@config/database';
import { errorHandler } from '@middleware/errorHandler';
import { notFoundHandler } from '@middleware/notFoundHandler';
import logger from '@utils/logger';

// Import routes
import authRoutes from '@routes/auth.routes';
import userRoutes from '@routes/user.routes';
import venueRoutes from '@routes/venue.routes';
import bookingRoutes from '@routes/booking.routes';
import paymentRoutes from '@routes/payment.routes';
import groupMatchRoutes from '@routes/groupMatch.routes';
import reviewRoutes from '@routes/review.routes';
import adminRoutes from '@routes/admin.routes';
import ownerRoutes from '@routes/owner.routes';

const app = express();
const httpServer = createServer(app);
const rawFrontend = process.env.FRONTEND_URL || '*';
const allowedOrigins = rawFrontend === '*' ? ['*'] : rawFrontend.split(',').map(s => s.trim());

// In development, also allow common dev origins (Expo/dev server and local frontend IP)
if (process.env.NODE_ENV !== 'production' && !allowedOrigins.includes('*')) {
  const devDefaults = ['http://localhost:19006', 'http://192.168.31.91:8081', 'http://localhost:8081'];
  devDefaults.forEach((o) => {
    if (!allowedOrigins.includes(o)) allowedOrigins.push(o);
  });
}

const io = new Server(httpServer, {
  cors: {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'), false);
    },
    methods: ['GET', 'POST'],
    credentials: true
  }
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin not allowed by CORS'), false);
  },
  credentials: true
}));
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API Routes
const API_VERSION = process.env.API_VERSION || 'v1';
app.use(`/api/${API_VERSION}/auth`, authRoutes);
app.use(`/api/${API_VERSION}/users`, userRoutes);
app.use(`/api/${API_VERSION}/venues`, venueRoutes);
app.use(`/api/${API_VERSION}/bookings`, bookingRoutes);
app.use(`/api/${API_VERSION}/payments`, paymentRoutes);
app.use(`/api/${API_VERSION}/group-matches`, groupMatchRoutes);
app.use(`/api/${API_VERSION}/reviews`, reviewRoutes);
app.use(`/api/${API_VERSION}/admin`, adminRoutes);
app.use(`/api/${API_VERSION}/owner`, ownerRoutes);

io.on('connection', (socket) => {
  logger.info(`Client connected: ${socket.id}`);

  socket.on('join-venue', (venueId) => {
    socket.join(`venue-${venueId}`);
    logger.info(`Socket ${socket.id} joined venue-${venueId}`);
  });

  socket.on('leave-venue', (venueId) => {
    socket.leave(`venue-${venueId}`);
    logger.info(`Socket ${socket.id} left venue-${venueId}`);
  });

  socket.on('disconnect', () => {
    logger.info(`Client disconnected: ${socket.id}`);
  });
});

// Make io accessible to routes
app.set('io', io);

// Error handling middleware (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
httpServer.listen(PORT, () => {
  const networkIp = process.env.HOST_IP || '127.0.0.1';
  logger.info(`Server running in ${process.env.NODE_ENV || 'development'} mode`);
  logger.info(`- Local:   http://localhost:${PORT}`);
  logger.info(`- Network: http://${networkIp}:${PORT}`);
});

export { io };
export default app;
