import { IsNotEmpty, IsString } from 'class-validator';

export class CreateJobDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  desc: string;

  @IsString()
  @IsNotEmpty()
  company: string;
}
