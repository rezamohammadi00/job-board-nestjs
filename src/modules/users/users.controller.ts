import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { Roles } from '../../common/decorator/roles.decorator.js';
import { Role } from '../../common/type/role.type.js';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles([Role.ADMIN])
  getUsers() {
    return this.usersService.list();
  }
}
