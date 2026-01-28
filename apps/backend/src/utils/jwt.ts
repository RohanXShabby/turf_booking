import jwt from 'jsonwebtoken';
import { JWTPayload, UserRole } from '@/types';

export const generateToken = (id: string, email: string, role: UserRole): string => {
  return jwt.sign(
    { id, email, role },
    process.env.JWT_SECRET || '',
    {
      expiresIn: process.env.JWT_EXPIRE || '7d'
    }
  );
};

export const generateRefreshToken = (id: string): string => {
  return jwt.sign(
    { id },
    process.env.JWT_REFRESH_SECRET || '',
    {
      expiresIn: process.env.JWT_REFRESH_EXPIRE || '30d'
    }
  );
};

export const verifyToken = (token: string): JWTPayload => {
  return jwt.verify(token, process.env.JWT_SECRET || '') as JWTPayload;
};
