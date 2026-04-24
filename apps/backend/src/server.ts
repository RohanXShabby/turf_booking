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
import corsOptions from '@config/cors';
import { errorHandler } from '@middleware/errorHandler';
import { notFoundHandler } from '@middleware/notFoundHandler';
import logger from '@utils/logger';
import { setupCronJobs } from '@utils/cron';
import { seedDeveloperAccount } from '@utils/seed';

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
import categoryRoutes from '@routes/category.routes';

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: corsOptions
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB().then(() => {
  seedDeveloperAccount();
  setupCronJobs();
});

// Middleware
app.use(helmet());
app.use(cors(corsOptions));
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
app.use(`/api/${API_VERSION}/categories`, categoryRoutes);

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
