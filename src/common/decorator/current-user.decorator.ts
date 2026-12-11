import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { JwtPayload } from '../type/jwt-payload.type.js';

export const CurrentUser = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): JwtPayload =>
    ctx.switchToHttp().getRequest().user,
);
