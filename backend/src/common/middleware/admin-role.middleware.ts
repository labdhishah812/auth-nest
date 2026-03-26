import {
  ForbiddenException,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

type AuthenticatedRequest = Request & {
  user?: { id: number; email: string; role: 'user' | 'admin' };
};

@Injectable()
export class AdminRoleMiddleware implements NestMiddleware {
  use(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
    if (req.user?.role !== 'admin') {
      throw new ForbiddenException('Admin access only');
    }

    next();
  }
}
