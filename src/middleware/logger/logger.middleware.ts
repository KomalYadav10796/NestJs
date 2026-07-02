import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Request...');
    console.log(req.method);
    console.log(req.originalUrl);
    console.log(req.body);
    console.log(req.headers);
    console.log(req.params);
    console.log(req.query);
    next();
  }
}
