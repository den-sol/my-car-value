import { NestMiddleware } from '@nestjs/common';
import { UsersService } from '../users.service';
import { NextFunction } from 'express';
import { User } from '../user.entity';
import { Request, Response } from 'express';
declare global {
    namespace Express {
        interface Request {
            currentUser?: User;
        }
    }
}
export declare class CurrentUserMiddleware implements NestMiddleware {
    private usersService;
    constructor(usersService: UsersService);
    use(req: Request, res: Response, next: NextFunction): Promise<void>;
}
