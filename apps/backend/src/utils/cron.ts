import cron from 'node-cron';
import logger from './logger';
import Booking from '../models/Booking.model';

// Schedule tasks to be run on the server
export const setupCronJobs = () => {
  logger.info('Cron jobs initialized');

  // Example: Delete unverified users or expired logic
  // Runs every day at midnight
  cron.schedule('0 0 * * *', async () => {
    logger.info('Running nightly maintenance cron job...');
    try {
      // Ex: cleanup logic
      logger.info('Nightly maintenance complete.');
    } catch (error: any) {
      logger.error(`Nightly maintenance failed: \${error.message}`);
    }
  });

  // Example: Remind users of upcoming bookings
  // Runs every hour
  cron.schedule('0 * * * *', async () => {
    logger.info('Checking for upcoming bookings...');
    try {
      // Logic for hourly booking checks
    } catch (error: any) {
      logger.error(`Booking checker failed: \${error.message}`);
    }
  });
};
