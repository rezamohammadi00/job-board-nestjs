import { Reflector } from '@nestjs/core';
import { Role } from '../type/role.type.js';

export const Roles = Reflector.createDecorator<Role[]>(); //usages: @Roles([UserRole.ADMIN])
