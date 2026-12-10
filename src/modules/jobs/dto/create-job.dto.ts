import {
  // IsNotEmpty,
  IsEnum,
  IsNumber,
  IsPositive,
  IsString,
  Max,
} from 'class-validator';
import { JobType } from '../types/job-type.enum.js';

export class CreateJobDto {
  @IsString()
  title: string;

  @IsString()
  company: string;

  @IsString()
  location: string;

  @IsEnum(JobType)
  type: JobType;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(99999999.99)
  salary: number;

  @IsString()
  description: string;
}
