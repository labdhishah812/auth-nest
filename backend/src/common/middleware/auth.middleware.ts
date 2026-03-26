import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { NextFunction, Request, Response } from 'express';

type AuthenticatedRequest = Request & {
  user?: { id: number; email: string; role: 'user' | 'admin' };
};

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  use(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid authorization header');
    }

    const token = authHeader.split(' ')[1];

    try {
      const payload = this.jwtService.verify<{
        sub: number;
        email: string;
        role: 'user' | 'admin';
      }>(token, {
        secret: process.env.JWT_SECRET || 'dev_secret_key',
      });

      req.user = { id: payload.sub, email: payload.email, role: payload.role };
      next();
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
