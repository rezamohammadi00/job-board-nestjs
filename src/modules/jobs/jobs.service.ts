import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Job } from './entities/job.entity.js';
import { CreateJobDto } from './dto/create-job.dto.js';
import { UpdateJobDto } from './dto/update-job.dto.js';

@Injectable()
export class JobsService {
  constructor(
    @InjectRepository(Job)
    private readonly jobsRepository: Repository<Job>,
  ) {}

  private readonly logger = new Logger(JobsService.name);

  create(userId: string, createJobDto: CreateJobDto) {
    //✉️: Object first, message second.
    //✉️: Pass errors as { err }
    //✉️:https://deepwiki.com/iamolegga/nestjs-pino/3.6-log-levels#logger-methods   -> log,error,...
    this.logger.log(
      {
        //  ...
        //  err: error
        //  ...
      },
      'a job is creating...',
    );

    const job = this.jobsRepository.create({
      ...createJobDto,
      user: { id: userId },
    });
    return this.jobsRepository.save(job);
  }

  findAll() {
    return this.jobsRepository.find(
      //✉️: { where: true ? { title: 'title'} : {} }
    );
  }

  async findOne(id: string) {
    const job = await this.jobsRepository.findOne({
      where: { id },
      relations: { user: true },
    });

    if (!job) {
      throw new NotFoundException();
    }
    return job;
  }

  async update(id: string, updateJobDto: UpdateJobDto) {
    const job = await this.jobsRepository.preload({ id, ...updateJobDto });
    if (!job) throw new NotFoundException();
    return this.jobsRepository.save(job);
  }

  async remove(id: string) {
    const { affected } = await this.jobsRepository.delete(id);
    if (!affected) {
      throw new NotFoundException();
    }
  }

  async replace(id: string, dto: CreateJobDto): Promise<Job> {
    const exists = await this.jobsRepository.existsBy({ id });
    if (!exists) throw new NotFoundException();

    return this.jobsRepository.save({ id, ...dto });
  }
}
