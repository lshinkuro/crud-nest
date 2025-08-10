import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['authorization'];

    // Log dulu request
    console.log(`[${req.method}] ${req.originalUrl} - Token: ${token}`);

    // Cek token
    if (!token || !token.startsWith('Bearer ')) {
      return res.status(401).json({
        statusCode: 401,
        message: 'Unauthorized: Invalid or missing token',
      });
    }
    next(); // wajib dipanggil untuk lanjut ke controller
  }
}