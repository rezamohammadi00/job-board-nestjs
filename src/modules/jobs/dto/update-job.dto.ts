import { PartialType } from '@nestjs/mapped-types';
import { CreateJobDto } from './create-job.dto.js';

export class UpdateJobDto extends PartialType(CreateJobDto, {
  skipNullProperties: false,
  //✉️: When a field's value is null, should validation be skipped for it?
  // skipNullProperties: true (default) → yes, skip it (treat null like "not provided")
  // skipNullProperties: false → no, don't skip it (check null like any other value)
}) {}
