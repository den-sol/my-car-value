import { Injectable, NestMiddleware } from '@nestjs/common';
import { UsersService } from '../users.service';
import { NextFunction } from 'express';
import { User } from '../user.entity';
import { Request, Response } from 'express';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      currentUser?: User;
    }
  }
}

@Injectable()
export class CurrentUserMiddleware implements NestMiddleware {
  constructor(private usersService: UsersService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    if (req?.session?.userId) {
      const user = await this.usersService.findOne(req.session.userId);

      if (user) {
        req.currentUser = user;
      }
    }

    next();
  }
}
