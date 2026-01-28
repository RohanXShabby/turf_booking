import { Request, Response, NextFunction } from 'express';
import logger from '@utils/logger';
import { ApiResponse } from '@/types';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  logger.error(`Error: ${err.message}`, {
    stack: err.stack,
    url: req.url,
    method: req.method
  });

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  const response: ApiResponse = {
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'Something went wrong'
      : message,
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  };

  res.status(statusCode).json(response);
};
