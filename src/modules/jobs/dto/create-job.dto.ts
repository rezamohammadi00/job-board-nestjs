import {
  // IsNotEmpty,
  IsEnum,
  IsNumber,
  IsString,
  Min,
} from 'class-validator';
import { JobType } from '../types/job-type.enum.js';

export class CreateJobDto {
  @IsString()
  readonly title: string;

  @IsString()
  readonly company: string;

  @IsString()
  readonly location: string;

  @IsEnum(JobType)
  readonly type: JobType;

  @IsNumber()
  @Min(0)
  readonly salary: number;
  // @IsNumber({ maxDecimalPlaces: 2 })
  // @IsPositive()
  // @Max(99999999.99)
  // salary: number;
  // ---

  @IsString()
  readonly description: string;
}
