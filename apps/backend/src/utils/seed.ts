import User from '@models/User.model';
import { UserRole } from '@/types';
import logger from '@utils/logger';

export const seedDeveloperAccount = async (): Promise<void> => {
  try {
    const devEmail = process.env.DEV_EMAIL || 'dev@turfbooking.com';
    const devPass = process.env.DEV_PASS || 'Password@123';

    const devAccounts = [
      {
        name: 'Developer Account',
        email: devEmail,
        password: devPass,
        role: UserRole.ADMIN,
      }
    ];

    for (const account of devAccounts) {
      const existingUser = await User.findOne({ email: account.email });
      if (!existingUser) {
        await User.create({
          ...account,
          isEmailVerified: true,
          isActive: true
        });
        logger.info(`Developer account created: ${account.email}`);
        console.log(`[SEED] Developer account created: ${account.email}`);
      } else {
        logger.info(`Developer account already exists: ${account.email}`);
      }
    }
  } catch (error) {
    logger.error('Error seeding developer accounts:', error);
  }
};
