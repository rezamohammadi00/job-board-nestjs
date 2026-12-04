//این فایل نیار به مطالعه داره

import { PartialType } from '@nestjs/mapped-types';
import { CreateJobDto } from './create-job.dto.js';

export class UpdateJobDto extends PartialType(CreateJobDto, {
  //✉️: skipNullProperties: false,
}) {}
