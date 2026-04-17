import Razorpay from 'razorpay';
import logger from '@utils/logger';

if (!process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID === 'rzp_test_placeholder') {
  logger.warn('Razorpay credentials not found or are using placeholders. Payment features will be disabled or fail on use.');
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'razorpay_secret_placeholder'
});

export default razorpay;
