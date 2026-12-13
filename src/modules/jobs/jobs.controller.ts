import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  Put,
  Version,
} from '@nestjs/common';
import { Public } from '../../common/decorator/public.decorator.js';
import { CurrentUser } from '../../common/decorator/current-user.decorator.js';
import type { JwtPayload } from '../../common/type/jwt-payload.type.js';
import { JobsService } from './jobs.service.js';
import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Post()
  create(@Body() createJobDto: CreateJobDto, @CurrentUser() user: JwtPayload) {
    return this.jobsService.create(user.sub, createJobDto);
  }

  @Version('2')
  @Public()
  @Get()
  findAll() {
    return this.jobsService.findAll();
  }

  @Get()
  @Public()
  findAllV2() {
    // return this.jobsService.findAll();
    return 'v2 response';
  }

  @Get(':id')
  @Public()
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.jobsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateJobDto: UpdateJobDto,
  ) {
    return this.jobsService.update(id, updateJobDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.jobsService.remove(id);
  }

  @Put(':id')
  replace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createJobDto: CreateJobDto, //✉️: full DTO, not UpdateJobDto
  ) {
    return this.jobsService.replace(id, createJobDto);
  }
}
