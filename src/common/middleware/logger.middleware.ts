import { Logger } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';

const logger = new Logger('HTTP');

export const loggerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const start = Date.now();

  res.on('finish', () => {
    const ms = Date.now() - start;
    logger.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${ms}ms - ${req.ip}`,
    );
  });

  next();
};
